# How we reached the findings

[Read the brief](archive/Zebra_Findings_Decision_Brief.pdf) · [Open the evidence appendix](Zebra_Writer_Check_Evidence_20261211.md) · [See the original cases](https://zebra-techdocs-practicum.vercel.app/#cases)

We wanted to answer two questions. **What could the documentation explain better before someone posts?** And **what can support answer from a guide that already exists?** A forum post alone does not tell us which is true.

1. **Start with the developer’s task.** We read the public question, noted the requested operation, and recorded the product, version and device details the author actually reported. A reply can help explain the case, but does not replace the product documentation.
2. **Check the right guide.** We compared the relevant section and examples in versioned Zebra TechDocs. If an installed version was not known, we noted that instead of quietly substituting the newest guide.
3. **Look for a counterexample.** In DataWedge 15.0, the name in the Get Config return description differs from its receiving example. In the same edition, Get Active Profile uses the same name in both places. That contrast gives writers a check they can reuse without treating every page as wrong.
4. **Make a review decision.** Flag a candidate when a section is inconsistent or a task path is incomplete. Keep the documentation when it already supports the answer. Ask for more facts when the evidence cannot settle it. Related editions of one API are repeated observations, not independent forum cases.

The register has 54 public cases. It records 31 editorial candidates, 14 provisional keep decisions, eight needing more evidence and one draft-note correction. Three historical references are kept separate. These counts describe the sample, not the rate of defects across TechDocs. We did not measure ticket reductions, verify device behavior or establish customer adoption.

## How to test the approach next

Start with the two writer checks in the brief. Ask a writer and a product engineer to independently check the proposed changes before publication. For support, set aside 10–20 fresh questions. Compare finding the answer manually and using the tool, with the same versioned sources and the same review criteria: whether the citation supports the answer, whether we asked for missing facts at the right point, and how much review time each case took. Keep the new cases out of prompt and retrieval tuning.

## What the optional tool changes

The prototype collects public material, proposes guidance, tries a second pass without showing it the first verdict, and groups related cases. The program checks quoted text against the captured passage. This helps a reviewer trace the result; it does not independently validate hardware behavior, replace product review or guarantee a correct answer.

There is no separate database to install. Browser storage keeps the workspace, while new reviews need an approved model endpoint. Model use, software upkeep and human review still take resources. See [setup and limitations](plugin/README.md).
