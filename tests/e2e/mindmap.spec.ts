import { expect, test } from '@playwright/test';

test('Развёрнутая карта удерживает фокус, Escape возвращает его кнопке', async ({ page }) => {
  await page.goto('mindmap/');
  const open = page.getByRole('button', { name: 'Развернуть на всю страницу' });
  await open.press('Enter');
  const close = page.getByRole('button', { name: 'Вернуть карту в текст' });
  await expect(close).toBeFocused();
  await page.getByText('роадмап по приоритетам', { exact: true }).focus();
  await expect(close).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();

  await open.click();
  await close.click();
  await expect(open).toBeFocused();
});
