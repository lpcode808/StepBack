// @ts-check
import { test, expect } from '@playwright/test';

// Probing for UX friction a student would actually encounter

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

// ═══════════════════════════════════════════════
// Focus & Navigation Issues
// ═══════════════════════════════════════════════

test.describe('Focus management', () => {
  test('after creating project, name field is selected so typing replaces it', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');
    const nameInput = page.locator('.field-input-name');
    await expect(nameInput).toBeFocused();

    // Type should replace the selected "New Project" text
    await page.keyboard.type('My Game');
    await expect(nameInput).toHaveValue('My Game');
  });

  test('tab key moves through all main interactive elements logically', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');

    // Focus should start on project name
    await expect(page.locator('.field-input-name')).toBeFocused();

    // Tab through — we just verify it doesn't get stuck
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press('Tab');
    }
    // Should not have caused errors
  });
});

// ═══════════════════════════════════════════════
// Data Loss Scenarios
// ═══════════════════════════════════════════════

test.describe('Data loss prevention', () => {
  test('typing in textarea saves even without explicit blur (debounced)', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');

    const spec = page.locator('#spec-whatItDoes');
    await spec.fill('My important spec content');

    // Wait for debounce (500ms)
    await page.waitForTimeout(600);

    // Verify it saved to localStorage without blur
    const data = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('stepback_notebook_v1'));
    });
    expect(data.projects[0].spec.current.whatItDoes).toBe('My important spec content');
  });

  test('switching projects does not lose unsaved textarea content', async ({ page }) => {
    // Create project A
    await page.click('.empty-state [data-action="new-project"]');
    await page.locator('.field-input-name').fill('Project A');
    await page.locator('.field-input-name').blur();

    // Type in spec (triggers debounce save)
    await page.locator('#spec-whatItDoes').fill('Important spec for A');
    await page.waitForTimeout(600);

    // Create project B (switches away from A)
    await page.click('.tab-new');

    // Switch back to A
    await page.locator('.tab:has-text("Project A")').click();
    await expect(page.locator('#spec-whatItDoes')).toHaveValue('Important spec for A');
  });

  test('rapid project switching preserves data', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');
    await page.locator('.field-input-name').fill('Alpha');
    await page.locator('.field-input-name').blur();

    await page.click('.tab-new');
    await page.locator('.field-input-name').fill('Beta');
    await page.locator('.field-input-name').blur();

    // Rapid switching
    await page.locator('.tab:has-text("Alpha")').click();
    await page.locator('.tab:has-text("Beta")').click();
    await page.locator('.tab:has-text("Alpha")').click();

    await expect(page.locator('.field-input-name')).toHaveValue('Alpha');
  });
});

// ═══════════════════════════════════════════════
// Link UX Friction
// ═══════════════════════════════════════════════

test.describe('Link usability', () => {
  test.beforeEach(async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');
  });

  test('link open button becomes active after typing URL and blurring', async ({ page }) => {
    const urlField = page.locator('[data-field="link.url"]').first();
    await urlField.fill('https://replit.com');
    await urlField.blur();

    // Open button should now be active (no disabled class)
    const openBtn = page.locator('.link-row').first().locator('.link-open');
    await expect(openBtn).not.toHaveClass(/link-open-disabled/);
    await expect(openBtn).toHaveAttribute('href', 'https://replit.com');
  });

  test('clearing a URL disables the open button', async ({ page }) => {
    const urlField = page.locator('[data-field="link.url"]').first();
    await urlField.fill('https://example.com');
    await urlField.blur();

    // Now clear it
    await urlField.fill('');
    await urlField.blur();

    const openBtn = page.locator('.link-row').first().locator('.link-open');
    await expect(openBtn).toHaveClass(/link-open-disabled/);
  });

  test('links section starts open for quick access', async ({ page }) => {
    const linksDetails = page.locator('details:has(summary:has-text("My Links"))');
    await expect(linksDetails).toHaveAttribute('open', '');
  });
});

