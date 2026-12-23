import { test, expect, request } from '@playwright/test';

test('dummy: the Playwright runner executes a test', () => {
  expect(2 * 3).toBe(6);
});

test('dummy: an API request context can be created without a server', async () => {
  const context = await request.newContext();
  expect(context).toBeTruthy();
  await context.dispose();
});
