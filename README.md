# Zebra TechDocs Engineering Handoff (`v1.2.0`)

Public handoff repository for the Zebra TechDocs live documentation audit, Sunlit Paper 2.0 two-page executive brief, optional `v1.2.0` browser assistant, and historical evidence archive.

## Start here

- **Flagship Engineering Report (canonical):** [Open interactive report](https://zebra-techdocs-practicum.vercel.app/)
- **Engineering Handoff Hub (Sunlit Paper 2.0):** [Open handoff hub](https://1235357.github.io/zebra-public-site-archive/) · [Portfolio](https://1235357.github.io/) · [3D Universe](https://1235357.github.io/#universe)
- **2-Page Executive Brief (PDF):** [`docs/Zebra_Executive_Brief_2p.pdf`](docs/Zebra_Executive_Brief_2p.pdf) (`1,108,135` B, `2` pages, `55` clickable links, Sunlit Paper 2.0 SHA-256 `c9ac19644f543158f417ae5ecb20faf9e01593ad6c33584c166f222587220f99`) · [Vercel mirror](https://zebra-techdocs-practicum.vercel.app/document-reader/Zebra_Executive_Brief_2p.pdf)
- **Browser Assistant (`v1.2.0` — 1:1 Google Native `/swarm` UI, Mention Replay Graph & 10-rule zero-key linter):**
  - **Chrome Web Store:** `v1.1.0` submitted · **Pending review** on Item ID [`fkjggallnfglobmgnmcjhhpbabpcdnbp`](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp)
  - **Immediate offline install & setup (`v1.2.0`, `206/206` unit tests PASS):** [Assistant guide](https://1235357.github.io/zebra-public-site-archive/extension.html) · [`plugin/README.md`](plugin/README.md) · [Chrome ZIP (`930,338` B)](plugin/techdocs-research-harness-v1.2.0-cws.zip) (SHA-256 `40b053c5ddce8ff2cab346890f863d877300ac6e1779d133c25f3ff1e966ebf9`) · [Firefox ZIP (`930,423` B)](plugin/techdocs-research-harness-v1.2.0-firefox.zip) (SHA-256 `bc1e3bc3229391c588cf95213372a990f1759e85e0eaff39ff522afb2646acf6`) · [GitHub Release `v1.2.0`](https://github.com/1235357/zebra-techdocs-research-harness/releases/tag/v1.2.0)
- **Historical Archive & Raw Evidence:** [`docs/archive/`](docs/archive/index.html) · [`archive/`](archive/README.md)

## Completed live verification highlights (December 27, 2026)

- **14 complete infected portals (`crawlComplete: true`, `0` fixed since Dec 25, commit `02dae315`):** Exact **`180` unique `/latest/` + root conflict pages** and **`5,361` raw `<<<<<<< HEAD` markers**, including **`103` inline `var mxJSON` `<script>` JS crashes** (`1,661` markers verified in Chromium), `19` corrupted HTML tables (`221` markers), **`13` `<head>` conflicts** (`23` markers across 7 portals), and **`dcs/rfid` complete** (`1,176` canonical URLs checked, `0` queued -> exact **`3` conflict pages**, `13` markers, `1` `<head>` conflict). Including `5` live linked `/oemconfig/11-5/*` conflict pages (`23` extra markers) brings the full blast radius to `185` pages / `5,384` markers.
- **Enterprise Browser (`197` API + `50` guide pages) & EMDK for Android (`77` pages):** **`70` live Enterprise Browser `re2x` JS object casing mismatches** (`50` `ButtonBar1..50` + `1` `ButtonBarLayout` + `19` non-ButtonBar `re2x` modules such as `AudioCapture`, `keyCapture`, `RawSensor`, `SignatureCapture`, `VideoCapture`), plus `7` broken internal `#anchor` pages and stale `jcenter()` / Windows 7 / macOS 10.10.5 Yosemite setup steps.
- **DataWedge 15.0 API sweep (`41` unique API URLs):** **`0/39`** `sendBroadcast()` sample pages mention the API index's **`sendOrderedBroadcast()`** guidance for Android 14+, and **`16/41`** API pages carry a broken **`#example`** anchor instead of `#examplecode`.
- **`104` unique live HTTP 404s:** `59` inside `dcs/rfid`, plus broken navigation/utility routes including Enterprise Browser `/featuredemo/` and `/guide/datawedge/` linking to 404 `/datawedge/5-6/*` URLs and EMDK `/latest/` linking to 404 `/7-3/guide/about/`.
- **Forum corpus scale & access transparency:** **`599` Mobile Computing Software (MC SW) threads reconciled / `682` screened total** across 7 product families (`31` `candidate_edit` strictly separated from `1` `draft_note_fix` in Core 54). Automated HTTP requests to `developer.zebra.com` returned HTTP `403` access denied (no bypass attempted), so live forum threads rely on interactive browser checks or captured public snapshots.
- **Zero-key local assistant (`v1.2.0`):** `10` local checks verified on `10` live `techdocs.zebra.com` pages (< 431 ms each) with zero false positives on clean DataWedge reference pages, **`206/206`** Browser Harness unit tests PASS, and fast deterministic-hybrid live Swarm runs (`47 s / 6 calls` single-Q, `112 s / 11 calls` 3-case batch).

## Repository map

- `docs/` — Sunlit Paper 2.0 GitHub Pages handoff hub (`index.html`, `hub.css`), Browser Assistant page (`extension.html`), `Zebra_Executive_Brief_2p.pdf`, dieted vector diagrams (`figures/`, 30 active SVGs slimmed to 0.35 MB), historical December 11 pages, and raw CSV/JSON evidence datasets.
- `plugin/` — Browser Assistant `v1.2.0` documentation, refreshed `v1.2.0` screenshots, verified offline Chrome (`930,338` B) & Firefox (`930,423` B) packages, and pure-LF `SHA256SUMS`.
- `archive/` — Superseded November demos, November 5 technical status note, six earlier PDFs (December 7–11 briefs, poster, and slides), and nine unused figure drafts.
- Companion extension source repository: [zebra-techdocs-research-harness](https://github.com/1235357/zebra-techdocs-research-harness).
