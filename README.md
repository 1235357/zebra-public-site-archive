# Zebra TechDocs Engineering Handoff (`v1.1.0`)

Public handoff repository for the Zebra TechDocs documentation review, two-page executive brief, optional 10-check browser assistant, and historical archive.

## Start here

- **Flagship Engineering Report (canonical):** [Open interactive report](https://zebra-techdocs-practicum.vercel.app/)
- **Engineering Handoff Hub:** [Open handoff hub](https://1235357.github.io/zebra-public-site-archive/)
- **2-Page Executive Brief (PDF):** [`docs/Zebra_Executive_Brief_2p.pdf`](docs/Zebra_Executive_Brief_2p.pdf) (`1,104,255` B, `2` pages, `44` clickable links, SHA-256 `27d5c93439e5f87cd17acce8291af5e23f480ec751c6d2628904e79571949019`) · [Vercel mirror](https://zebra-techdocs-practicum.vercel.app/document-reader/Zebra_Executive_Brief_2p.pdf)
- **Browser Assistant (`v1.1.0`, 10 local checks, `200/200` tests):** [Setup guide & live-test notes](https://1235357.github.io/zebra-public-site-archive/extension.html) · [`plugin/README.md`](plugin/README.md) · [Chrome ZIP (`918,718` B)](plugin/techdocs-research-harness-v1.1.0-cws.zip) · [Firefox ZIP (`918,803` B)](plugin/techdocs-research-harness-v1.1.0-firefox.zip) · [GitHub Release `v1.1.0`](https://github.com/1235357/zebra-techdocs-research-harness/releases/tag/v1.1.0)
- **Historical Archive & Raw Evidence:** [`docs/archive/`](docs/archive/index.html) · [`archive/`](archive/README.md)

## Latest live verification highlights (December 27, 2026)

- **Merge-conflict exposure across public portals:** 14 top-level portals and 180+ unique pages contained raw merge-conflict markers (5,361+ markers traced to a two-era branch collision), including 103 pages where markers break inline page scripts in Chromium.
- **DataWedge 15.0 API sweep (41 unique API URLs):** 0 of 39 `sendBroadcast()` sample pages mention the API index's `sendOrderedBroadcast()` recommendation for Android 14+, and 16 of 41 API pages link to a broken `#example` anchor instead of `#examplecode`.
- **Forum access transparency:** Automated HTTP requests to `developer.zebra.com` returned HTTP `403` access denied (no bypass attempted), so live forum status relies on interactive browser checks or captured public snapshots.
- **Zero-key local assistant:** 10 local checks verified on 10 live `techdocs.zebra.com` pages (< 431 ms each) with zero false positives on clean DataWedge reference pages.

## Repository map

- `docs/` — GitHub Pages handoff hub (`index.html`), Browser Assistant page (`extension.html`), `Zebra_Executive_Brief_2p.pdf`, dieted vector diagrams (`figures/`, 30 active SVGs slimmed to 0.35 MB), historical December 11 pages, and raw CSV/JSON evidence datasets.
- `plugin/` — Browser Assistant `v1.1.0` documentation, screenshots, finalized Chrome (`918,718` B) & Firefox (`918,803` B) packages, and LF `SHA256SUMS`.
- `archive/` — Superseded November demos, November 5 technical status note, six earlier PDFs (December 7–11 briefs, poster, and slides), and nine unused figure drafts.
- Companion extension source repository: [zebra-techdocs-research-harness](https://github.com/1235357/zebra-techdocs-research-harness).
