# 06: Tick items off

**What to build:** A shopper ticks an item on the shopping list and it becomes Plenty right away, while staying visible so that a mistake can be undone.

**Blocked by:** 03 (Items, levels and the shopping list)

**Status:** ready-for-agent

- [ ] Ticking sets the item to Plenty at once, with no finishing step
- [ ] Ticked items show as ticked, below everything still to buy
- [ ] Unticking restores the level the item had before
- [ ] A ticked item leaves the list 24 hours after the tick
- [ ] An item that becomes Low or Out again within the 24 hours returns to the list unticked
- [ ] Ticks appear in a second session without reloading
- [ ] Screen readers announce whether an entry is ticked

Spec: `.scratch/home-inventory/spec.md`, stories 17-19 and 21
