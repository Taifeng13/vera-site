import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = [
  ['home', '/index.html'],
  ['individual therapy', '/individual-therapy.html'],
  ['group therapy', '/group-therapy.html'],
  ['coaching', '/coaching.html'],
  ['masterclasses', '/masterclasses.html'],
  ['events', '/events.html'],
  ['trainings', '/trainings.html'],
  ['individual development', '/individual-development.html'],
  ['how I work', '/how-i-work.html'],
  ['contacts', '/contacts.html'],
  ['form', '/form.html'],
  ['reviews', '/rewe.html'],
] as const;

for (const [name, path] of pages) {
  test(`page renders: ${name}`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
  });

  test(`page is accessible: ${name}`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
}

test('«Лаборатория мыслей» URL is reserved and redirects to home', async ({ page }) => {
  await page.goto('/mind-lab.html');
  await expect(page.locator('text=Перейти на главную страницу')).toBeVisible();
});

test('every header contact path leads to the form or Telegram', async ({ page }) => {
  await page.goto('/index.html');
  const cta = page.locator('.header-cta');
  await expect(cta).toHaveAttribute('href', '/form.html');

  const footerTelegram = page.locator('.footer-cta');
  await expect(footerTelegram).toHaveAttribute('href', 'https://t.me/Vera_Senkevich');
});

test('application form shows the group field for group formats only', async ({ page }) => {
  await page.goto('/form.html');
  const groupField = page.locator('#group-name-field');
  await expect(groupField).toBeHidden();

  await page.selectOption('#field-service', 'group');
  await expect(groupField).toBeVisible();

  await page.selectOption('#field-service', 'individual');
  await expect(groupField).toBeHidden();
});

test('mobile menu opens with collapsed submenus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/index.html');
  await page.click('.nav-burger');
  await expect(page.locator('#mobile-menu')).toBeVisible();

  const submenu = page.locator('.mobile-submenu').first();
  await expect(submenu).toBeHidden();

  await page.locator('.mobile-toggle').first().click();
  await expect(submenu).toBeVisible();
});

test('desktop dropdowns are closed by default and open on hover only', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/index.html');
  await expect(page.locator('.dropdown').first()).toBeHidden();
  await expect(page.locator('.dropdown').nth(1)).toBeHidden();

  await page.hover('.has-dropdown >> nth=0');
  await expect(page.locator('.dropdown').first()).toBeVisible();
  await expect(page.locator('.dropdown').nth(1)).toBeHidden();

  await page.mouse.move(700, 500);
  await expect(page.locator('.dropdown').first()).toBeHidden();
});

test('contacts page lists email, Telegram and phone from the single data source', async ({
  page,
}) => {
  await page.goto('/contacts.html');
  await expect(page.locator('.contact-card >> nth=0')).toContainText('verunchiks@mail.ru');
  await expect(page.locator('.contact-card >> nth=1')).toContainText('@Vera_Senkevich');
  await expect(page.locator('.contact-card >> nth=2')).toContainText('+79031541950');
});
