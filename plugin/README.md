# TechDocs Guide: try the browser prototype

[Customer findings](../Zebra_Findings_Decision_Brief.pdf) · [Method and evaluation](../METHOD.md) · [Project site](https://zebra-techdocs-practicum.vercel.app/)

The browser console helps you review a public Zebra developer question against the applicable TechDocs. You can follow progress, inspect a source passage and export the result for someone else to review. You do not need to install it to read the findings.

## Get the build

- [Download v0.56.0 for manual evaluation](techdocs-research-harness-v0.56.0-cws.zip) · [SHA-256](../CUSTOMER_SHA256SUMS).
- [Chrome Web Store listing](https://chromewebstore.google.com/detail/techdocs-research-harness/fkjggallnfglobmgnmcjhhpbabpcdnbp). The team reports that store review is pending. Review and publishing take time; store installation has not been independently confirmed.

This is the frozen v0.56.0 evaluation build. The optional demo does not constitute customer acceptance or an approved Zebra deployment.

## Start with one question

1. On Chrome 120 or later, use a separate test profile if your organization allows manual extensions. Unzip the download. On `chrome://extensions` enable **Developer mode**, select **Load unpacked**, and select the folder containing `manifest.json`. Do not bypass your organization’s browser settings.
2. Open **TechDocs Guide**. For more room choose **Open Full Tab**. In **Quick Start**, load a sample corpus or expand **Customize Goal, URLs, Product Scope & Budget** and enter one public Zebra forum topic. Include its official TechDocs URL if the version is known.
3. Choose Gemini or OpenAI, supply your authorized session key and select **Probe /v1/models**. The probe checks the model connection only. Read the public-data notice before granting any access. Do not enter customer-internal or private information.
4. Select **Launch 9-Role Multi-Agent Research**. Keep the console open while it runs. Use **Pause** and **Resume** as needed. Review any interruption message before retrying a model call.
5. Open the case result and follow the source link. The version, cited text and open questions matter more than the headline recommendation. Use the export controls under results to save the report or case table, and review it before sharing.

![The archived Chrome console before a research task starts](screenshots/console.png)

*Archived v0.56.0 console screenshot. It shows the interface, not a live run.*

![The citation inspector showing the original TechDocs passage and link](screenshots/citation.png)

*Archived screenshot after loading a previously recorded case. The highlighted passage is evidence for review, not a device test.*

## If you get stuck

**Start is unavailable:** check that you selected public sources, configured a model and agreed to the public-data notice. **Wrong or missing version:** record the uncertainty and avoid passing along a draft as a confirmed answer. **Cost:** no separate database is required; the browser stores the workspace, but model use, upkeep and review still cost time or money.

If you can’t run the extension, you can still read the [complete findings brief](../Zebra_Findings_Decision_Brief.pdf), [the evidence appendix](../Zebra_Writer_Check_Evidence_20261211.md) and the [previously recorded 56-second demo](../FORGE_Actual_Browser_Demo_56s.mp4). The recording does not show a new live call.
