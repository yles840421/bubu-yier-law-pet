#!/usr/bin/env python3
"""
批次匯入新題目到 data/questions.json 的小工具。
用法：
  python3 scripts/import_questions.py new_questions.json
  python3 scripts/import_questions.py new_questions.csv

JSON 格式（陣列）：
[
  {
    "id": "crim-099",          # 選填，未填會自動產生
    "subject": "刑法",
    "question": "題目文字",
    "options": ["選項A", "選項B", "選項C", "選項D"],
    "answer": 0,               # 正解索引 0~3
    "note": "簡短法條解析"
  }
]

CSV 欄位：
  subject,question,option_a,option_b,option_c,option_d,answer,note[,id]
  (answer 可填 0~3 或 A~D)
"""

import csv
import hashlib
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TARGET = ROOT / "data" / "questions.json"


def make_id(subject: str, question: str) -> str:
    digest = hashlib.md5(f"{subject}:{question}".encode("utf-8")).hexdigest()[:8]
    return f"q-{digest}"


def normalize_answer(raw) -> int:
    if isinstance(raw, int):
        if 0 <= raw <= 3:
            return raw
    s = str(raw).strip().upper()
    mapping = {"0": 0, "1": 1, "2": 2, "3": 3, "A": 0, "B": 1, "C": 2, "D": 3}
    if s in mapping:
        return mapping[s]
    raise ValueError(f"無效的 answer 值: {raw!r}（應為 0~3 或 A~D）")


def load_incoming(path: pathlib.Path) -> list[dict]:
    if path.suffix.lower() == ".json":
        data = json.loads(path.read_text(encoding="utf-8"))
        if not isinstance(data, list):
            raise ValueError("JSON 檔案最外層必須是陣列 []")
        items = []
        for row in data:
            q = {
                "id": row.get("id") or make_id(row["subject"], row["question"]),
                "subject": str(row["subject"]).strip(),
                "question": str(row["question"]).strip(),
                "options": [str(o).strip() for o in row["options"]],
                "answer": normalize_answer(row["answer"]),
                "note": str(row.get("note", "")).strip(),
            }
            if len(q["options"]) != 4:
                raise ValueError(f"題目選項必須剛好 4 個: {q['question']}")
            items.append(q)
        return items

    if path.suffix.lower() == ".csv":
        items = []
        with path.open("r", encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f)
            for row in reader:
                subject = row["subject"].strip()
                question = row["question"].strip()
                items.append(
                    {
                        "id": (row.get("id") or "").strip() or make_id(subject, question),
                        "subject": subject,
                        "question": question,
                        "options": [
                            row["option_a"].strip(),
                            row["option_b"].strip(),
                            row["option_c"].strip(),
                            row["option_d"].strip(),
                        ],
                        "answer": normalize_answer(row["answer"]),
                        "note": (row.get("note") or "").strip(),
                    }
                )
        return items

    raise ValueError("僅支援 .json 或 .csv 檔案")


def main() -> None:
    if len(sys.argv) < 2:
        print("用法: python3 scripts/import_questions.py <new_questions.json|new_questions.csv>")
        sys.exit(1)

    incoming_path = pathlib.Path(sys.argv[1])
    if not incoming_path.exists():
        print(f"找不到檔案: {incoming_path}")
        sys.exit(1)

    existing = json.loads(TARGET.read_text(encoding="utf-8")) if TARGET.exists() else []
    existing_ids = {item["id"] for item in existing}
    existing_qs = {item["question"] for item in existing}

    incoming = load_incoming(incoming_path)
    added = 0
    skipped = 0
    for item in incoming:
        if item["id"] in existing_ids or item["question"] in existing_qs:
            skipped += 1
            continue
        existing.append(item)
        existing_ids.add(item["id"])
        existing_qs.add(item["question"])
        added += 1

    TARGET.write_text(json.dumps(existing, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"完成！新增 {added} 題，略過重複 {skipped} 題，目前總題數：{len(existing)} 題。")


if __name__ == "__main__":
    main()
