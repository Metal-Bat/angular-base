import { expect } from './fixtures';
import { Locator, Page } from '@playwright/test';
export async function choose(
  page: Page,
  root: Locator,
  name: string,
  value: string,
): Promise<void> {
  await root.getByRole('combobox', { name, exact: true }).click();
  await page.getByRole('option', { name: value, exact: true }).click();
  // A closing overlay keeps its options until its animation ends.
  await expect(page.getByRole('listbox')).toHaveCount(0);
}
export async function select(page: Page, key: string): Promise<Locator> {
  await page
    .locator(`.board-node[data-node-key="${key}"] .node-handle`)
    .click();
  const properties = page.getByRole('tab', { name: 'Properties', exact: true });
  if (!(await properties.isVisible())) {
    await page.locator('.dock-toggle').click();
  }
  await properties.click();
  return page.locator('app-graph-connections:visible');
}
export async function save(page: Page): Promise<Record<string, unknown>> {
  const write = page.waitForRequest(
    (request) =>
      request.method() === 'PUT' && request.url().endsWith('/workspace'),
  );
  await page
    .getByRole('button', { name: 'Save workspace', exact: true })
    .click();
  const document = (await write).postDataJSON().document;
  await expect(
    page.getByText('Workspace saved. This is not an executable graph.', {
      exact: true,
    }),
  ).toBeVisible();
  return document;
}
