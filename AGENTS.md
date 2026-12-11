# AQW Vietnam Guide — Codex project rules

- Repository: `aqw-vietnam-guide` (React, TypeScript, Vite). Version = `package.json`, not a hard-coded number.
- The current task alone defines the scope. Do not read old Codex conversations, task backups, V12.x prompts/audits without a specific dependency.
- Find files by explicit path or narrowly scoped search. Avoid dumping entire JSON/assets folders.
- Fix source-of-truth generators as needed; the production build can regenerate Class, Boss and Calendar data.
- Preserve Class families/variants, acquisition, skills, combos, existing routing and sources. Do not invent Wiki facts, artwork or abbreviations.
- Test targeted logic and `npm run typecheck` before broad tests; run `npm run build` once when integration verification is necessary, inspect generated diff.
- No Git push/deploy, D1 changes, destructive filesystem commands or cross-project edits without a task-specific explicit request.
- Browser QA is unverified unless actually run. Summarize changed files, checks, and remaining issues briefly.
- `Update/_codex-focus/STATE.md` is optional and may be empty; only read it if current task explicitly depends on unfinished work. Do not preserve full prompt history in STATE.


<!-- AQW-GUIDE-AGENT-SUITE:BEGIN -->
## AQW Guide Agent Suite (project-scoped)
For tasks explicitly requesting this suite or AQW full-project completion, read
`.aqw-agent-suite/PROJECT_RULES.md` and the relevant workflow only. Delegate
bounded work to the named `aqw-*` agents in `.codex/agents/` when available;
use at most two simultaneous workers initially and serialize shared generators.
Follow existing project rules; preserve verified and fan-made content; stage
source evidence before production edits; report actual QA and blockers.
No automatic installation of third-party code, git push or deployment.
<!-- AQW-GUIDE-AGENT-SUITE:END -->

## Graphify dùng chung — AQW Guide và DeepDark Narrative

- Trong hai cuộc trò chuyện AQW Guide và Deepdark Narrative, mặc định tra cứu Graphify qua `/Users/wstratos/Documents/Codex/2026-12-11/ban/outputs/aqw-deepdark/graph.json` qua `graphify query ... --graph <đường dẫn>`. Kiểm tra tệp nguồn và số dòng trước khi kết luận.
- Sau thay đổi mã nguồn, dữ liệu lore hoặc tham chiếu canon có ảnh hưởng đến dự án kia, chạy `python3 '/Users/wstratos/Documents/Codex/2026-12-11/ban/outputs/aqw-deepdark/update.py'`. Lệnh cập nhật cùng một bộ kết quả cho cả hai cuộc trò chuyện. Khi được yêu cầu cập nhật sơ đồ chung, dùng lệnh này.
- `/Users/wstratos/Documents/Codex/2026-12-11/ban/outputs/aqw-deepdark/GRAPH_REPORT.md` ghi các tham chiếu DeepDark → AQW đã kiểm tra. Quy tắc đọc nguồn AQW của DeepDark vẫn áp dụng.
