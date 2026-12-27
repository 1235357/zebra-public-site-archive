# Zebra TechDocs Assistant (`v1.0.2`)

A developer can find a relevant guide and still be unable to use its advice. Open the six sample cases to see the question, the passage the developer found and the change a writer could make. You can also replay a recorded review of 20 cases in five batches (run `507a69d5`, recorded on `v1.0.0`). Neither view needs an AI key.

The workbench lets reviewers follow a case from the board to its source, compare drafts and return to an earlier checkpoint. Share the proposed edits as Markdown, a spreadsheet, a five-file review bundle or a two-page PDF.

[Read the research report online](https://1235357.github.io/zebra-public-site-archive/) · [Live 682-thread Report Portal (`v1.0.2`)](https://zebra-techdocs-practicum.vercel.app/) · [Project evidence and report source](https://github.com/1235357/zebra-public-site-archive)

[Extension guide on the project site](https://1235357.github.io/zebra-public-site-archive/extension.html)

## What is new in `v1.0.2`

- **`v1.0.2` Acceptance & Accuracy Fixes:** Dedicated Rule 2b (`git-merge-conflict-marker`, **`9` zero-key checks**) scanning rendered `<body>` once for raw and entity-escaped conflict markers (skipping `<script>`, `<style>`, `<noscript>`, `<template>`, comments, `<pre>`, `<code>`); `universe-model.mjs` preserves `https://` URLs verbatim (`/stagenow/latest/csp/file/`); crisp `viewBox="0 0 1000 10"` Narrator Brief bar harmonized across Light / Forest Ink / Dark; normalized `18 === 18` Swarm Graph guide dedup; scrubbed replay hostname/model labels and repaired truncated wave-5 URLs; fail-closed POSIX CI gate on the paired portal.
- **[December 26 report](https://1235357.github.io/zebra-public-site-archive/)**. The [forum review](https://zebra-techdocs-practicum.vercel.app/) covered 682 threads. Of the 599 classified as mobile computing software, the team reviewed 54 in depth and screened 545 with AI. The report lists 53 draft replies and 14 threads dated after October 26.
- **What changed between checks?** The [December 25 record](https://github.com/1235357/zebra-public-site-archive/blob/2f3264783cd4d7a9efde07afa08965e8e3c861b8/docs/index.html#L17) counted 102 merge markers on 6 pages. The [December 26 canonical sweep](https://1235357.github.io/zebra-public-site-archive/extension.html) checked 567 unique `rstrip('/')`-deduplicated URLs (0 duplicate URLs or HTML bodies) and traced **5,149 raw conflict markers across 157 unique `/latest/` pages** to commit `02dae315` (superseding the earlier partial 104 / 3,887 count). Both reports carry the same extension version. Use the check date to identify the scan. The nine wording issues reviewers confirmed are a separate finding.
- **103s Narrated Walkthrough Video (recorded on `v1.0.0`):** Watch [`zebra-extension-v1.0.0-demo.mp4`](https://1235357.github.io/zebra-public-site-archive/extension/zebra-extension-v1.0.0-demo.mp4) (`2,983,800` bytes, `103.04s`, 1280x720 H.264/AAC, synthesized English voiceover + captions).
- **Exact-`61` Deterministic Store Packaging & Verified Tests:** Chrome Web Store Pure (`908,582` B) and Firefox `140+` MV3 (`908,666` B) packages ship byte-identical offline assets with zero forbidden dev tokens. Verified by **`196/196` Node harness unit tests**, **`120/120` Portal JS tests**, **`check_version_parity.py --expected 1.0.2`**, and independent Goldfish acceptance (`visual_verdict: no_blockers`, `code_verdict: PASS`).

<img src="../docs/figures/extension-review-flow.svg" width="840" alt="Provide a public question, inspect exact passages, then export or hold">

## Honest recorded Swarm benchmark summary (recorded on `v1.0.0` · 5-wave trace, run `507a69d5`)

From a redacted live autonomous audit across 5 waves on a single-model local open-weights endpoint (`nvidia/Qwen3.8-Flash-Next-FP4-Local`, no dev tokens or private transcripts):

| Metric | Recorded Result |
| --- | --- |
| Public cases queued / admitted | **`20` queued: `20` admitted, `0` skipped** (`12` offline forum archive threads + `8` Direct TechDocs Audits) |
| Members / blind verifier shards | **`28` total** in `members.json` (`1` coordinator + `20` workers + `2` blind verifier shards `verifier-1..2` + `1` writer + `4` automated checks `scout`/`docs`/`patterns`/`monitor`; UI defaults to `27` with watchdog hidden) |
| Tasks / semantic threads | **`52` of `56` done** (`4` unresolved from 2 timed-out cases) across `4` threads (`Intake & Linting` 8/8, `Case Audits` 18/20, `Blind Verification` 18/20, `Synthesis & Drafts` 8/8) |
| Board posts / channels | **`320`** across `7` channels (`#main` 150, `#intake` 5, `#docs` 13, `#cases` 24, `#verify` 40, `#review` 83, `#patterns` 5) |
| Outcomes (`20` evaluated) | **`10` suggested doc fixes / `5` already clear (`NO_CHANGE` controls) / `3` needing device details / `2` timed out (`TIMED_OUT_RETRY`)** |
| Recurring patterns | **`3` independent cross-case patterns** + **`2` shared-template groups** |
| Writer drafts | **`9` clean verified drafts, `0` held** |
| Timeline / tokens / calls | `executionSpans: 696` · `24` lanes · `4,815.0s` wall time · `7,493,652` tokens · `coordinatorLlmCalls: 194` · `liveSnapshotsCaptured: 20` · `0` HTTP errors |
| Cross-model status | **`isCrossModel: false`** (single-model local open-weights endpoint) |

**Limitations:** `isCrossModel: false` — this replay used a single-model local open-weights endpoint (not yet a cross-model verification run). Two worker checks ended honestly as `TIMED_OUT_RETRY` (`F-cc5fb3b6b44f`, `F-ebbdfb4fe37e`); `ADHOC-DW15-SOFTSCAN` was honestly reclassified to `NO_CHANGE` after quarantining sibling bleed from `getprofileslist/#returnvalues`; and **`0/20` proposed edits have been device-tested**.

## What you can do

<table>
<tr><th scope="col">Ask, check &amp; explore</th><th scope="col">Inspect channels &amp; independent review</th></tr>
<tr><td><img src="screenshots/console.png" alt="Zebra TechDocs Assistant Ask and Audit workspace in unboxed Sunlit Paper 2.0 theme with Display popover, Quick Guide Check, and local CSV or TXT upload"></td><td><img src="screenshots/citation.png" alt="Zebra TechDocs Assistant v1.0.2 Swarm Board Channels drawer with plain-English descriptions and Independent review badges"></td></tr>
<tr><td>Explore the 6-case sample study, replay the recorded 20-case Swarm audit (recorded on <code>v1.0.0</code>), run 9 instant no-key guide checks, orbit the 3D Knowledge Map, or connect your own Google Gemini or OpenAI API key.</td><td>Manage channels, topics, and subscriptions directly inside <code>Swarm -&gt; Board</code> with plain-English descriptions and <code>Independent review</code> guardrails on <code>#cases</code> and <code>#verify</code>.</td></tr>
</table>

## Try it locally

1. Download either package and verify against [`SHA256SUMS`](SHA256SUMS):
   - **Chrome Web Store Pure (`v1.0.2`):** [`techdocs-research-harness-v1.0.2-cws.zip`](techdocs-research-harness-v1.0.2-cws.zip) — `61` files, `908,582` bytes, SHA-256 `d032416a9281ef5e98b46eeb309158cc1d9eb3c315f4f8f095ea4e9c47d01bff`
   - **Firefox `140+` MV3 (`v1.0.2`):** [`techdocs-research-harness-v1.0.2-firefox.zip`](techdocs-research-harness-v1.0.2-firefox.zip) — `61` files, `908,666` bytes, SHA-256 `0f70df9abd62532e4a9e42f4a3650f1b49fb12a915eef1a15d0b751ee63f500c`
2. Unzip the Chrome package, open `chrome://extensions` in a test profile permitted by your organization, enable **Developer mode**, choose **Load unpacked**, and select the folder containing `manifest.json`.
3. Click the **Zebra TechDocs Assistant** toolbar icon to open the calm status-hero `popup.html` launcher — run a quick check right inside the popup, open the Chrome side panel, or click **Full Tab** (or press `Alt+Shift+H`).
4. Open **Swarm** (`Overview | Board | Members | Graph`) to replay the recorded 20-case autonomous audit (recorded on `v1.0.0`) immediately with zero API key required — inspect the Gantt execution timeline, Narrator Brief, Channels drawer, or **Fork from #N**.
5. Run **Quick Guide Check (No Key)** on **Ask & Audit** (paste text, check an open Zebra TechDocs tab, or test either built-in sample: `StageNow 5.4` or `DataWedge 15.0`) to execute all **9 zero-key checks** and copy a plain-English writer checklist.
6. Explore **Knowledge Map** and **Report & Replies** (unboxed `Display` popover, `Filters` drawer, density & `A-/A/A+` controls, Collapse/Maximize, Reset Layout, search/sort with **Undo**, split red/green word-level diffs, ready replies, consolidated Markdown patch bundle, **14-column CSV/Excel**, and **real 2-page PDF executive brief**).
7. For a **new live analysis**, open **Settings** to connect your approved **Google Gemini** or **OpenAI** API key (stored in temporary browser memory only), click **Run Connection Check**, check the public-source confirmation box above the start button on **Ask & Audit**, and start your question, forum audit, or Swarm run.

[Chrome Web Store listing](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp): review is pending; store installation has not yet been independently confirmed. Independent research review — not official Zebra documentation. **`$0/mo` local browser storage** (no separate database or server required); live model usage, maintenance, and human review carry separate costs. Use public inputs only.