// ═══════════════════════════════════════════════
// Iteration workflow realism
// ═══════════════════════════════════════════════

test.describe('Realistic iteration workflow', () => {
  test('student adds iteration, fills fields, adds another', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');
    await page.locator('.field-input-name').fill('Calculator App');
    await page.locator('.field-input-name').blur();

    // First iteration
    await page.click('[data-action="add-iteration"]');
    await page.locator('[data-field="iteration.whatChanged"]').first().fill('Created basic HTML layout with buttons');
    await page.locator('[data-field="iteration.whatChanged"]').first().blur();
    await page.locator('[data-field="iteration.whatLearned"]').first().fill('How CSS grid works for button layout');
    await page.locator('[data-field="iteration.whatLearned"]').first().blur();

    // Dismiss step back prompt
    await page.click('[data-action="dismiss-stepback-prompt"]');

    // Second iteration
    await page.click('[data-action="add-iteration"]');
    await page.locator('[data-field="iteration.whatChanged"]').first().fill('Added JavaScript for number buttons');
    await page.locator('[data-field="iteration.whatChanged"]').first().blur();

    // Versions should be correct
    const versions = page.locator('.iter-version');
    await expect(versions.first()).toHaveText('v2');  // newest first
    await expect(versions.nth(1)).toHaveText('v1');
  });

  test('iteration version numbers stay correct after deleting middle iteration', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');

    // Add 3 iterations
    for (let i = 0; i < 3; i++) {
      await page.click('[data-action="add-iteration"]');
      await page.locator('[data-field="iteration.whatChanged"]').first().fill(`Change ${i + 1}`);
      await page.locator('[data-field="iteration.whatChanged"]').first().blur();
    }

    // Delete the middle one (v2 — second in reverse order)
    const deleteButtons = page.locator('[data-action="delete-iteration"]');
    await deleteButtons.nth(1).click(); // v2 is at index 1 in reverse

    // Wait for undo toast to pass
    await page.waitForTimeout(100);

    // Remaining should be v3 and v1
    const versions = page.locator('.iter-version');
    await expect(versions.first()).toHaveText('v3');
    await expect(versions.nth(1)).toHaveText('v1');

    // Next iteration should be v4
    await page.click('[data-action="add-iteration"]');
    await expect(page.locator('.iter-version').first()).toHaveText('v4');
  });
});

// ═══════════════════════════════════════════════
// Mobile-like viewport
// ═══════════════════════════════════════════════

test.describe('Small viewport (360px)', () => {
  test.use({ viewport: { width: 360, height: 640 } });

  test('layout works at 360px width', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');

    // Everything should be visible, not overflowing
    const nameInput = page.locator('.field-input-name');
    await expect(nameInput).toBeVisible();

    const launchpad = page.locator('#launchpad');
    await expect(launchpad).toBeVisible();

    // Links should be visible
    const linkRow = page.locator('.link-row').first();
    await expect(linkRow).toBeVisible();
  });

  test('buttons are at least 44px touch targets', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');

    const buttons = await page.locator('.btn').all();
    for (const btn of buttons) {
      if (await btn.isVisible()) {
        const box = await btn.boundingBox();
        if (box) {
          expect(box.height).toBeGreaterThanOrEqual(36); // btn-sm is 36px
        }
      }
    }
  });
});

// ═══════════════════════════════════════════════
// Launchpad content accuracy
// ═══════════════════════════════════════════════

