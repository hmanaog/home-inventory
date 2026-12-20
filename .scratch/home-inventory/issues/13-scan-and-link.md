# 13: Scan and link barcodes

**What to build:** A member scans a product. The first time, they link it to an item. After that, scanning it opens the item with its level and places.

**Blocked by:** 04 (Try barcode scanning on real phones), 08 (Places), 12 (Remove an item, with undo)

**Status:** ready-for-agent

- [ ] Scanning a linked barcode shows the item's level and places, and it can be set to Plenty there
- [ ] Scanning an unknown barcode offers a choice of existing items or a new item with a typed name
- [ ] Several barcodes can link to one item, and each barcode links to only one item
- [ ] A wrong link can be changed to another item or removed
- [ ] Linked barcodes work without a signal
- [ ] If the camera is refused or missing, the app explains this and offers typing the barcode number or searching
- [ ] Camera images never leave the phone
- [ ] Removing an item removes its barcode links, and undo restores them
- [ ] Browser tests use a recorded barcode video as the camera
- [ ] Controls are labelled for screen readers

Spec: `.scratch/home-inventory/spec.md`, stories 46, 47, 49-54
