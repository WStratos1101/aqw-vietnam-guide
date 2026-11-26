"""Render Batch 008 evidence without changing scanner statuses."""
import collections
import csv
import json
from pathlib import Path

D = Path('docs/coverage-recovery')
Q = Path('artifacts/qa/batch-008')
read = lambda p: json.loads(Path(p).read_text())
rows = list(csv.DictReader((D / 'BATCH-008-evidence.csv').open(encoding='utf-8-sig')))
recovery = read('content-sources/farm/source-recovery/batch-008.json')
graphs = read(Q / 'material-graph-review.json')
qa = read(Q / 'verification.json') if (Q / 'verification.json').exists() else {}
old = collections.Counter(r['old_status'] for r in rows)
new = collections.Counter(r['new_status'] for r in rows)
s = f'''# BATCH 008 — PARTIAL

Đối chiếu 2026-11-25. Chỉ 20 canonical IDs / 305 composite keys của Batch 008. Batch root thực tế: `/Volumes/WS-2/Project/Recovery Batch guide AQW/AQWVN-Codex-Batch-Recovery-20261121`. Bảo toàn thay đổi có trước, gồm Batch 006/007 và Isharmla V4. Không commit/push/deploy/reset/restore/clean.

## Audit delta

Trước: `{dict(old)}`. Sau trên cùng 305 khóa: `{dict(new)}`.

- 17 missing → complete: 16 bộ boost đúng item và một hướng dẫn.
- 3 missing → in_progress: bổ sung nguyên liệu trực tiếp, chưa chứng minh toàn bộ leaf graph.
- 5 in_progress → complete: Base Level ghi rõ trên item, khác yêu cầu level của quest.
- 4 Boost not_applicable → in_progress: bỏ khẳng định không boost thiếu chứng cứ, không thay bằng giá trị giả.
- 5 missing → UNOBSERVED: placeholder quest_id rỗng được thay bằng quest ID thật. Không tính là sửa xong. Có 23 khóa mới: 5 complete, 15 in_progress, 3 missing, gồm các tuyến nhận riêng.
- 17 phát hiện N/A có phạm vi: 9 quest nhận trực tiếp của merge và 8 recipe mua trực tiếp của shop. Scanner vẫn giữ trạng thái riêng; không sửa QA/schema để tăng coverage.

## Thay đổi có chứng cứ

Zular: quest Armor of Zular tiêu hao Djinn's Essence ×100. Caladbolg: mỗi lượt tiêu hao Token ×5 + Soul Shard ×1; Legion Titan và một trong hai Altar là điều kiện sở hữu. Caladbolg là random reward, không có số lượt/tổng chi phí bảo đảm.

Bright Knight: Seal of Light và Seal of Darkness là hai daily riêng, mỗi quest thưởng một Seal. Công thức ×50 mỗi loại + 1.000.000 Gold; có thể làm song song, không cộng thành 100 ngày. Hai boss đúng là ULTRA Alteon/ULTRA Sepulchure tại alteonbattle/sepulchurebattle, không phải Ultra Chaos Alteon.

Blade of Awe giữ ba phương án riêng: merge năm Legendary, mua 0 AC sau Find the Runes!/Rank6, hoặc đổi Dual Blades tại Nostalgia Quest. Năm Find quests đổi từng Found item sang Legendary tương ứng. Reverse exchange không kế thừa Region Museum và không cộng cùng recipe chính. BLoD giữ shop 0 AC với owned Note, 17 workflow cũ, và thêm reverse Dual exchange riêng. Không expand vòng trao đổi thành tổng nguyên liệu.

Awescended Base Level98 khác Awe-scention Level100: armor/cowl/wings có Gold30, CP50, Rep50; armblades All40. Blood Ranger armor Dragon40 khác hai weapon Dragon50. Celestial hai weapon Elemental75 khác armor tagged40; Void Highlord là điều kiện sở hữu của Finale, không tiêu hao. Champion Ender giữ lựa chọn một trong 11 reward và Voucher non-mem. Aspect nhận Indulgence qua Circles of Fate; Cape Fragment qua quest đổi Cape Shard, không ghi drop thẳng từ Binky. Chaorrupter Free Player dùng ×250 mỗi nguyên liệu và boost Chaos/Drakath50, tách bản Legend.

## Trạng thái từng ID

| ID | Kết quả | Missing / in_progress / UNOBSERVED còn lại |
| --- | --- | --- |
'''
for record in recovery['records']:
    subset = [r for r in rows if r['id'] == record['id']]
    counts = collections.Counter(r['new_status'] for r in subset)
    note = '; exact live item URL BLOCKED redirect, giữ cache' if record['id'] == 'champion-ender-of-nulgath' else ''
    s += f"| `{record['id']}` | PARTIAL{note} | {counts['missing']} / {counts['in_progress']} / {counts['UNOBSERVED']} |\n"
