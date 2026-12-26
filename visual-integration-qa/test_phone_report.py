"""Offline checks for the small-screen counterpart of the archived print report."""

import csv
import hashlib
import re
import unittest
import xml.etree.ElementTree as ET
from collections import Counter
from pathlib import Path


DOCS = Path(__file__).resolve().parents[1] / "docs"
REPORT = (DOCS / "report-print.html").read_text(encoding="utf-8")
BODY = REPORT.split("<main", 1)[1].split(">", 1)[1].split("</main>", 1)[0]
MOBILE = re.compile(r'\n    <div class="figure-reading">.*?\n    </div>', re.S)


class PhoneReport(unittest.TestCase):
    def test_print_body_and_original_graphics(self):
        # Remove only the four new screen-only blocks to compare the December report.
        restored, removed = MOBILE.subn("", BODY)
        self.assertEqual(removed, 4)
        self.assertEqual(hashlib.sha256(restored.encode()).hexdigest(),
                         "3505e7a5ec48df0f0ae6ab1719bbd762cdb1a2be01fbc27d37bf06634fea407a")
        self.assertIn(".figure-reading{display:none}", REPORT)
        self.assertIn('media="screen" href="reading-controls.css"', REPORT)
        figures = re.findall(r'<figure\b[^>]*>(.*?)</figure>', BODY, re.S)
        self.assertEqual(len(figures), 4)
        for figure in figures:
            source = re.search(r'<img src="([^"]+)"', figure)[1]
            block = ET.fromstring(MOBILE.search(figure)[0])
            self.assertEqual(block.find("a").get("href"), source)
            self.assertTrue((DOCS / source).is_file())
            self.assertTrue(block.findall(".//tr") or block.findall(".//dd"))

    def test_each_decision_matches_the_two_separate_sources(self):
        table = ET.fromstring(MOBILE.search(BODY)[0]).find("table")
        self.assertTrue(table.findtext("caption"))
        headers = table.findall("thead/tr/th[@scope='col']")
        self.assertEqual([h.text for h in headers],
                         ["Support decision", "Found by title (50)", "Missed by title (87)"])
        rows = table.findall("tbody/tr")
        self.assertEqual([r.findtext("th[@scope='row']") for r in rows],
                         ["Answer a specific part", "Ask for a missing fact", "Hold for better evidence"])
        outcomes = ["Direct, scoped", "Conditional", "Hold"]
        samples = [("original-docs-pilot.csv", "Existing-doc decision", 50),
                   ("title-coverage-audit.csv", "Eligibility or reply decision", 87)]
        for column, (filename, field, eligible) in enumerate(samples):
            with (DOCS / filename).open(encoding="utf-8-sig", newline="") as data:
                counts = Counter(record[field] for record in csv.DictReader(data))
            visible = [int(row.findall("td")[column].text) for row in rows]
            self.assertEqual(visible, [counts[key] for key in outcomes])
            self.assertEqual(sum(visible), eligible)

    def test_search_label_and_short_examples(self):
        pilot = (DOCS / "original-docs-pilot.html").read_text(encoding="utf-8")
        self.assertIn('<label>Product or symptom<input name="term" type="search" '
                      'placeholder="EMDK, CheckXml, barcode"></label>', pilot)


if __name__ == "__main__":
    unittest.main()
