import { APPROVED, documents, expect, test, UNAPPROVED } from './household';

// The one check that bypasses the screen: the screen cannot prove the rules hold.

const household = `${documents}/households/home`;

async function headersFor(email: string, verified = true) {
  const response = await fetch(
    'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=demo',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        requestUri: 'http://127.0.0.1',
        returnSecureToken: true,
        postBody: new URLSearchParams({
          providerId: 'google.com',
          id_token: JSON.stringify({
            sub: email,
            email,
            email_verified: verified,
          }),
        }).toString(),
      }),
    },
  );
  const { idToken } = await response.json();
  expect(idToken).toBeTruthy();
  return { Authorization: `Bearer ${idToken}` };
}

async function expectNoChanges(headers: Record<string, string>) {
  const body = JSON.stringify({
    fields: { approvedEmails: { arrayValue: { values: [] } } },
  });
  const attempts: [string, RequestInit][] = [
    [household, { method: 'PATCH', headers, body }],
    [household, { method: 'DELETE', headers }],
    [`${documents}/households/other`, { method: 'PATCH', headers, body }],
  ];
  // One at a time: writes that collide are answered 409 before the rules run.
  for (const [url, request] of attempts) {
    expect((await fetch(url, request)).status).toBe(403);
  }
}

test('a signed-out client can neither read nor change the household', async () => {
  expect((await fetch(household)).status).toBe(403);
  expect((await fetch(`${documents}/households`)).status).toBe(403);
  await expectNoChanges({});
});

test('an unapproved client can neither read nor change the household', async () => {
  const headers = await headersFor(UNAPPROVED);
  expect((await fetch(household, { headers })).status).toBe(403);
  expect((await fetch(`${documents}/households`, { headers })).status).toBe(
    403,
  );
  await expectNoChanges(headers);
});

test('an approved member can read the household but not change the approved list', async () => {
  const headers = await headersFor(APPROVED);
  expect((await fetch(household, { headers })).status).toBe(200);
  await expectNoChanges(headers);
});

test('an approved address that was never verified is refused', async () => {
  const headers = await headersFor(APPROVED, false);
  expect((await fetch(household, { headers })).status).toBe(403);
});