s += f'''
Không ID nào được chứng minh whole-item DONE. Còn availability/access độc lập và nguồn/yield/gates của material leaf.

## Ảnh và QA

20/20 ảnh local đã mở trực tiếp, raster/dimensions hợp lệ, SHA-256 khớp metadata và original URL nằm trong snapshot đúng item (19 imageEvidence, một Class portrait-registry). Không tải/tạo/thay ảnh. Champion Ender dựa cache vì live redirect; không coi hash là fresh live verification. [Paths/hashes/nguồn](../../artifacts/qa/batch-008/images.json).

Trạng thái thực chạy: `{json.dumps(qa, ensure_ascii=False)}`.

- Targeted data + DOM/search/deep-link cho đủ 20 IDs và material/source-boundary regression: 27/27 PASS (`targeted-final.log`). Typecheck PASS (`typecheck.log`).
- Browser Chromium BLOCKED ở server_start: listen EPERM 127.0.0.1, 0 cases, 0 screenshots. DOM không thay browser; QA tổng checkpoint FAIL.
- Lượt targeted đầu 8/9 trước generator hoàn tất; kiểm tra catalog khi đó còn bản cũ. Rerun sau generation 27/27 PASS. Build-test sớm khi full build đang tạo route trung gian 10/11; kết quả cuối chỉ lấy log sau build, không sửa assertion.
- Log build/typecheck/targeted/browser và kiểm tra bảo toàn có trước nằm trong `artifacts/qa/batch-008/`. Không đọc hay sửa task cũ để xử lý lỗi ngoài phạm vi.

## REOPEN → RESEARCH → IMPLEMENT → VERIFY → AUDIT → CHECKPOINT

Đã đọc SHARED_RULES, MANIFEST Batch008, MASTER_POLICY_ORIGINAL, WIKI_DOCS_RESEARCH_PROTOCOL, đủ 305 target/research keys, original Farming/Class guides và research-seeds P0. P0 không phải attestation. Đã mở Wiki từng item trước thay field; 19 đọc live thành công, Champion Ender redirect loop được ghi riêng.

Vòng hai truy tiếp NPC/shop, Five Found materials, Pyromancer Sigils, Altar/Legion Titan, Seal daily bosses/maps, Cape Shard, Prime Fiend Shard và reagent alternatives. [Nhật ký URL/lines/phát hiện và blocker](../../artifacts/qa/batch-008/research-loop-2.json). 99/99 direct quest panel checks khớp snapshot/reviewed facts, không tương đương full-chain verification. Graph inventory gồm {sum(len(g['nodes']) for g in graphs)} node observations, {sum(n['status'].startswith('PENDING') for g in graphs for n in g['nodes'])} cache/identity lookup gaps; không phải số item thiếu hoặc URL live thất bại. Shop unlock materials cũng được đưa vào inventory. Không cộng OR branches, owned items hay shared intermediates thành guaranteed total.

## SOURCES_CHECKED

Mỗi field có URL, docs lines, hash, giá trị trước/sau và next action ở [ledger đủ 305 keys](BATCH-008-evidence.csv). [Quest panels](../../artifacts/qa/batch-008/quest-panel-review.json), [material paths](../../artifacts/qa/batch-008/material-graph-review.json), và [23 keys mới](BATCH-008-new-checks.csv) giữ riêng dữ liệu mới và baseline.

Original guides tại batch root `sources/FARMING_ITEM_GUIDE.txt` / `CLASS_GUIDE.txt` đã tìm exact name và alias. Alias/family excerpt không tự chứng minh từng item con. Các trích đoạn và số dòng nằm ở hai file `*-excerpts.json`. Farming Google Doc được fetch mới: https://docs.google.com/document/d/1yPGo5Qa6hS70jy8AIHhUUnosSknAY9N_qH6m1NETIEA/edit ; bounded excerpts trong `content-sources/farm/source-recovery/batch-008-docs-live.json`. Google Sites không truy cập được, không tuyên bố bảng/link/ảnh nhúng đã xác minh.

| ID | Wiki chính xác | Snapshot hash-pinned |
| --- | --- | --- |
'''
for r in recovery['records']:
    p = next(p for p in recovery['sources'] if p['url'] == r['wikiUrl'])
    s += f"| `{r['id']}` | {r['wikiUrl']} | `{p['path']}` |\n"
