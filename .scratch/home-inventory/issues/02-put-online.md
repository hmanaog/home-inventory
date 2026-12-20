# 02: Put the app online

**What to build:** The household can open the app at a web address on its own phones. A person must do the account steps; an agent can prepare the configuration and instructions.

**Blocked by:** 01 (Sign in to an empty shopping list)

**Status:** ready-for-human

- [ ] A Firebase project exists on the no-cost plan, with no payment card attached
- [ ] Google sign-in is turned on, and the approved email addresses are entered through the Firebase console
- [ ] The database rules are deployed along with the app
- [ ] One documented command deploys a new version
- [ ] An approved member can sign in on a real iPhone and a real Android phone
- [ ] An unapproved account is refused on the deployed app

Spec: `.scratch/home-inventory/spec.md`, stories 1-3

## Comments

- 2026-12-20: The household reports that the Firebase project exists and Google sign-in is enabled. Still to do: create the Firestore database (suggested location: Zurich, `europe-west6`; hard to change later), enter the approved emails, deploy, and test on both phones.
- 2026-12-20: The agent's part is prepared: hosting configuration, `npm run deploy` (app and rules together) and the steps under "Put online" in `README.md`. Nothing has been deployed yet, so every box stays open. A person follows those steps, starting with the database and `.env.production`.
