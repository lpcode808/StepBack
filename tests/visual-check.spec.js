// @ts-check
import { test, expect } from '@playwright/test';

// Visual and UX spot-checks — things a student would notice

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test.describe('Visual polish', () => {
  test('textarea auto-resizes with content (field-sizing: content)', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');

    const spec = page.locator('#spec-whatItDoes');
    const initialHeight = (await spec.boundingBox()).height;

    // Fill with multiline content
    await spec.fill('Line 1\nLine 2\nLine 3\nLine 4\nLine 5');

    const newHeight = (await spec.boundingBox()).height;
    // Should be taller now (field-sizing: content)
    expect(newHeight).toBeGreaterThan(initialHeight);
  });

  test('project name input is visually prominent', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');
    const nameInput = page.locator('.field-input-name');
    const fontSize = await nameInput.evaluate(el => getComputedStyle(el).fontSize);
    const parsed = parseFloat(fontSize);
    expect(parsed).toBeGreaterThanOrEqual(20); // 1.25rem+ at 16px base
  });

  test('section borders and spacing look consistent', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');

    const sections = await page.locator('.section').all();
    expect(sections.length).toBeGreaterThanOrEqual(5); // launchpad, links, header, spec, iterations, concepts, step back, export

    for (const section of sections) {
      const box = await section.boundingBox();
      expect(box.width).toBeGreaterThan(300);
    }
  });
});

test.describe('Edge case: long content', () => {
  test('very long project name truncates in tab', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');
    await page.locator('.field-input-name').fill('My Super Amazing Ultra Incredible Weather Forecasting Application v2');
    await page.locator('.field-input-name').blur();

    // Tab should still be functional (may truncate or scroll)
    const tab = page.locator('.tab[aria-selected="true"]');
    await expect(tab).toBeVisible();
    // Tab bar scrolls, so the tab can be wide but shouldn't break layout
    const tabBox = await tab.boundingBox();
    expect(tabBox.height).toBeLessThan(60); // doesn't wrap to huge height
  });

  test('very long spec content stays within container', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');
    const spec = page.locator('#spec-whatItDoes');
    const longText = 'A'.repeat(500);
    await spec.fill(longText);

    const specBox = await spec.boundingBox();
    const containerBox = await page.locator('.container').boundingBox();
    expect(specBox.width).toBeLessThanOrEqual(containerBox.width);
  });
});

test.describe('Interaction patterns students expect', () => {
  test('clicking empty area does not accidentally trigger actions', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');

    const projectCount = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('stepback_notebook_v1')).projects.length;
    });
    expect(projectCount).toBe(1);

    // Click empty space in the container
    await page.locator('.container').click({ position: { x: 10, y: 10 } });

    // Still just 1 project
    const afterCount = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('stepback_notebook_v1')).projects.length;
    });
    expect(afterCount).toBe(1);
  });

  test('toast disappears automatically after ~2 seconds', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');
    await page.click('[data-action="save-spec-version"]'); // triggers toast
    await expect(page.locator('.toast')).toHaveClass(/show/);

    // Wait for auto-dismiss
    await page.waitForTimeout(2500);
    await expect(page.locator('.toast')).not.toHaveClass(/show/);
  });

  test('undo toast stays for 5 seconds', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');
    await page.click('[data-action="add-concept"]');
    await page.locator('[data-field="concept.name"]').first().fill('Test');
    await page.locator('[data-field="concept.name"]').first().blur();

    await page.click('[data-action="delete-concept"]');
    await expect(page.locator('.toast')).toHaveClass(/show/);

    // Still showing after 3 seconds
    await page.waitForTimeout(3000);
    await expect(page.locator('.toast')).toHaveClass(/show/);

    // Gone after 5.5 seconds total
    await page.waitForTimeout(2500);
    await expect(page.locator('.toast')).not.toHaveClass(/show/);
  });
});

test.describe('Potential confusion points', () => {
  test('delete project requires confirmation', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');

    // Reject the confirm dialog
    page.once('dialog', dialog => dialog.dismiss());
    await page.click('[data-action="delete-project"]');

    // Project should still exist
    await expect(page.locator('.field-input-name')).toBeVisible();
  });

  test('new project button in tab bar works from any state', async ({ page }) => {
    // From empty state
    await page.click('.tab-new');
    await expect(page.locator('.field-input-name')).toBeVisible();

    // From existing project
    await page.click('.tab-new');
    const tabs = page.locator('.tab:not(.tab-new)');
    await expect(tabs).toHaveCount(2);
  });

  test('link open button for empty URL is visually disabled', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');

    const openBtn = page.locator('.link-open').first();
    await expect(openBtn).toHaveClass(/link-open-disabled/);

    // Should have reduced opacity
    const opacity = await openBtn.evaluate(el => getComputedStyle(el).opacity);
    expect(parseFloat(opacity)).toBeLessThan(1);
  });
});
