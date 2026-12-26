#!/usr/bin/env python3
"""Read-only structural audit of the project's versioned tracking workbook."""
from __future__ import annotations

import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

FILE = Path("Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx")
NS = {
    "main": "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
    "rel": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    "pkg": "http://schemas.openxmlformats.org/package/2006/relationships",
}
KEYWORDS = re.compile(
    r"bloc|personnage|économie|economie|tâche|tache|avancement|statut|"
    r"termin|reste|pourcentage|version|livraison|priorit|animal|bâtiment|batiment",
    re.IGNORECASE,
)

def text_value(cell, shared):
    cell_type = cell.attrib.get("t")
    value = cell.find("main:v", NS)
    if cell_type == "s" and value is not None:
        idx = int(value.text or "0")
        return shared[idx] if idx < len(shared) else f"[shared:{idx}]"
    if cell_type == "inlineStr":
        return "".join(node.text or "" for node in cell.findall(".//main:t", NS))
    if value is not None:
        return value.text or ""
    return ""

def main():
    if not FILE.exists():
        raise SystemExit(f"Workbook not found: {FILE}")
    with zipfile.ZipFile(FILE) as z:
        names = set(z.namelist())
        wb = ET.fromstring(z.read("xl/workbook.xml"))
        rels = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
        targets = {r.attrib["Id"]: r.attrib["Target"] for r in rels}
        shared = []
        if "xl/sharedStrings.xml" in names:
            root = ET.fromstring(z.read("xl/sharedStrings.xml"))
            shared = [
                "".join(t.text or "" for t in si.findall(".//main:t", NS))
                for si in root.findall("main:si", NS)
            ]
        sheets = []
        for index, sh in enumerate(wb.findall("main:sheets/main:sheet", NS), 1):
            rid = sh.attrib.get(f"{{{NS['rel']}}}id")
            target = targets.get(rid, "")
            path = target.lstrip("/") if target.startswith("/") else "xl/" + target
            path = re.sub(r"(^|/)\\./", r"\\1", path)
            xml = ET.fromstring(z.read(path))
            rows = []
            for row in xml.findall(".//main:sheetData/main:row", NS):
                vals = []
                for cell in row.findall("main:c", NS):
                    val = text_value(cell, shared)
                    if val != "":
                        vals.append(f"{cell.attrib.get('r','?')}={val}")
                if vals:
                    rows.append({"row": int(row.attrib.get("r", "0")), "cells": vals})
            text = " ".join(" ".join(r["cells"]) for r in rows[:12])
            hits = KEYWORDS.findall(text)
            sheets.append({
                "index": index,
                "name": sh.attrib.get("name", ""),
                "state": sh.attrib.get("state", "visible"),
                "dimension": (xml.find("main:dimension", NS).attrib.get("ref")
                              if xml.find("main:dimension", NS) is not None else None),
                "nonempty_rows": len(rows),
                "first_rows": rows[:2],
                "last_rows": rows[-2:],
                "keyword_hits": sorted(set(h.lower() for h in hits)),
                "all_rows": rows if sh.attrib.get("name") in {
                    "Tableau de bord", "Avancement détaillé", "Suivi avancement v48",
                    "Clôture tâches v47", "Bilan livraison v48", "Règles du suivi",
                    "Compétences métiers v0.1", "Compétences production v0.1",
                    "Métiers rendements v1.1", "Rendements collecte v0.2",
                    "Organisation métiers v0.1", "Fatigue individuelle v1",
                } else None,
            })
    selected = [
        s for s in sheets
        if s["keyword_hits"] or KEYWORDS.search(s["name"])
    ]
    result = {
        "file": FILE.name,
        "size_bytes": FILE.stat().st_size,
        "sheet_count": len(sheets),
        "visible_sheet_count": sum(s["state"] == "visible" for s in sheets),
        "hidden_sheet_count": sum(s["state"] != "visible" for s in sheets),
        "shared_string_count": len(shared),
        "sheet_names_in_order": [s["name"] for s in sheets],
        "keyword_sheets": selected,
        "last_12_sheets": sheets[-12:],
    }
    output = json.dumps(result, ensure_ascii=False, indent=2)
    Path("workbook-audit.json").write_text(output, encoding="utf-8")
    print(output)

if __name__ == "__main__":
    main()
