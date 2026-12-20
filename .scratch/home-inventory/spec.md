# Home Inventory: first version

Status: ready-for-agent

Terms in this spec follow `GLOSSARY.md`. The hosting decision is ADR-0001.

## Problem Statement

We buy groceries, put them away in a drawer somewhere, and forget about them. At the store nobody can say whether we already have something, so we buy it again or come home without it. At home, things sit unnoticed because nobody remembers where they were put.

## Solution

A phone-first web app shared by one household. Each item has one rough level (Plenty, Low or Out) and the places where it is kept. Anything Low or Out appears on the shopping list automatically. The app opens on that list, with a search box on top, so it answers both questions asked in a store: "what do we need?" and "do we already have this?" Ticking something off sets it to Plenty, so shopping keeps the inventory current. Scanning a product's barcode opens its item.

## User Stories

### Signing in

1. As a household member, I want to sign in with my Google account, so that I have no new password to remember.
2. As a household member, I want to stay signed in on my phone, so that the list opens immediately in the store.
3. As a household, we want only approved Google accounts to get in, so that strangers cannot see or change our inventory.
4. As a person whose account is not approved, I want a clear message saying so and a way to switch accounts, so that I am not left on an empty screen.
5. As a household member, I want to sign out, so that my inventory does not stay on a device I no longer use.
6. As a household member, I want to add the app to my phone's home screen, so that it opens like any other app.

### Shopping list

7. As a shopper, I want the app to open on the shopping list, so that I see what to buy without navigating.
8. As a shopper, I want every Low or Out item on the list automatically, so that nobody has to write the list.
9. As a shopper, I want to tell Out from Low at a glance, so that I can prioritise.
10. As a household member, I want to add a Plenty item to the list by hand, so that we can stock up before a party.
11. As a household member, I want to take a hand-added Plenty item off the list, so that a change of mind is easy.
12. As a household member, I want to add an Extra, such as a birthday cake, so that one-time purchases are on the same list.
13. As a household member, I want to delete an Extra, so that I can correct a mistake.
14. As a shopper, I want to see an item's note on the list, so that I buy the right kind.
15. As a shopper, I want changes made at home to appear on my list while I shop, so that a late request still gets bought.
16. As a shopper, I want a clear message when the list is empty, so that I know nothing is needed and the app is not broken.

### Ticking off

17. As a shopper, I want to tick an item off and have it become Plenty right away, so that there is no "finish shopping" step to forget.
18. As a shopper, I want ticked entries to stay visible as ticked, so that I can see what is already in the trolley.
19. As a shopper, I want to untick an entry, so that a wrong tap restores exactly what was there before.
20. As a shopper, I want a ticked Extra to disappear afterwards without joining the inventory, so that the inventory holds only things we buy again.
21. As a shopper, I want my partner's ticks to appear on my phone, so that we do not both pick up the same thing.

### Searching

22. As a shopper, I want a search box at the top of the first screen, so that I can check any item in the aisle.
23. As a shopper, I want results as I type, matching any part of the name regardless of capitals, so that "soy" finds "Soy sauce".
24. As a shopper, I want each result to show its level and places, so that I get the answer without opening the item.
25. As a household member, I want to add an item straight from a search that found nothing, so that I do not type the name twice.

### Items

26. As a household member, I want to add an item with just a name, so that adding is quick.
27. As a household member, I want to change an item's level in one tap from its details, so that I actually do it when something runs low.
28. As a household member, I want to add a note to an item, so that everyone knows which kind we prefer.
29. As a household member, I want to rename an item, so that I can fix a typo.
30. As a household member, I want to be told when an item with the same name exists, so that we do not track pasta twice.
31. As a household member, I want to remove an item we no longer buy, so that it does not stay on the list as Out forever.
32. As a household member, I want to undo a removal, so that a wrong tap does not lose its note, places and barcodes.

### Places

33. As a household member, I want to name our own places, such as "Kitchen, second drawer", so that they match our home.
34. As a household member, I want to rename or remove a place, so that the list follows changes at home.
35. As a household member, I want to be warned which items are kept in a place before I remove it, so that I do not lose that information by accident.
36. As a household member, I want an item to have several places, so that the forgotten pack in the drawer is recorded too.
37. As a household member, I want to open a place and see everything in it, so that I know what should be there.
38. As a household member, I want an item to keep its places when it is Out, so that I do not enter them again after the next purchase.

### Loading what we already have

39. As a new user, I want to pick a place and type the things in it one after another, so that I can record a drawer in one go.
40. As a new user, I want each new item set to Plenty unless I change it, so that setup is mostly typing names.
41. As a new user, I want typing an existing item's name to add this place to it, so that an item in two drawers stays one item.
42. As a new user, I want to create a place during setup, so that I can work through the kitchen without leaving the screen.

### Putting away

43. As a household member, I want a "Put away" list of recently ticked items with their usual places, so that I know where each one goes.
44. As a household member, I want to change an item's places from that list in one tap, so that putting pasta somewhere unusual gets recorded.
45. As a household member, I want to ignore the list without consequences, so that it never becomes a chore.

### Barcodes

46. As a shopper, I want to scan a product and see its item's level and places, so that I can check without typing.
47. As a household member, I want to link a product to an item the first time I scan it, so that later scans recognise it.
48. As a household member, I want a suggested product name on the first scan, so that I can recognise what I scanned.
49. As a household member, I want to pick an existing item or create a new one when linking, so that different brands of spaghetti all lead to "Pasta".
50. As a household member, I want to link a product the database does not know, so that a gap in its data does not stop me.
51. As a household member, I want to set the level to Plenty right after scanning, so that I can record purchases while unpacking.
52. As a household member, I want to correct a wrong link, so that one mistake is not permanent.
53. As an iPhone or Android user, I want scanning to work on my phone, so that everyone at home can use it.
54. As a household member who refused camera access, I want an explanation and a way to type the barcode number or search instead, so that I am not stuck.