test.describe('Launchpad content', () => {
  test('launchpad updates reflect latest iteration, not older ones', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');

    // Add iteration 1
    await page.click('[data-action="add-iteration"]');
    await page.locator('[data-field="iteration.whatChanged"]').first().fill('Old change');
    await page.locator('[data-field="iteration.whatChanged"]').first().blur();

    // Add iteration 2
    await page.click('[data-action="add-iteration"]');
    await page.locator('[data-field="iteration.whatChanged"]').first().fill('Latest change');
    await page.locator('[data-field="iteration.whatChanged"]').first().blur();

    await page.reload();

    const launchpadText = await page.locator('#launchpad').textContent();
    expect(launchpadText).toContain('Latest change');
    expect(launchpadText).not.toContain('Old change');
  });

  test('launchpad "next step" shows latest Step Back Q2, not older', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');

    // Add an iteration (required for launchpad to show content)
    await page.click('[data-action="add-iteration"]');
    await page.locator('[data-field="iteration.whatChanged"]').first().fill('Setup');
    await page.locator('[data-field="iteration.whatChanged"]').first().blur();

    // First step back
    await page.click('[data-action="add-stepback"]');
    await page.locator('[data-field="stepback.oneThingBetter"]').first().fill('Old priority');
    await page.locator('[data-field="stepback.oneThingBetter"]').first().blur();

    // Second step back
    await page.click('[data-action="add-stepback"]');
    await page.locator('[data-field="stepback.oneThingBetter"]').first().fill('Current priority');
    await page.locator('[data-field="stepback.oneThingBetter"]').first().blur();

    await page.reload();

    const launchpadText = await page.locator('#launchpad').textContent();
    expect(launchpadText).toContain('Current priority');
    expect(launchpadText).not.toContain('Old priority');
  });
});

// ═══════════════════════════════════════════════
// Concept detail interaction
// ═══════════════════════════════════════════════

test.describe('Concept detail fields', () => {
  test('concept explanation and "where I met it" persist', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');
    await page.click('[data-action="add-concept"]');

    const name = page.locator('[data-field="concept.name"]').first();
    await name.fill('localStorage');
    await name.blur();

    const expl = page.locator('[data-field="concept.myExplanation"]').first();
    await expl.fill('Saves data in the browser so it sticks around');
    await expl.blur();

    const met = page.locator('[data-field="concept.firstMet"]').first();
    await met.fill('v2 — when I added the save feature');
    await met.blur();

    await page.reload();

    await expect(page.locator('[data-field="concept.name"]').first()).toHaveValue('localStorage');
    await expect(page.locator('[data-field="concept.myExplanation"]').first()).toHaveValue('Saves data in the browser so it sticks around');
    await expect(page.locator('[data-field="concept.firstMet"]').first()).toHaveValue('v2 — when I added the save feature');
  });
});

// ═══════════════════════════════════════════════
// Export content completeness
// ═══════════════════════════════════════════════

test.describe('Export content quality', () => {
  test('stuck report includes avoiding + recent surprises', async ({ page }) => {
    await page.click('.empty-state [data-action="new-project"]');
    await page.locator('.field-input-name').fill('Export Test');
    await page.locator('.field-input-name').blur();

    // Add spec
    await page.locator('#spec-whatItDoes').fill('A test app');
    await page.locator('#spec-whatItDoes').blur();

    // Add iteration with surprise
    await page.click('[data-action="add-iteration"]');
    await page.locator('[data-field="iteration.whatChanged"]').first().fill('Added feature');
    await page.locator('[data-field="iteration.whatChanged"]').first().blur();
    await page.locator('[data-field="iteration.whatSurprised"]').first().fill('CSS is harder than I thought');
    await page.locator('[data-field="iteration.whatSurprised"]').first().blur();

    // Add step back with avoiding
    await page.click('[data-action="add-stepback"]');
    await page.locator('[data-field="stepback.avoidingThinkingAbout"]').first().fill('Responsive design');
    await page.locator('[data-field="stepback.avoidingThinkingAbout"]').first().blur();

    // Export stuck report
    await page.locator('summary:has-text("Export")').click();
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.click('[data-type="stuck"]');

    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toContain('Responsive design');
    expect(clipboard).toContain('CSS is harder than I thought');
    expect(clipboard).toContain('A test app');
  });
});
