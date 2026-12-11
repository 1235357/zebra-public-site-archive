# What to fix in Zebra TechDocs
Northwestern FORGE practicum | Enterprise Mobile Computing software | December 11, 2026

Start with the pages where the instructions give developers two different answers. Fix that wording first. When a guide already answers the question, make the answer easier to find and link to the right version.

## Show how to send files back from the device
A developer could copy files to a device but could not work out how to send logs or configuration files back. The [forum reply](https://developer.zebra.com/content/using-stagenow-filemgr-copytransfer-device-computer) offered download syntax; it did not confirm an upload. In [StageNow 5.4](https://techdocs.zebra.com/stagenow/5-4/csp/file/#target-uri) and [5.14](https://techdocs.zebra.com/stagenow/5-14/csp/file/#target-uri), the upload field is described as a destination, then called the source in its input rule.

**What we’d change:** Say which end of the transfer each field refers to. Have engineering verify one complete device-to-server example, then put it beside the upload field.

## Make the field name agree with the example
The [DataWedge 15.0 Get Config page](https://techdocs.zebra.com/datawedge/15-0/guide/api/getconfig/#returnvalues) names GET_CONFIG_RESULT in the return description. The receiving example reads RESULT_GET_CONFIG. We saw the same mismatch in four other editions. By contrast, [Get Active Profile in 15.0](https://techdocs.zebra.com/datawedge/15-0/guide/api/getactiveprofile/#returnvalues) uses the same result name in both places.

**What we’d change:** Confirm the actual Get Config field with engineering before editing. Then use the description-versus-example check on related pages. Leave names that already agree alone.

## Answer from the guide when it’s enough
The [Enterprise Home Screen 2.8 guide](https://techdocs.zebra.com/ehs/2-8/guide/settings/#linkremoval) already explains how to remove a web link. If that’s the installed version, direct the developer to that section. If the version is unknown, ask before recommending the steps.

## A small pilot to decide what’s worth keeping
Apply both writer checks to one release. Separately, try cited answers on 10–20 new forum questions. Have a reviewer check whether each source supports the answer, how long review takes, and which questions still need more facts. The pilot does not require a separate database. It still takes model access, upkeep, and reviewer time.

We compared 54 public forum entries with versioned TechDocs and looked for cases where changes weren’t needed. Our 31 editorial candidates are leads for review. We did not test the changes on devices or measure fewer support requests. [Evidence and versions](https://github.com/1235357/zebra-public-site-archive/blob/bc2dcab0ac724a4d6a00c32cc068cbc0bde7a69f/Zebra_Writer_Check_Evidence_20261211.md)
