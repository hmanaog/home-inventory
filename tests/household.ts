import { test as base, expect, type Page } from '@playwright/test';

export const APPROVED = 'member@example.com';
export const UNAPPROVED = 'stranger@example.com';

const project = 'demo-home-inventory';
export const documents = `http://127.0.0.1:8080/v1/projects/${project}/databases/(default)/documents`;

async function ok(response: Promise<Response>) {
  const result = await response;
  if (!result.ok) throw new Error(`${result.url}: ${await result.text()}`);
  return result;
}

/** Every test starts with no accounts and one household with one approved member. */
export const test = base.extend<{ household: void }>({
  household: [
    async ({}, use) => {
      await ok(
        fetch(
          `http://127.0.0.1:8080/emulator/v1/projects/${project}/databases/(default)/documents`,
          { method: 'DELETE' },
        ),
      );
      await ok(
        fetch(
          `http://127.0.0.1:9099/emulator/v1/projects/${project}/accounts`,
          { method: 'DELETE', headers: { Authorization: 'Bearer owner' } },
        ),
      );
      // "Bearer owner" skips the rules, as the Firebase console does.
      await ok(
        fetch(`${documents}/households/home`, {
          method: 'PATCH',
          headers: { Authorization: 'Bearer owner' },
          body: JSON.stringify({
            fields: {
              approvedEmails: {
                arrayValue: { values: [{ stringValue: APPROVED }] },
              },
            },
          }),
        }),
      );
      await use();
    },
    { auto: true },
  ],
});

/** Signs in through the emulator's stand-in for the Google window. */
export async function signIn(page: Page, email: string) {
  const popupOpened = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Sign in with Google' }).click();
  const popup = await popupOpened;
  await popup.waitForLoadState();
  await popup.getByRole('button', { name: 'Add new account' }).click();
  // The emulator's page does not connect its labels to its fields.
  await popup.locator('#email-input').fill(email);
  await popup.getByRole('button', { name: 'Sign in with Google.com' }).click();
}

export { expect };
