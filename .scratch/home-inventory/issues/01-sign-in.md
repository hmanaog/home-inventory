# 01: Sign in to an empty shopping list

**What to build:** An approved household member signs in with Google and lands on an empty shopping list. Anyone else is refused. This ticket also sets up the React and TypeScript app, the local Firebase emulators and the browser test setup that every later ticket follows.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] An approved account signs in and sees the shopping list with a message that nothing is needed
- [ ] Reloading the app keeps the member signed in
- [ ] An unapproved account sees a clear refusal and can switch accounts
- [ ] Database rules refuse an unapproved or signed-out client that contacts the database directly, and no client can change the approved list
- [ ] All data sits under one household record
- [ ] Signing out returns to the sign-in screen
- [ ] One documented command runs the browser tests against the emulators, never against a real Firebase project
- [ ] The setup notes say that Java and a test browser are needed and how to install them
- [ ] No email address or other personal detail is committed
- [ ] Controls are labelled for screen readers, and the screen works on a phone-sized display with large text

Spec: `.scratch/home-inventory/spec.md`, stories 1-5 and 16
