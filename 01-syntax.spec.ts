import { test } from '@playwright/test';

test.describe('Suite 1',async() =>{
  test('test 1', async ({ page }) => {
  await test.step('step 1: truy cập website', async () => {
    // ...
  });

  await test.step('step 2: click button', async () => {
    // ...
  });
});

test('test 2', async ({ page }) => {
  await test.step('step 1: truy cập website', async () => {
    // ...
  });

  await test.step('step 2: click button', async () => {
    // ...
  });
});
})

test('test 1', async ({ page }) => {
  await test.step('step 1: truy cập website', async () => {
    // ...
  });

  await test.step('step 2: click button', async () => {
    // ...
  });
});

test('test 2', async ({ page }) => {
  await test.step('step 1: truy cập website', async () => {
    // ...
  });

  await test.step('step 2: click button', async () => {
    // ...
  });
});