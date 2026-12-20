# Home Inventory

A phone-first web app that shows one household what to buy and where things are kept. Terms are defined in `GLOSSARY.md`.

## Setup

You need:

1. **Node.js 22** or later, then `npm install`.
2. **Java 25** or later, for the database emulator. Check with `java -version`.
   - macOS: `brew install --cask temurin`
   - Windows: `winget install EclipseAdoptium.Temurin.25.JRE`
   - Linux: install the `temurin-25-jre` package as described at <https://adoptium.net/installation/linux/>. Without root access, unpack the `.tar.gz` from <https://adoptium.net/temurin/releases/> and put its `bin` folder on your `PATH`.
3. **A test browser**: `npx playwright install chromium`. On Linux, use `npx playwright install --with-deps chromium`, which also installs the system libraries it needs and asks for root access.

## Test

```sh
npm test
```

This starts the emulators and the app, runs the browser tests and stops everything again. It uses the project id `demo-home-inventory`; Firebase treats ids starting with `demo-` as local only, so no real project can be reached. The sign-in window loads scripts from Google and unpkg, so the tests need an internet connection.

Stop `npm run emulators` and `npm run dev` first, because they use the same ports.

`npm run typecheck` checks the types.

## Run locally

1. `npm run emulators`
2. `npm run dev` in a second terminal
3. Approve an address: at <http://127.0.0.1:4000/firestore>, create the collection `households`, a document with the id `home`, and in it an array field `approvedEmails` containing, for example, `member@example.com`.
4. Open the address that `npm run dev` prints and sign in with the address you approved. The sign-in window is a local stand-in; no Google account is used.

The emulators forget everything when they stop.

## Access

Everything the app stores belongs under the household record, `households/home`. Its `approvedEmails` field lists who may sign in, in lower case. `firestore.rules` enforces it, and no client can change it: edit it in the Firebase console only. Never commit a real address.
