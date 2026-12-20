# 03: Items, levels and the shopping list

**What to build:** A member adds an item by name, changes its level in one tap, and sees Low and Out items on the shopping list, on every signed-in phone.

**Blocked by:** 01 (Sign in to an empty shopping list)

**Status:** ready-for-agent

- [ ] A new item needs only a name and starts as Plenty
- [ ] Marking an item Low or Out puts it on the shopping list, and marking it Plenty takes it off
- [ ] The list shows Out items before Low ones, and the difference does not rely on colour alone
- [ ] An item can have a note, which shows on the shopping list
- [ ] An item can be renamed
- [ ] Adding or renaming to a name already in use, ignoring capitals and surrounding spaces, points to the existing item instead of creating a duplicate
- [ ] A change in one browser session appears in a second session without reloading
- [ ] The shopping list is worked out from the items and not stored separately
- [ ] Each change writes only the fields it affects
- [ ] Controls are labelled for screen readers

Spec: `.scratch/home-inventory/spec.md`, stories 7-9, 14, 15, 26-30
