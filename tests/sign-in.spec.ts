import { APPROVED, expect, signIn, test, UNAPPROVED } from './household';

test('an approved member signs in and sees that nothing is needed', async ({
  page,
}) => {
  await page.goto('/');
  await signIn(page, APPROVED);

  await expect(
    page.getByRole('heading', { name: 'Shopping list' }),
  ).toBeVisible();
  await expect(page.getByText('Nothing is needed')).toBeVisible();
});

test('a member stays signed in after reloading', async ({ page }) => {
  await page.goto('/');
  await signIn(page, APPROVED);
  await expect(page.getByText('Nothing is needed')).toBeVisible();

  await page.reload();

  await expect(page.getByText('Nothing is needed')).toBeVisible();
});

test('signing out returns to the sign-in screen', async ({ page }) => {
  await page.goto('/');
  await signIn(page, APPROVED);
  await page.getByRole('button', { name: 'Sign out' }).click();

  const signInButton = page.getByRole('button', {
    name: 'Sign in with Google',
  });
  await expect(signInButton).toBeVisible();
  await page.reload();
  await expect(signInButton).toBeVisible();
});

test('an unapproved person is refused and can switch accounts', async ({
  page,
}) => {
  await page.goto('/');
  await signIn(page, UNAPPROVED);

  await expect(page.getByRole('alert')).toContainText(
    `${UNAPPROVED} is not approved`,
  );
  await expect(page.getByText('Nothing is needed')).toBeHidden();

  await page.getByRole('button', { name: 'Use a different account' }).click();
  await signIn(page, APPROVED);
  await expect(page.getByText('Nothing is needed')).toBeVisible();
});

test('the screens fit a small phone with large text', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });

  // Scrolling down is fine, scrolling sideways is not.
  const expectToFit = async (button: string) => {
    await page.addStyleTag({ content: 'html { font-size: 200% }' });
    const control = page.getByRole('button', { name: button });
    await control.scrollIntoViewIfNeeded();
    await expect(control).toBeInViewport({ ratio: 1 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
  };

  await page.goto('/');
  await expectToFit('Sign in with Google');

  await signIn(page, UNAPPROVED);
  await page.getByRole('alert').waitFor();
  await expectToFit('Use a different account');

  await page.getByRole('button', { name: 'Use a different account' }).click();
  await signIn(page, APPROVED);
  await page.getByText('Nothing is needed').waitFor();
  await expectToFit('Sign out');
});

test('a member is told when the list cannot be reached, and it opens once it can', async ({
  page,
}) => {
  const database = 'http://127.0.0.1:8080/**';
  await page.route(database, (route) => route.abort());
  await page.goto('/');
  await signIn(page, APPROVED);

  await expect(page.getByRole('alert')).toContainText('could not be opened', {
    timeout: 15_000,
  });

  await page.unroute(database);
  await expect(page.getByText('Nothing is needed')).toBeVisible({
    timeout: 15_000,
  });
});
