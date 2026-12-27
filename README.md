# Zebra TechDocs research

**Fix the obstacles that recur. Use the existing guide when it already answers the question.**

[Read the online report](https://1235357.github.io/zebra-public-site-archive/) · [Four-page report (PDF)](https://1235357.github.io/zebra-public-site-archive/zebra-techdocs-report.pdf) · [Explore the 54 cases](https://1235357.github.io/zebra-public-site-archive/cases.html) · [Plugin source repository](https://github.com/1235357/zebra-techdocs-research-harness) · [Try the optional extension (`v1.0.2`)](https://1235357.github.io/zebra-public-site-archive/extension.html) · [Download `v1.0.2` Chrome ZIP](https://1235357.github.io/zebra-public-site-archive/extension/techdocs-research-harness-v1.0.2-cws.zip) · [Watch 103s walkthrough (recorded on `v1.0.0`)](https://1235357.github.io/zebra-public-site-archive/extension/zebra-extension-v1.0.0-demo.mp4) · [Live 682-thread Report Portal (`v1.0.2`)](https://zebra-techdocs-practicum.vercel.app/)

<p align="center"><img src="docs/figures/case-patterns.svg" width="840" alt="Fifty-four public cases organized into four recurring themes, split by editorial decision"></p>

Zebra asked what would help developers get an answer before posting, and what support could answer from the existing documentation after they post. We screened 2,852 public threads (expanded Dec 26, 2026 to **682 unique Zebra threads / 599 confirmed MC SW** across the 2,922-page archive, plus **157 unique `/latest/` TechDocs conflict pages exposing 5,149 raw `<<<<<<< HEAD` merge-conflict markers** (deduplicated across **567 canonical URLs** checked, commit `02dae315`, 5 portals) and **14 post-Oct-26 forum threads**) and deep-reviewed 54 cases against relevant TechDocs. The result is four checks writers can apply across cases, not 54 proposed edits.

| Check | First case to open |
| --- | --- |
| Make the described action agree with the field or example | [StageNow upload vs. download](https://1235357.github.io/zebra-public-site-archive/cases.html#ZF-1307bb38010b04a6) |
| Show how to tell setup from success | [Arming and triggering a scanner](https://1235357.github.io/zebra-public-site-archive/cases.html#ZF-2dd3a3d61dccff00) |
| Name the release or platform that the steps apply to | [SDK edition vs. NuGet package version](https://1235357.github.io/zebra-public-site-archive/cases.html#ZF-87952b19266547c4) |
| Link the next relevant step where it is needed | [Enterprise Home Screen link removal](https://1235357.github.io/zebra-public-site-archive/cases.html#ZF-00924fd080651624) |

[Filter the cases by theme and editorial decision](https://1235357.github.io/zebra-public-site-archive/#case-triage). The case reader ties each decision to the forum question and the official guide. All 54 cases include two source views and links to the original pages. The wider views show the forum question and neighboring guide text, not only isolated sentences. Editorial decisions are not a model benchmark, product defect rate, or proof of fewer support requests.

[Follow-up: can the original guides answer?](https://1235357.github.io/zebra-public-site-archive/original-docs-pilot.html) reviews 50 newly sampled public questions separately from the 54 editorial cases. It is a manual evidence check, not a model benchmark. A separate [title coverage audit](https://1235357.github.io/zebra-public-site-archive/original-docs-pilot.html#title-blind-spot) reviews 110 of the 260 opening posts flagged after the title filter missed a product name. Of the 87 eligible cases, 20 supported a scoped reply, 26 needed more information and 41 were put on hold. The [decision table](docs/title-coverage-audit.csv) also records 18 exclusions and five cases of uncertain eligibility. For a concrete writing check, [compare the success signals](https://1235357.github.io/zebra-public-site-archive/#success-signal) in DataWedge, EMDK and StageNow.

## Repository map

- [Online report and figures](docs/): the source served from `main /docs`. Draw.io files, vector exports, and PDF are together.
- [Pattern assignments](docs/pattern-index.json) and [source-image provenance](docs/evidence-sources.json): case IDs, source URLs, and capture hashes.
- [Extension source and setup](https://github.com/1235357/zebra-techdocs-research-harness): independent repository for the frozen browser extension and its documentation. Installation is not required for the report. [Read the guide on this same site](https://1235357.github.io/zebra-public-site-archive/extension.html).
