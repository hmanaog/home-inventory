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

## Put online

The app runs on Firebase's no-cost Spark plan. Never attach a payment card or upgrade the plan; nothing here needs it.

### Once

1. In the [Firebase console](https://console.firebase.google.com), check that the project is on the **Spark** plan and that **Google** is enabled under Authentication → Sign-in method.
2. Under Firestore Database, create the database: Standard edition, id `(default)`, location `europe-west6` (Zurich), production mode. The location cannot be changed later.
3. In the database, create the collection `households`, a document with the id `home`, and in it an **array** field `approvedEmails` with one **string** per approved Google address, in lower case.
4. Under Project settings → General → Your apps, add a web app (`</>`). Copy `projectId` and `apiKey` from the code it shows into `.env.production`, and commit that file. Neither value is a secret.
5. Under Hosting, choose **Get started** if it is offered and click through it, ignoring the commands it shows. The page must then list `<project id>.web.app`; without that site the first deploy fails.
6. Run `npx firebase login` (inside a container: `npx firebase login --no-localhost`), then `npx firebase use <project id>`.

### Every new version

Run `npm test`, then:

```sh
npm run deploy
```

This builds the app, then deploys it together with the database rules.

Open the app at `https://<project id>.firebaseapp.com`. Prefer it to the `web.app` address, because sign-in also runs on `firebaseapp.com` and phone browsers restrict sign-in across two sites.

### Take offline and bring back

To take the site offline, for example while nobody works on the project:

```sh
npx firebase hosting:disable --project <project id>
```

Visitors then see "Site Not Found". The database, its rules and sign-in are untouched, so nothing is lost.

To bring it back, deploy again: `npm run deploy`. Both commands need `npx firebase login` first.

### Check on the phones

1. On an iPhone and on an Android phone, sign in with an approved account. The shopping list opens.
2. Sign in with an account that is not approved. The app says it is not approved.

## Access

Everything the app stores belongs under the household record, `households/home`. Its `approvedEmails` field lists who may sign in, in lower case. `firestore.rules` enforces it, and no client can change it: edit it in the Firebase console only. Never commit a real address.