### Poor signal

55. As a shopper with no signal, I want to open the app and see the last known list, so that I can still shop.
56. As a shopper with no signal, I want to tick, add and change things, and have them sync later, so that the store's reception does not matter.
57. As a shopper, I want to see when I am offline, so that I know others cannot see my changes yet.

### Everyone

58. As a user of a screen reader or large text, I want labelled controls and levels that do not rely on colour alone, so that I can use the app.

## Implementation Decisions

**Platform**
- A single-page web app in React and TypeScript on the existing Vite setup, designed for phones first. The interface and item names are in English.
- It can be installed to the home screen, and its shell is cached so that it opens without a signal.
- Firebase provides the database, sign-in and hosting (ADR-0001), on the no-cost plan. The app has no server code and needs no payment card.

**Access**
- Sign-in is Google only. Approved email addresses are kept in the database, edited through the Firebase console, and never committed to the repository.
- Database access rules enforce the approved list. Hiding screens in the app is not protection. Clients cannot read or change anything unless approved, and cannot edit the approved list.
- Signing out clears the data stored on the device. If changes are still waiting to sync, the app warns first.

**Data**
- All data sits under one household record. The app has no household features, but more households could be added later without moving data.
- An item has a name, an optional note, one level, a set of places, a marker for "added to the list by hand", and what is needed to undo a tick: when it was ticked and its state before.
- A place has a name. An Extra has a name and, once ticked, the time.
- A barcode link maps one barcode to one item. An item can have many barcodes.
- The shopping list is worked out from items and Extras, not stored separately, so it cannot disagree with the levels.
- Each change writes only the fields it affects, so that two people changing different things about an item do not overwrite each other. For the same field, the last change to sync is expected to win; see Further Notes.

**Behaviour**
- The list shows Out items, then Low, then hand-added items and Extras. Ticked entries come last.
- Ticking sets the level to Plenty and clears the by-hand marker. Unticking restores both.
- Ticked entries stay on the list, and ticked items on "Put away", for 24 hours after the tick. Ticked Extras are then deleted. If an item becomes Low or Out again within that time, it returns to the list as unticked.
- Names are compared without regard to capitals or surrounding spaces when checking for duplicates.
- Removing a place takes it off its items but never removes the items.
- Removing an item also removes its barcode links. Undo restores everything.

**Barcodes**
- Scanning happens on the device, and camera images never leave it. Browsers without a built-in scanner, including those on iPhone, use a small bundled library.
- Unknown barcodes are looked up in Open Food Facts. Only the barcode number is sent, with no personal details. The result is only a suggestion and may not be in English.
- If the lookup fails, is slow or finds nothing, linking continues with a typed name. Linked barcodes work offline.
- Product names from the lookup are treated as untrusted text. The app credits Open Food Facts, as its licence requires.

**Build order**
1. Early checks of the two risks under Further Notes.
2. Sign-in, items, places, levels, shopping list, ticking and search.
3. Loading by place, and "Put away".
4. Barcodes.

## Testing Decisions

- **One seam:** the running app in a real browser, against the local Firebase emulators. Tests tap, type and read the screen as a member would. There is no separate layer of component or data tests.
- **A good test** describes something a member can observe, such as "mark pasta Low, and it appears on the shopping list". It does not check component structure, stored fields or function calls, so it survives a rewrite of the internals.
- **Covered through this seam:**
  - Every area in the user stories.
  - An unapproved account being refused, including when it contacts the database directly. This is the one check that bypasses the screen, because the screen cannot prove the rules hold.
  - Two browser sessions seeing each other's changes.
  - Going offline, making changes, reconnecting and seeing them sync.
  - Two offline sessions changing the same item.
- **Controlled inputs:** Open Food Facts is replaced at the network level, the camera by a recorded barcode video, and the clock is controlled for the 24-hour behaviour. Tests never contact the real Firebase project or Open Food Facts.
- **By hand, on a real iPhone and a real Android phone:** camera scanning, Google sign-in, and opening from the home screen with no signal.
- **Prior art:** none. The repository has no source code or tests yet, so the first ticket sets the pattern.

## Out of Scope

- Receipt scanning, and any other use of AI
- Exact counts or amounts
- Expiry dates and reminders
- Prices and spending
- Showing who changed or bought something
- Durable goods such as appliances and tools
- Several households, invitations and public sign-up
- Push notifications
- App store versions
- Interface languages other than English

## Further Notes

**Risks to check first, because either could change the design**
- How the database resolves two people changing the same item while offline has not been confirmed.
- Barcode scanning in iPhone browsers has not been tried. Google sign-in from an iPhone home screen icon should be checked at the same time.

**Setup**
- The database emulator needs Java, which is not installed in the current development environment. A test browser is also needed.
- A person must create the Firebase project, turn on Google sign-in and enter the approved email addresses.

**Product data**
- Open Food Facts has several thousand Migros and Coop products, but coverage in Switzerland is incomplete. The app must be fully usable without it.

**Defaults chosen while writing this spec, since approved**
- The 24-hour period for ticked entries and "Put away"
- The order of the shopping list
- Detecting duplicate names
- Typing a barcode number when the camera is unavailable
