import { expect, test } from '@playwright/test';

const practice = 'Stakeholder Management';

test('Поиск по странице находит практику в свёрнутой карточке', async ({ page }) => {
  await page.goto('./');
  const leaf = page.getByText(practice, { exact: true });
  await expect(leaf).toBeAttached();
  await expect(leaf).toBeHidden();
  // Playwright не управляет панелью Ctrl+F. Проверяем поиск движка, не текст DOM.
  const found = await page.evaluate((term) => {
    const browser = window as typeof window & { find(text: string): boolean };
    return browser.find(term);
  }, practice);
  expect(found).toBe(true);
});

test('На узком экране карточка раскрывается отдельно от ссылки на раздел', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const section = 'Relationship Management';
  const toggle = page.locator('summary').filter({ hasText: section });
  await toggle.press('Enter');
  await expect(page.getByRole('link', { name: practice, exact: true })).toBeVisible();
  await toggle.press('Space');
  await expect(page.getByText(practice, { exact: true })).toBeHidden();
  await page.getByRole('link', { name: section }).click();
  await expect(page.getByRole('heading', { level: 1, name: section })).toBeVisible();
});

test('Развернуть всё сохраняет выбор, ссылка открывает страницу практики', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Развернуть всё' }).click();
  const leaf = page.getByRole('link', { name: practice, exact: true });
  await expect(leaf).toBeVisible();
  await page.reload();
  await leaf.click();
  await expect(page.getByRole('heading', { level: 1, name: practice })).toBeVisible();
});
