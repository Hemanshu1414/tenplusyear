const { test, expect } = require('@playwright/test');

const pages = ['/', '/about.html', '/skills.html', '/experience.html',
               '/projects.html', '/prompts.html', '/contact.html'];

for (const path of pages) {
  test(`${path} loads`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res.status()).toBe(200);
    await expect(page).toHaveTitle(/.+/);
  });
}