s += '''
Proof manifest: `content-sources/farm/source-recovery/batch-008.json`. Reviewed live fact extracts ghi rõ format, không giả raw HTML; source hash được kiểm khi generate. Support URL/lines của từng quest mới được giữ trong `batch-008-web-facts.json`.

## UNRESOLVED_FIELD_MATRIX

[Ma trận đủ từng composite key còn missing/in_progress/UNOBSERVED](BATCH-008-unresolved.csv) chứa URL/docs lines/next action. Ledger vẫn giữ cả 96 complete và 4 not_applicable baseline, không coi scanner là xác minh Wiki.

| Field | Việc tiếp theo |
| --- | --- |
| Boost Zular/Bright Knight/Caladbolg/Blaze Binder | Cần chứng cứ khẳng định có/không; Wiki im lặng không chứng minh none; Class skills không thay equipped boost. |
| Level không explicit / Class rarity | Không gán từ quest level hay suy luận Awesome; cần tooltip hoặc nguồn chính thức đúng variant. |
| Membership/Availability | Xác minh access/event đang mở riêng; AC tag và member reagent không chứng minh membership của reward. |
| Quest/material/guide | Theo từng path của material-graph-review; đọc exact link, yield, NPC/monster/map/access. Giữ direct versus consumed/owned/temp, fixed/random/choice và OR/AND. |
| Cape/pass và reverse Dual routes | Xác minh từng pass và dependency cycle độc lập; không expand toàn bộ thành một tổng. |
| 5 UNOBSERVED | Xem 23 new keys; placeholder không được tính resolved. |
| Champion item, Djinn Essence, ULTRA Sepulchure | Live item redirect / material redirect / monster timeout; dùng cache hoặc related source có ghi phạm vi, cần đọc đúng trang thành công để chứng minh tiếp. |
| Browser | Cần môi trường cho phép local server/Chromium; chưa có desktop/mobile PASS. |

## File thay đổi và checkpoint

Canonical sources: ba file `batch-008.json`, `batch-008-web-facts.json`, `batch-008-docs-live.json`. Generator: `scripts/lib/farm-batch008-recovery.mjs`, `scripts/build-farm-v2.mjs`. Output: Farm catalog, quest-workflows generated và import/coverage unknown-route count. Thêm tests Batch008, script review/report/QA, package test:farm entry và hồ sơ evidence/audit/backlog. Mọi file của task khác giữ nguyên theo kiểm tra hash cuối.

Audit dùng scanner gốc coverage-v1; coverage-all.json cùng bytes coverage.json, không đổi schema/status. Đã chạy compare gốc tại batch root thực; sandbox từ chối ghi outcomes ngoài repo. Log lỗi giữ ở compare-external.log. Tracker byte-identical được mirror vào artifacts/qa/batch-008/tracker, không sửa code; chạy compare/checkpoint ở đó và lưu bản checkpoint vào docs/coverage-recovery/checkpoints/BATCH-008.json. Checkpoint PARTIAL, QA FAIL vì browser blocked, không gắn whole-batch source/assets attestation. Nếu checkpoint tồn tại, dùng --update.

Batch kế tiếp: **009, NOT RUN**. Dừng sau Batch008; không tuyên bố toàn project hoàn tất trước batch050/final gate.
'''
(D / 'BATCH-008.md').write_text(s)
