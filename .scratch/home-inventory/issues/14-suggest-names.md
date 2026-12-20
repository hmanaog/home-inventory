# 14: Suggest product names

**What to build:** When a product is scanned for the first time, the app shows the name Open Food Facts has for it, to help the member recognise it and pick the right item.

**Blocked by:** 13 (Scan and link barcodes)

**Status:** ready-for-agent

- [ ] A known product's name appears as a suggestion that the member can ignore or edit
- [ ] Linking never waits for the lookup, and works if it fails, is slow, finds nothing or there is no signal
- [ ] Only the barcode number is sent, with no personal details
- [ ] Names from the lookup are shown as plain text and never treated as code
- [ ] Open Food Facts is credited in the app
- [ ] Browser tests replace Open Food Facts at the network level
- [ ] A check against the real service confirms that it accepts requests from the browser; if it does not, stop and ask

Spec: `.scratch/home-inventory/spec.md`, stories 48 and 50
