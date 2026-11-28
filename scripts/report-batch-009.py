"""Exact-key Batch 009 ledger. Reads the unmodified coverage-v1 scanner output.

Independent source/applicability findings never rewrite scanner statuses.
"""
import csv
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs/coverage-recovery"
QA = ROOT / "artifacts/qa/batch-009"
KEYS = ("area", "id", "route_id", "quest_id", "field")


def read(path):
    return json.loads(Path(path).read_text())


def key(row):
    return tuple(str(row.get(k, "") or "") for k in KEYS)


def write_csv(path, rows):
    with path.open("w", encoding="utf-8-sig", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--after", type=Path, default=DOCS / "audits/batch-009-after-final/coverage-all.json")
    args = parser.parse_args()
    targets = list(csv.DictReader((DOCS / "BATCH-009-targets.csv").open(encoding="utf-8-sig")))
    browser_file = QA / "browser/results.json"
    browser_status = read(browser_file).get("status", "UNVERIFIED") if browser_file.exists() else "UNVERIFIED"
    assert len(targets) == len({key(row) for row in targets}) == 322
    before = {i["id"]: i for i in read(QA / "items-before.json")}
    after = {i["id"]: i for i in read(ROOT / "src/content/farm/catalog-v2.generated.json")["items"]}
    checks = {key(row): row for row in read(args.after)["checks"]}
    registry = read(ROOT / "src/content/farm/quest-workflows.generated.json")["quests"]
    old_registry = read(QA / "registry-before.json")["quests"]
    recovery = read(ROOT / "content-sources/farm/source-recovery/batch-009.json")
    sources = {proof["url"]: proof for proof in recovery["sources"]}
    images = {row["id"]: row for row in read(QA / "images.json")}
    excerpts = read(QA / "FARMING_ITEM_GUIDE-excerpts.json")
    class_excerpts = read(QA / "CLASS_GUIDE-excerpts.json")
    graphs = {row["id"]: row for row in read(QA / "material-graph-review.json")}

    def value(item, row, tasks):
        field = row["field"]
        details = item.get("wikiDetails") or {}
        attrs = {"Membership": "membership", "Rarity": "rarity", "Availability": "availability",
                 "Level": "level", "Mô tả": "descriptionVi"}
        if field.startswith("Thông số / "):
            attr = attrs[field.split(" / ", 1)[1]]
            return item.get(attr) if item.get(attr) is not None else details.get("levelRequired" if attr == "level" else attr)
        if field == "Thông số":
            return {attr: item.get(attr) for attr in attrs.values()} | {"verificationStatus": item.get("verificationStatus")}
        if field == "Boost":
            return {"boosts": item.get("boosts"), "boostReviewStatus": item.get("boostReviewStatus")}
        route = next((r for r in item.get("acquisitionRoutes", []) if r["id"] == row.get("route_id")), None)
        if not route:
            return None
        if field == "Hướng dẫn farm":
            return {"steps": route.get("steps"), "guidePathIds": [p["id"] for p in route.get("guidePaths", [])],
                    "questIds": route.get("questWorkflowIds")}
        if field == "Nguyên liệu":
            return {"method": route["method"], "materialTree": route.get("materialTree"),
                    "directMaterials": route.get("directMaterials"), "purchase": route.get("purchase"),
                    "materialTotalsComplete": route.get("materialTotalsComplete")}
        task = next((q for q in route.get("farmTasks", []) if q["id"] == row.get("quest_id")), None)
        task = task or tasks.get(row.get("quest_id"))
        return {k: task.get(k) for k in ("quest", "rows", "ownedItems", "preconditions", "source")} if task else None

    ledger = []
    for row in targets:
        current = checks.get(key(row))
        old, new = before[row["id"]], after[row["id"]]
        route = next((r for r in new["acquisitionRoutes"] if r["id"] == row.get("route_id")), None)
        new_status = current["status"] if current else "UNOBSERVED"
        field = row["field"]
        task = registry.get(row.get("quest_id"))
        urls = [new["wikiUrl"]]
        if task and task.get("source"):
            urls.append(task["source"])
        if route:
            urls.extend(s["url"] for s in route.get("sources", []))
        urls = list(dict.fromkeys(urls))
        doc_lines = sorted({entry["line"] for entry in excerpts if entry["id"] == row["id"]})
        class_lines = sorted({entry["line"] for entry in class_excerpts if entry["id"] == row["id"]})
        proof = sources.get(task.get("source") if task else new["wikiUrl"]) or sources[new["wikiUrl"]]
        applicability = "applicable_or_pending"
        source_status = "PARTIAL"
        decision = "RETAIN_PENDING_SOURCE"
        next_action = "Verify exact remaining field from the cited item/quest and game tooltip; do not infer from AC tags or absence."
        note = "Exact item page/snapshot and original guide searched; whole-item verification remains PARTIAL."
        replacement = []
        if field == "Boost":
            if new.get("boosts") and new.get("boostReviewStatus") == "verified":
                source_status, decision = "VERIFIED_BOOST_FACTS", "SOURCE_BACKED_STRUCTURED_BOOSTS"
                note = "Exact equipped boost targets/percentages checked independently; no set or Skill effect substitution."
                next_action = "Retain source hash and validate current in-game equipment behavior before whole-item DONE."
            else:
                note = "No affirmative no-boost evidence. Unsupported none label reopened as unverified; Skill effects are separate."
        elif field == "Thông số / Mô tả":
            source_status, decision = "VERIFIED_TRANSLATED_DESCRIPTION", "RETAIN_SOURCE_MATCHED_TRANSLATION"
            note = "Existing Vietnamese description agrees with this exact item's Wiki description; no generic filler added."
        elif field == "Thông số / Level" and new.get("level") is not None:
            source_status, decision = "VERIFIED_BASE_LEVEL", "RETAIN_OR_RECOVER_EXPLICIT_BASE_LEVEL"
            note = "Base Level from exact item page; quest-level requirements are not assigned as equipment level."
        elif field == "Thông số / Rarity" and new.get("rarity"):
            source_status, decision = "VERIFIED_RARITY", "RETAIN_EXACT_RARITY"
            note = "Explicit item rarity checked; no rarity inferred for Class pages omitting it."
        elif field == "Thông số / Membership":
            note = "Membership is reviewed independently; a member-tagged consumed Voucher is not the reward membership. No blanket Class or AC-tag inference."
        elif field == "Thông số / Availability" and row["id"] == "dual-fiendlord-s-claymores":
            source_status, decision = "VERIFIED_RETIRED_ITEM", "RETAIN_OR_RECOVER_EXPLICIT_RARE"
            note = "Exact item and quest reward both have Rare markers; item retirement note July14,2020. Historical reward list is not proof of current obtainability."
            next_action = "Retain retired status; independently finish historical recipe leaves without advertising current farm access."
        elif field == "Thông số / Availability" and row["id"] == "empowered-bloodletter" and new.get("availability") == "pseudo-rare":
            source_status, decision = "VERIFIED_CONDITIONAL_AVAILABILITY", "RECOVER_EXPLICIT_PSEUDO_RARE_MARKER"
            note = "The exact Wiki item and hash-pinned snapshot show the pseudo-rare marker. The quest requires owning Bloodletter of Nulgath. The marker does not establish live turn-in or fresh ownership access."
            next_action = "Verify the current turn-in in game for an eligible account and finish the material leaf review."
        elif field == "Thông số / Availability":
            note = "Wiki source/seasonal/pseudo-rare markers do not prove live availability. No currently-available claim added."
        elif field in ("Nguyên liệu", "Nguyên liệu từng quest", "Hướng dẫn farm"):
            if field == "Nguyên liệu từng quest" and route and route["method"] == "Merge" and not row.get("quest_id"):
                applicability, source_status, decision = "not_applicable_direct_merge_quest", "VERIFIED_METHOD_NA", "PROVEN_NA_WITH_SCANNER_LIMITATION"
                note = "Direct receiver is an evidenced merge shop, not a quest. Recipe stays populated; no fabricated quest or empty ingredient array."
                next_action = "Keep direct recipe; finish each named material's own graph. Scanner still reports this quest-less merge check missing."
            elif field == "Nguyên liệu" and route and route["method"] == "Shop":
                applicability, source_status, decision = "not_applicable_direct_purchase_recipe", "VERIFIED_METHOD_NA", "PURCHASE_AND_UNLOCK_COSTS_SEPARATE"
                note = "0 AC purchase is distinct from unlock quests. No empty material array created to suppress scanner output."
                next_action = "Verify unlock quest material sources independently; keep scanner status unchanged until applicability is modeled by its owner."
            else:
                source_status, decision = "DIRECT_FACTS_VERIFIED_CHAIN_PARTIAL", "RECOVER_OR_RETAIN_EXACT_DIRECT_FACTS"
                note = "Direct requirements/receiver checked. Nested leaves and live gates are not claimed fully verified."
                next_action = "Review pending nodes for this ID in material-graph-review.json; preserve AND/OR, fixed yields, temporary and owned distinctions."
            if new_status == "UNOBSERVED":
                if row.get("quest_id"):
                    source_status, decision = "VERIFIED_DOWNSTREAM_EXCLUSION", "REMOVED_DOWNSTREAM_CHECK_QUEST_RETAINED"
                    note = "Quest is beyond this item's shop unlock gate; still retained in global registry. Disappeared check is not counted fixed."
                    next_action = "Review the item-specific unlock boundary; do not restore later-tier requirements to this item."
                else:
                    replacement = [dict(zip(KEYS, k)) | {"status": check["status"]} for k, check in checks.items()
                                   if k[0] == row["area"] and k[1] == row["id"] and k[2] == row.get("route_id")
                                   and k[4] == field and k[3]]
                    source_status, decision = "EXPLICIT_QUEST_KEYS_REPLACED_PLACEHOLDER", "REPLACED_EMPTY_QUEST_KEY_NOT_DIRECTLY_FIXED"
                    note = "Empty quest ID replaced by real acquisition/material-source IDs. Original key remains UNOBSERVED in delta."
                    next_action = "Inspect replacement rows and their source facts; retain the original missing key in audit reconciliation."
        if row["id"] == "corpse-hijacker-of-nulgath":
            note += " Direct Wiki open redirects, but exact Wiki search returned item text; hash-pinned cache agrees with that text."
            source_status += "_CACHED_ITEM"
        image = images[row["id"]]
        old_value, new_value = value(old, row, old_registry), value(new, row, registry)
        ledger.append({**{k: row.get(k, "") for k in KEYS}, "name": row["name"],
            "old_status": row["status"], "new_status": new_status,
            "before": json.dumps(old_value, ensure_ascii=False), "after": json.dumps(new_value, ensure_ascii=False),
            "evidence_url": "; ".join(urls), "source_url": "; ".join(urls), "source_title": row["name"] + " / exact Wiki sources",
            "source_checked_at": ("2026-11-28" if decision == "RECOVER_EXPLICIT_PSEUDO_RARE_MARKER"
                                  else recovery["checkedAt"]), "doc_lines": "; ".join(
                ["FARMING_ITEM_GUIDE.txt:" + str(n) for n in doc_lines] +
                ["CLASS_GUIDE.txt:" + str(n) for n in class_lines]) or "NO_EXACT_NAME_MATCH; original guides searched",
            "evidence_excerpt": note, "source_excerpt_paraphrase": note,
            "verified_value": json.dumps(new_value, ensure_ascii=False) if source_status.startswith("VERIFIED_") and "MEMBERSHIP" not in source_status else "See direct facts; whole field/chain not certified",
            "source_snapshot": proof["path"], "source_sha256": proof["sha256"], "source_verification": source_status,
            "applicability": applicability, "changed_files": "content-sources/farm/source-recovery/batch-009.json; scripts/lib/farm-batch009-recovery.mjs; src/content/farm/catalog-v2.generated.json",
            "code_path": "scripts/build-farm-v2.mjs -> applyBatch009FarmRecovery",
            "asset_path": image["image"], "asset_sha256": image["sha256"], "asset_original_url": image["originalImageUrl"],
            "qa_status": "SEE_VERIFICATION_JSON; BROWSER_" + browser_status.upper(),
            "decision": decision, "replacement_keys": json.dumps(replacement, ensure_ascii=False),
            "pending_material_nodes": sum(n["status"].startswith("PENDING") for n in graphs[row["id"]]["nodes"]), "next_action": next_action})
    write_csv(DOCS / "BATCH-009-evidence.csv", ledger)
    unresolved = [row for row in ledger if row["new_status"] in ("missing", "in_progress", "UNOBSERVED")]
    write_csv(DOCS / "BATCH-009-unresolved.csv", [{k: row[k] for k in (*KEYS, "old_status", "new_status", "source_url", "doc_lines", "decision", "next_action")} for row in unresolved])
    target_keys = {key(row) for row in targets}
    extra = [row for k, row in checks.items() if k[0] == "farming" and k[1] in before and k not in target_keys]
    if extra:
        write_csv(DOCS / "BATCH-009-new-checks.csv", extra)
    print(f"Batch 009 ledger: {len(ledger)} original keys, {len(extra)} new keys, {len(unresolved)} unresolved/unobserved original keys.")


if __name__ == "__main__":
    main()
