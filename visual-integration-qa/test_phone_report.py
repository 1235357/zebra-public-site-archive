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
        # The client edition added an archive banner, changed the byline
        # and moved three sections to evidence-notes.html. Verify those edits
        # separately before comparing with the original December report.
        # The live handoff version is allowed to change. Verify it against
        # DELIVERY.md and its two shipped bundles before checking every
        # other byte against the original client-edition fingerprint.
        heading = (DOCS.parent / "DELIVERY.md").read_text(encoding="utf-8").splitlines()[0]
        version = re.fullmatch(r"# Zebra TechDocs delivery \(`(v\d+\.\d+\.\d+)`\)", heading)
        self.assertIsNotNone(version)
        for target in ("cws", "firefox"):
            name = f"techdocs-research-harness-{version[1]}-{target}.zip"
            self.assertTrue((DOCS / "extension" / name).is_file(), name)
        banner = f"and the <code>{version[1]}</code> handoff"
        self.assertEqual(restored.count(banner), 1)
        original = restored.replace(banner, "and the <code>v1.2.0</code> handoff", 1)
        self.assertEqual(hashlib.sha256(original.encode()).hexdigest(),
                         "5bc5a099bbc26cac555457d04779f956d579509a0298aea18305c3ca3e3e24f4")
        evidence = (DOCS / "evidence-notes.html").read_text(encoding="utf-8")
        for anchor in ("success-signal", "method", "pilot"):
            self.assertEqual(restored.count(f'evidence-notes.html#{anchor}"'), 1)
            self.assertIn(f'id="{anchor}"', evidence)
        restored = re.sub(r'<p class="scope-note">.*?</p>\n', "", restored, count=1)
        restored = restored.replace("Historical Archive / Zebra", "Northwestern FORGE / Zebra", 1)
        restored = restored.replace("zebra-public-site-archive/evidence-notes.html#",
                                    "zebra-public-site-archive/#")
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
