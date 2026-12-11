# TechDocs Research Harness

Review a public Zebra developer question against the right TechDocs release. Follow one case from the question to the cited passage, then export a reviewable draft.

[Read the research report online](https://1235357.github.io/zebra-public-site-archive/) · [Project evidence and report source](https://github.com/1235357/zebra-public-site-archive)

[Extension guide on the project site](https://1235357.github.io/zebra-public-site-archive/extension.html)

## One review, end to end

<img src="../docs/figures/extension-review-flow.svg" width="840" alt="Provide a public question, inspect exact passages, then export or hold the draft">

- **Sources:** enter a public forum URL and the matching TechDocs edition if known.
- **Evidence:** open the original passage; check that the section supports the claim and applies to the release.
- **Output:** if a required fact is missing, keep the question open rather than publishing an answer.

## What you can do

<table>
<tr><th scope="col">Start a review</th><th scope="col">Check the evidence</th></tr>
<tr><td><img src="screenshots/console.png" alt="Chrome console with quick-start and configuration controls"></td><td><img src="screenshots/citation.png" alt="Evidence view with the cited Zebra TechDocs passage"></td></tr>
<tr><td>Choose a public forum question and configure an approved model.</td><td>Open the source next to the draft and check the product, edition and wording.</td></tr>
</table>

These captures show the v0.56.0 interface. The second uses a previously recorded case, not a live run.

## Try one public case

1. [Download the v0.56.0 evaluation build](techdocs-research-harness-v0.56.0-cws.zip). Unzip it, open `chrome://extensions` in a test profile, enable **Developer mode**, then **Load unpacked** and pick the folder containing `manifest.json`. Follow your organization's browser policy.
2. Open **TechDocs Guide** and select **Open Full Tab**. Use the sample under **Quick Start**, or provide a public Zebra forum URL and the official guide when known.
3. Select your approved provider and run **Probe /v1/models**. Read the public-data notice, then start the review. Keep the console open; use **Pause** and **Resume** if necessary.
4. Open a cited passage and review the result. Export the report or case table. An output is a draft, not a verified device fix.

[Chrome Web Store listing](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp): the team reports review is pending; store installation was not independently confirmed. The evaluation build does not need a separate database. New runs need model access; upkeep and human review still take resources. Use public inputs only.
