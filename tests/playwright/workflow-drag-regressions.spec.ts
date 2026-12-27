import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';

const editor = '/studio/workflow-versions/fixture-flow/edit';

async function dropFirstStep(page: Page, x: number, y: number): Promise<void> {
  await page
    .locator('.palette-item')
    .first()
    .dragTo(page.locator('.canvas-stage'), { targetPosition: { x, y } });
}

for (const [width, height] of [
  [1366, 650],
  [1093, 614],
  [1024, 768],
]) {
  test(`Steps drag onto a visible canvas repeatedly at ${width}x${height}`, async ({
    page,
    appURL,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto(appURL + editor);
    await expect(page.locator('.board-node')).toHaveCount(2);
    const stage = (await page.locator('.canvas-stage').boundingBox())!;
    expect(stage.height).toBeGreaterThan(280);
    await dropFirstStep(page, 30, stage.height - 40);
    await expect(page.locator('.board-node')).toHaveCount(3);
    await expect(page.locator('.palette-item').first()).toBeVisible();
    await dropFirstStep(page, 120, stage.height - 40);
    await expect(page.locator('.board-node')).toHaveCount(4);
  });
}

test('A published version can be copied into an editable draft', async ({
  page,
  appURL,
}) => {
  const versions = '**/api/v1/workflow-versions';
  let planned: unknown = null;
  let applied: unknown = null;
  let saved: { positions: object } | null = null;
  await page.route(versions + '/fixture-flow', async (route) => {
    const response = await route.fetch();
    const body = await response.json();
    body.data.status = 'PUBLISHED';
    body.data.workflow_ref_id = 'owned-workflow';
    await route.fulfill({ response, json: body });
  });
  await page.route(versions + '/fixture-flow/default-preview', (route) => {
    planned = route.request().postDataJSON();
    return route.fulfill({
      json: {
        success: true,
        data: { plan_token: 'signed-plan', blockers: [] },
      },
    });
  });
  await page.route(versions + '/fixture-flow/default-apply', (route) => {
    applied = route.request().postDataJSON();
    return route.fulfill({
      json: {
        success: true,
        data: {
          workflow_version_ref_id: 'copied-draft',
          workspace_ref_id: 'copied-workspace',
          replayed: false,
        },
      },
    });
  });
  await page.route(versions + '/copied-draft', (route) =>
    route.fulfill({
      json: {
        success: true,
        data: { ref_id: 'copied-draft', number: 5, status: 'DRAFT' },
      },
    }),
  );
  await page.route(versions + '/copied-draft/workspace', async (route) => {
    const source = await page.request.get(
      appURL + '/api/v1/workflow-versions/fixture-flow/workspace',
    );
    const body = await source.json();
    if (route.request().method() === 'PUT') {
      saved = route.request().postDataJSON().document;
    }
    body.data.workflow_version_ref_id = 'copied-draft';
    // The service copies the graph without its layout.
    body.data.document = saved ?? { ...body.data.document, positions: {} };
    await route.fulfill({ json: body });
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(appURL + editor);
  await page
    .getByRole('button', { name: 'Edit a copy as draft', exact: true })
    .click();
  await expect(page).toHaveURL(/copied-draft\/edit$/);
  await expect(page.locator('.readonly-notice')).toHaveCount(0);
  await expect(page.locator('.board-node')).toHaveCount(2);
  expect(planned).toEqual({
    source_ref_id: 'fixture-flow',
    mode: 'successor',
    workspace_ref_id: 'fixture-workspace',
  });
  expect(applied).toMatchObject({ plan_token: 'signed-plan' });
  expect(Object.keys(saved!.positions)).toHaveLength(2);
  await dropFirstStep(page, 40, 400);
  await expect(page.locator('.board-node')).toHaveCount(3);
});

test('A control line dropped on a data port snaps to the step control input', async ({
  page,
  appURL,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(appURL + editor);
  const from = page.locator(
    '.board-node[data-node-key="review"] .control-port.output-port .port-socket',
  );
  const to = page.locator(
    '.board-node[data-node-key="prepare"] .data-port .input-socket',
  );
  const source = (await from.boundingBox())!;
  const target = (await to.boundingBox())!;
  await page.mouse.move(
    source.x + source.width / 2,
    source.y + source.height / 2,
  );
  await page.mouse.down();
  await page.mouse.move(
    target.x + target.width / 2,
    target.y + target.height / 2,
    { steps: 20 },
  );
  await page.mouse.up();
  await page
    .locator('.connection-choice')
    .getByRole('button', { name: 'Connect', exact: true })
    .click();
  await expect(page.locator('f-connection:not(.data-edge)')).toHaveCount(2);
  await expect(page.locator('f-connection.data-edge')).toHaveCount(1);
});
