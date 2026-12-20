# 05: Use the app without a signal

**What to build:** A shopper with no signal opens the app, sees the last known list and makes changes, which sync when the signal returns. The app can be installed to the home screen.

**Blocked by:** 03 (Items, levels and the shopping list)

**Status:** ready-for-agent

- [ ] After one visit with a signal, the app opens offline and shows the last known shopping list
- [ ] Items can be added and changed offline, and the changes reach a second session after reconnecting
- [ ] The app shows when it is offline
- [ ] The app can be installed to the home screen
- [ ] Two offline sessions changing different fields of the same item both keep their change
- [ ] Two offline sessions changing the same field are tested, and the observed result is recorded in ADR-0001. If the result is not that the last change to sync wins, stop and ask
- [ ] Signing out clears the data stored on the device, after a warning if changes are still waiting to sync

Spec: `.scratch/home-inventory/spec.md`, stories 5, 6, 55-57
