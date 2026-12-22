"""SQL practice on a disposable SQLite database. Python 3 standard library.
Examples:
  python practice_sql.py --list
  python practice_sql.py --schema
  python practice_sql.py db-c5 "SELECT ..."
  python practice_sql.py db-c5 --file answer.sql
  python practice_sql.py db-c5       # paste a query, then EOF (Ctrl+D Unix, Ctrl+Z Enter Windows)
  python practice_sql.py --self-test # verify all reference queries and expected rows
Each challenge uses the same fresh dataset; only read-only queries are accepted.
"""
import argparse
import json
import sqlite3
import sys
from pathlib import Path

BANK = Path(__file__).resolve().parent / "docs/data/db.js"
data = json.loads(BANK.read_text(encoding="utf-8").split("=",1)[1].strip().rstrip(";"))
exercises = {q["id"]: q for q in data["code"]}

def execute(sql):
    with sqlite3.connect(":memory:") as conn:
        conn.executescript(data["schema"])
        conn.execute("PRAGMA query_only = ON")
        cur = conn.execute(sql)
        if cur.description is None:
            raise ValueError("Expected a query returning rows.")
        return [list(row) for row in cur.fetchall()]

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("exercise", nargs="?", choices=list(exercises))
    p.add_argument("query", nargs="?")
    p.add_argument("--file", type=Path)
    p.add_argument("--list", action="store_true")
    p.add_argument("--schema", action="store_true")
    p.add_argument("--self-test", action="store_true")
    args = p.parse_args()
    if args.self_test:
        for q in exercises.values():
            actual = execute(q["solution"])
            assert actual == q["expected"], (q["id"], actual, q["expected"])
        print(f"Passed {len(exercises)} SQLite reference-query tests.")
        return 0
    if args.schema:
        print(data["schema"])
        return 0
    if args.list or not args.exercise:
        for q in exercises.values():
            print(q["id"], q["title"], "-", q["question"])
        return 0
    q = exercises[args.exercise]
    print(q["question"])
    if args.file:
        sql = args.file.read_text(encoding="utf-8")
    elif args.query:
        sql = args.query
    else:
        print("Paste one SELECT or WITH query, then send EOF.")
        sql = sys.stdin.read()
    try:
        actual = execute(sql)
    except (sqlite3.Error, ValueError) as exc:
        print("SQL error:", exc)
        return 1
    print("Your rows:", json.dumps(actual, ensure_ascii=False))
    if actual == q["expected"]:
        print("PASS: results match the reference dataset (including order).")
        return 0
    print("Not quite. Check requested columns, order, NULL handling and join cardinality.")
    print("Reveal the solution in the learning website when ready.")
    return 1

if __name__ == "__main__":
    sys.exit(main())
