// @ts-check
import { test, expect } from '@playwright/test';

// Clear localStorage before each test for isolation
test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

// ═══════════════════════════════════════════════
// Phase 1: First-time student arrives
// ═══════════════════════════════════════════════

test.describe('First visit - empty state', () => {
  test('shows welcome message and start button', async ({ page }) => {
    await expect(page.locator('.empty-state h2')).toHaveText('Welcome to Step Back');
    await expect(page.locator('.empty-state [data-action="new-project"]')).toBeVisible();
  });

  test('tab bar has only the + New button', async ({ page }) => {
    const tabs = page.locator('.tab-bar .tab');
    await expect(tabs).toHaveCount(1);
    await expect(tabs.first()).toHaveText('+ New');
  });

  test('no mini launchpad bar visible', async ({ page }) => {
    await expect(page.locator('#launchpadMini')).not.toBeVisible();
  });
});

// ═══════════════════════════════════════════════
// Phase 2: Student creates their first project
// ═══════════════════════════════════════════════

test.describe('Create first project', () => {
  test('clicking "Start your first project" creates a project', async ({ page }) => {
    await page.click('[data-action="new-project"]');

    // Project name field should exist and be focused
    const nameInput = page.locator('.field-input-name');
    await expect(nameInput).toBeVisible();
    await expect(nameInput).toBeFocused();
    await expect(nameInput).toHaveValue('New Project');
  });

  test('project gets default links', async ({ page }) => {
    await page.click('[data-action="new-project"]');

    const linkRows = page.locator('.link-row');
    await expect(linkRows).toHaveCount(4);

    // Check default labels
    const labels = page.locator('[data-field="link.label"]');
    await expect(labels.nth(0)).toHaveValue('My app file');
    await expect(labels.nth(1)).toHaveValue('AI Chat');
    await expect(labels.nth(2)).toHaveValue('Code Editor');
    await expect(labels.nth(3)).toHaveValue('My Folder');
  });

  test('launchpad shows welcome state for new project', async ({ page }) => {
    await page.click('[data-action="new-project"]');
    await expect(page.locator('.launchpad-welcome')).toHaveText('Ready to start! Begin by writing your spec below.');
  });

  test('tab bar shows the project tab', async ({ page }) => {
    await page.click('[data-action="new-project"]');
    const activeTab = page.locator('.tab[aria-selected="true"]');
    await expect(activeTab).toHaveText('New Project');
  });
});

// ═══════════════════════════════════════════════
// Phase 3: Student names project and writes spec
// ═══════════════════════════════════════════════

test.describe('Edit project details', () => {
  test.beforeEach(async ({ page }) => {
    await page.click('[data-action="new-project"]');
  });

  test('rename project — updates tab bar on blur', async ({ page }) => {
    const nameInput = page.locator('.field-input-name');
    await nameInput.fill('My Weather App');
    await nameInput.blur();

    // Tab should update
    const activeTab = page.locator('.tab[aria-selected="true"]');
    await expect(activeTab).toHaveText('My Weather App');
  });

  test('add description', async ({ page }) => {
    const descInput = page.locator('.field-input-desc');
    await descInput.fill('Shows weather for my city');
    await descInput.blur();

    // Persists after reload
    await page.reload();
    await expect(page.locator('.field-input-desc')).toHaveValue('Shows weather for my city');
  });

  test('fill in spec fields', async ({ page }) => {
    const specField = page.locator('#spec-whatItDoes');
    await specField.fill('A weather dashboard that shows temperature and rain');
    await specField.blur();

    await page.reload();
    await expect(page.locator('#spec-whatItDoes')).toHaveValue('A weather dashboard that shows temperature and rain');
  });

  test('toggle status cycles through green → yellow → red', async ({ page }) => {
    const statusBtn = page.locator('[data-action="toggle-status"]');
    await expect(statusBtn).toContainText('Going well');

    await statusBtn.click();
    await expect(statusBtn).toContainText('Working on it');

    await statusBtn.click();
    await expect(statusBtn).toContainText('Stuck');

    await statusBtn.click();
    await expect(statusBtn).toContainText('Going well');
  });
});

// ═══════════════════════════════════════════════
// Phase 4: Student works with links
// ═══════════════════════════════════════════════

test.describe('My Links', () => {
  test.beforeEach(async ({ page }) => {
    await page.click('[data-action="new-project"]');
  });

  test('edit a link label and URL', async ({ page }) => {
    const firstLabel = page.locator('[data-field="link.label"]').first();
    const firstUrl = page.locator('[data-field="link.url"]').first();

    await firstLabel.fill('My index.html');
    await firstUrl.fill('https://replit.com/@student/weather-app');
    await firstUrl.blur();

    await page.reload();
    await expect(page.locator('[data-field="link.label"]').first()).toHaveValue('My index.html');
    await expect(page.locator('[data-field="link.url"]').first()).toHaveValue('https://replit.com/@student/weather-app');
  });

  test('link with URL shows active open button', async ({ page }) => {
    const firstUrl = page.locator('[data-field="link.url"]').first();
    await firstUrl.fill('https://example.com');
    await firstUrl.blur();

    // Need to re-render for the open button to become active
    // The open button state is set at render time, so we need a re-render
    await page.reload();
    const openBtn = page.locator('.link-open').first();
    await expect(openBtn).not.toHaveClass(/link-open-disabled/);
  });

  test('add a new link', async ({ page }) => {
    await expect(page.locator('.link-row')).toHaveCount(4);
    await page.click('[data-action="add-link"]');
    await expect(page.locator('.link-row')).toHaveCount(5);
  });

  test('delete a link with undo', async ({ page }) => {
    await expect(page.locator('.link-row')).toHaveCount(4);
    await page.locator('[data-action="delete-link"]').first().click();
    await expect(page.locator('.link-row')).toHaveCount(3);

    // Toast with undo should appear
    await expect(page.locator('.toast')).toHaveClass(/show/);
    await expect(page.locator('.undo-btn')).toBeVisible();

    // Click undo
    await page.click('[data-action="undo"]');
    await expect(page.locator('.link-row')).toHaveCount(4);
  });

  test('reorder links with up/down buttons', async ({ page }) => {
    // Get second link label
    const secondLabel = page.locator('[data-field="link.label"]').nth(1);
    await expect(secondLabel).toHaveValue('AI Chat');

    // Move it up
    await page.locator('[data-action="move-link-up"]').first().click();

    // Now first link should be "AI Chat"
    await expect(page.locator('[data-field="link.label"]').first()).toHaveValue('AI Chat');
  });

  test('max 8 links enforced', async ({ page }) => {
    // Add 4 more to get to 8
    for (let i = 0; i < 4; i++) {
      await page.click('[data-action="add-link"]');
    }
    await expect(page.locator('.link-row')).toHaveCount(8);

    // Add button should be gone
    await expect(page.locator('[data-action="add-link"]')).toHaveCount(0);
  });
});

// ═══════════════════════════════════════════════
// Phase 5: Student adds iterations
// ═══════════════════════════════════════════════

test.describe('Iteration log', () => {
  test.beforeEach(async ({ page }) => {
    await page.click('[data-action="new-project"]');
  });

  test('add first iteration — v1 created, focus on whatChanged', async ({ page }) => {
    await page.click('[data-action="add-iteration"]');

    const versionLabel = page.locator('.iter-version').first();
    await expect(versionLabel).toHaveText('v1');

    // whatChanged textarea should be focused
    const whatChanged = page.locator('[data-field="iteration.whatChanged"]').first();
    await expect(whatChanged).toBeFocused();
  });

  test('step back prompt appears after adding iteration', async ({ page }) => {
    await page.click('[data-action="add-iteration"]');
    await expect(page.locator('.stepback-prompt')).toBeVisible();
  });

  test('dismiss step back prompt', async ({ page }) => {
    await page.click('[data-action="add-iteration"]');
    await page.click('[data-action="dismiss-stepback-prompt"]');
    await expect(page.locator('.stepback-prompt')).toHaveCount(0);
  });

  test('fill iteration fields and persist', async ({ page }) => {
    await page.click('[data-action="add-iteration"]');

    const whatChanged = page.locator('[data-field="iteration.whatChanged"]').first();
    await whatChanged.fill('Added the main temperature display');
    await whatChanged.blur();

    const whatLearned = page.locator('[data-field="iteration.whatLearned"]').first();
    await whatLearned.fill('How to use fetch() to call an API');
    await whatLearned.blur();

    await page.reload();
    await expect(page.locator('[data-field="iteration.whatChanged"]').first()).toHaveValue('Added the main temperature display');
    await expect(page.locator('[data-field="iteration.whatLearned"]').first()).toHaveValue('How to use fetch() to call an API');
  });

  test('multiple iterations — newest first, older collapsible', async ({ page }) => {
    // Add 3 iterations
    for (let i = 0; i < 3; i++) {
      await page.click('[data-action="add-iteration"]');
      const field = page.locator('[data-field="iteration.whatChanged"]').first();
      await field.fill(`Change ${i + 1}`);
      await field.blur();
    }

    // Newest (v3) should be first and visible
    await expect(page.locator('.iter-version').first()).toHaveText('v3');

    // Third entry (v1) should be in a <details> (collapsible)
    const collapsedEntries = page.locator('details.iteration-entry');
    await expect(collapsedEntries).toHaveCount(1); // only v1 collapses (idx > 1)
  });

  test('delete iteration with undo', async ({ page }) => {
    await page.click('[data-action="add-iteration"]');
    const field = page.locator('[data-field="iteration.whatChanged"]').first();
    await field.fill('Something important');
    await field.blur();

    await page.click('[data-action="delete-iteration"]');

    // Iteration gone
    await expect(page.locator('.iteration-entry')).toHaveCount(0);

    // Undo it
    await page.click('[data-action="undo"]');
    await expect(page.locator('.iteration-entry')).toHaveCount(1);
  });
});

// ═══════════════════════════════════════════════
// Phase 6: Launchpad updates with data
// ═══════════════════════════════════════════════

test.describe('Launchpad with data', () => {
  test('shows "I was working on" after adding iteration', async ({ page }) => {
    await page.click('[data-action="new-project"]');
    await page.click('[data-action="add-iteration"]');

    const whatChanged = page.locator('[data-field="iteration.whatChanged"]').first();
    await whatChanged.fill('Built the search feature');
    await whatChanged.blur();

    // Reload to see launchpad update
    await page.reload();

    await expect(page.locator('.launchpad-item-value')).toContainText(['Built the search feature']);
  });

  test('shows "My next step" from Step Back Q2', async ({ page }) => {
    await page.click('[data-action="new-project"]');

    // Add an iteration first (so launchpad has content)
    await page.click('[data-action="add-iteration"]');
    const whatChanged = page.locator('[data-field="iteration.whatChanged"]').first();
    await whatChanged.fill('Added buttons');
    await whatChanged.blur();

    // Add a step back
    await page.click('[data-action="add-stepback"]');
    const q2 = page.locator('[data-field="stepback.oneThingBetter"]').first();
    await q2.fill('Add error handling for bad input');
    await q2.blur();

    await page.reload();

    const launchpadText = await page.locator('#launchpad').textContent();
    expect(launchpadText).toContain('Add error handling for bad input');
  });

  test('shows status and last session date', async ({ page }) => {
    await page.click('[data-action="new-project"]');
    await page.click('[data-action="add-iteration"]');
    const field = page.locator('[data-field="iteration.whatChanged"]').first();
    await field.fill('Initial setup');
    await field.blur();

    await page.reload();

    await expect(page.locator('.launchpad-item-label')).toContainText(['Last session']);
    await expect(page.locator('.launchpad-item-label')).toContainText(['Status']);
    await expect(page.locator('.launchpad-item-value')).toContainText(['Today']);
  });
});

// ═══════════════════════════════════════════════
// Phase 7: Concepts
// ═══════════════════════════════════════════════

test.describe('Concepts I\'ve Met', () => {
  test.beforeEach(async ({ page }) => {
    await page.click('[data-action="new-project"]');
  });

  test('add a concept', async ({ page }) => {
    await page.click('[data-action="add-concept"]');

    const nameInput = page.locator('[data-field="concept.name"]').first();
    await expect(nameInput).toBeFocused();
    await nameInput.fill('API');
    await nameInput.blur();

    await page.reload();
    await expect(page.locator('[data-field="concept.name"]').first()).toHaveValue('API');
  });

  test('cycle concept status: seen → partial → confident', async ({ page }) => {
    await page.click('[data-action="add-concept"]');
    const statusBtn = page.locator('.concept-status-btn').first();

    await expect(statusBtn).toContainText('Seen it');
    await statusBtn.click();
    await expect(statusBtn).toContainText('Kinda get it');
    await statusBtn.click();
    await expect(statusBtn).toContainText('I get this');
    await statusBtn.click();
    await expect(statusBtn).toContainText('Seen it');
  });

  test('filter concepts', async ({ page }) => {
    // Add two concepts with different statuses
    await page.click('[data-action="add-concept"]');
    const name1 = page.locator('[data-field="concept.name"]').first();
    await name1.fill('Variables');
    await name1.blur();

    await page.click('[data-action="add-concept"]');
    const name2 = page.locator('[data-field="concept.name"]').last();
    await name2.fill('Functions');
    await name2.blur();

    // Toggle second concept to "confident"
    await page.locator('.concept-status-btn').last().click(); // seen → partial
    await page.locator('.concept-status-btn').last().click(); // partial → confident

    // Filter to "confident"
    await page.click('[data-filter="confident"]');
    const items = page.locator('.concept-item');
    await expect(items).toHaveCount(1);
    await expect(page.locator('[data-field="concept.name"]').first()).toHaveValue('Functions');

    // Filter back to "all"
    await page.click('[data-filter="all"]');
    await expect(page.locator('.concept-item')).toHaveCount(2);
  });

  test('delete concept with undo', async ({ page }) => {
    await page.click('[data-action="add-concept"]');
    const name = page.locator('[data-field="concept.name"]').first();
    await name.fill('DOM');
    await name.blur();

    await page.click('[data-action="delete-concept"]');
    await expect(page.locator('.concept-item')).toHaveCount(0);

    await page.click('[data-action="undo"]');
    await expect(page.locator('.concept-item')).toHaveCount(1);
    await expect(page.locator('[data-field="concept.name"]').first()).toHaveValue('DOM');
  });
});

// ═══════════════════════════════════════════════
// Phase 8: Step Back reflections
// ═══════════════════════════════════════════════

test.describe('Step Back reflections', () => {
  test.beforeEach(async ({ page }) => {
    await page.click('[data-action="new-project"]');
  });

  test('add a step back reflection', async ({ page }) => {
    await page.click('[data-action="add-stepback"]');
    const q1 = page.locator('[data-field="stepback.becomingWhatIImagined"]').first();
    await expect(q1).toBeFocused();
    await q1.fill('It\'s simpler than I imagined but that\'s OK');
    await q1.blur();

    await page.reload();
    await expect(page.locator('[data-field="stepback.becomingWhatIImagined"]').first())
      .toHaveValue("It's simpler than I imagined but that's OK");
  });

  test('step back prompted after adding iteration', async ({ page }) => {
    await page.click('[data-action="add-iteration"]');
    await expect(page.locator('.stepback-prompt')).toBeVisible();

    // Click the Step Back button in the prompt
    await page.locator('.stepback-prompt [data-action="add-stepback"]').click();
    await expect(page.locator('.stepback-prompt')).toHaveCount(0);

    // Step back entry should exist
    await expect(page.locator('.stepback-entry')).toHaveCount(1);
  });
});

// ═══════════════════════════════════════════════
// Phase 9: Export
// ═══════════════════════════════════════════════

test.describe('Export', () => {
  test.beforeEach(async ({ page }) => {
    await page.click('[data-action="new-project"]');
    const nameInput = page.locator('.field-input-name');
    await nameInput.fill('Weather App');
    await nameInput.blur();

    // Add spec content
    const spec = page.locator('#spec-whatItDoes');
    await spec.fill('Shows weather data');
    await spec.blur();
  });

  test('export full context copies to clipboard', async ({ page }) => {
    // Open the export section
    await page.locator('summary:has-text("Export")').click();

    // Grant clipboard permission
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    await page.click('[data-type="full"]');
    await expect(page.locator('.toast')).toContainText('Copied');

    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toContain('MY APP: Weather App');
    expect(clipboard).toContain('Shows weather data');
  });

  test('export spec only', async ({ page }) => {
    await page.locator('summary:has-text("Export")').click();
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    await page.click('[data-type="spec"]');
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toContain('THE SPEC');
    expect(clipboard).toContain('Shows weather data');
  });
});

// ═══════════════════════════════════════════════
// Phase 10: Multi-project management
// ═══════════════════════════════════════════════

test.describe('Multiple projects', () => {
  test('create and switch between projects', async ({ page }) => {
    // Create first project
    await page.click('[data-action="new-project"]');
    const name1 = page.locator('.field-input-name');
    await name1.fill('Project A');
    await name1.blur();

    // Create second project
    await page.click('.tab-new');
    const name2 = page.locator('.field-input-name');
    await name2.fill('Project B');
    await name2.blur();

    // Switch to first project
    await page.locator('.tab:has-text("Project A")').click();
    await expect(page.locator('.field-input-name')).toHaveValue('Project A');

    // Switch back to second
    await page.locator('.tab:has-text("Project B")').click();
    await expect(page.locator('.field-input-name')).toHaveValue('Project B');
  });

  test('data stays separate between projects', async ({ page }) => {
    // Create project A with an iteration
    await page.click('[data-action="new-project"]');
    await page.locator('.field-input-name').fill('Project A');
    await page.locator('.field-input-name').blur();
    await page.click('[data-action="add-iteration"]');
    const fieldA = page.locator('[data-field="iteration.whatChanged"]').first();
    await fieldA.fill('Built login page');
    await fieldA.blur();

    // Create project B — should have no iterations
    await page.click('.tab-new');
    await expect(page.locator('.iteration-entry')).toHaveCount(0);

    // Switch back to A — iteration should still be there
    await page.locator('.tab:has-text("Project A")').click();
    await expect(page.locator('[data-field="iteration.whatChanged"]').first()).toHaveValue('Built login page');
  });

  test('delete a project', async ({ page }) => {
    await page.click('[data-action="new-project"]');
    await page.locator('.field-input-name').fill('Doomed Project');
    await page.locator('.field-input-name').blur();

    // Accept the confirm dialog
    page.once('dialog', dialog => dialog.accept());
    await page.click('[data-action="delete-project"]');

    // Should be back to empty state
    await expect(page.locator('.empty-state')).toBeVisible();
  });
});

// ═══════════════════════════════════════════════
// Phase 11: Spec history
// ═══════════════════════════════════════════════

test.describe('Spec history', () => {
  test('save spec version and view history', async ({ page }) => {
    await page.click('[data-action="new-project"]');

    const spec = page.locator('#spec-whatItDoes');
    await spec.fill('Version 1 of spec');
    await spec.blur();

    await page.click('[data-action="save-spec-version"]');
    await expect(page.locator('.toast')).toContainText('Spec version saved');

    // Update spec
    await spec.fill('Version 2 of spec');
    await spec.blur();

    await page.click('[data-action="save-spec-version"]');

    // Open history
    await page.locator('summary:has-text("Spec history")').click();
    const entries = page.locator('.spec-history-entry');
    await expect(entries).toHaveCount(2);
  });
});

// ═══════════════════════════════════════════════
// Phase 12: Persistence & reload
// ═══════════════════════════════════════════════

test.describe('Persistence', () => {
  test('full student workflow persists across reload', async ({ page }) => {
    // Create project
    await page.click('[data-action="new-project"]');
    await page.locator('.field-input-name').fill('My Portfolio');
    await page.locator('.field-input-name').blur();

    // Write spec
    await page.locator('#spec-whatItDoes').fill('A personal portfolio site');
    await page.locator('#spec-whatItDoes').blur();

    // Add iteration
    await page.click('[data-action="add-iteration"]');
    await page.locator('[data-field="iteration.whatChanged"]').first().fill('Created HTML structure');
    await page.locator('[data-field="iteration.whatChanged"]').first().blur();

    // Add concept
    await page.click('[data-action="add-concept"]');
    await page.locator('[data-field="concept.name"]').first().fill('CSS Grid');
    await page.locator('[data-field="concept.name"]').first().blur();

    // Add step back
    await page.click('[data-action="add-stepback"]');
    await page.locator('[data-field="stepback.oneThingBetter"]').first().fill('Add responsive design');
    await page.locator('[data-field="stepback.oneThingBetter"]').first().blur();

    // Reload
    await page.reload();

    // Verify everything persisted
    await expect(page.locator('.field-input-name')).toHaveValue('My Portfolio');
    await expect(page.locator('#spec-whatItDoes')).toHaveValue('A personal portfolio site');
    await expect(page.locator('[data-field="iteration.whatChanged"]').first()).toHaveValue('Created HTML structure');
    await expect(page.locator('[data-field="concept.name"]').first()).toHaveValue('CSS Grid');
    await expect(page.locator('[data-field="stepback.oneThingBetter"]').first()).toHaveValue('Add responsive design');

    // Launchpad should show data
    const launchpadText = await page.locator('#launchpad').textContent();
    expect(launchpadText).toContain('Created HTML structure');
    expect(launchpadText).toContain('Add responsive design');
  });
});

// ═══════════════════════════════════════════════
// Phase 13: Auto-collapse launchpad (scroll)
// ═══════════════════════════════════════════════

test.describe('Launchpad auto-collapse', () => {
  test('mini bar appears when scrolled past launchpad and hides when scrolled back', async ({ page }) => {
    await page.click('[data-action="new-project"]');
    await page.locator('.field-input-name').fill('Scroll Test');
    await page.locator('.field-input-name').blur();

    // Add an iteration so launchpad has content
    await page.click('[data-action="add-iteration"]');
    await page.locator('[data-field="iteration.whatChanged"]').first().fill('Test');
    await page.locator('[data-field="iteration.whatChanged"]').first().blur();
    await page.reload();

    // Scroll to top first — launchpad should be visible, mini bar hidden
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await expect(page.locator('#launchpadMini')).not.toBeVisible();

    // Scroll down past the launchpad
    await page.evaluate(() => window.scrollTo(0, 1000));
    await page.waitForTimeout(300);

    // Mini bar should now be visible
    await expect(page.locator('#launchpadMini')).toBeVisible();
    await expect(page.locator('#miniName')).toHaveText('Scroll Test');

    // Scroll back to top — mini bar should hide again
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await expect(page.locator('#launchpadMini')).not.toBeVisible();
  });
});

// ═══════════════════════════════════════════════
// Phase 14: Accessibility basics
// ═══════════════════════════════════════════════

test.describe('Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.click('[data-action="new-project"]');
  });

  test('all form inputs have labels or aria-labels', async ({ page }) => {
    const inputs = await page.locator('input:not([type="hidden"]), textarea').all();
    for (const input of inputs) {
      const hasAriaLabel = await input.getAttribute('aria-label');
      const id = await input.getAttribute('id');
      const hasFor = id ? await page.locator(`label[for="${id}"]`).count() : 0;
      const hasPlaceholder = await input.getAttribute('placeholder');
      expect(hasAriaLabel || hasFor > 0 || hasPlaceholder).toBeTruthy();
    }
  });

  test('tab bar has tablist role', async ({ page }) => {
    await expect(page.locator('.tab-bar')).toHaveAttribute('role', 'tablist');
  });

  test('status button has aria-label', async ({ page }) => {
    const statusBtn = page.locator('[data-action="toggle-status"]');
    const label = await statusBtn.getAttribute('aria-label');
    expect(label).toContain('Project status');
  });

  test('keyboard: Enter in name field blurs', async ({ page }) => {
    const nameInput = page.locator('.field-input-name');
    await nameInput.fill('Test');
    await nameInput.press('Enter');
    await expect(nameInput).not.toBeFocused();
  });
});

// ═══════════════════════════════════════════════
// Phase 15: Edge cases
// ═══════════════════════════════════════════════

test.describe('Edge cases', () => {
  test('save spec version with empty spec shows warning', async ({ page }) => {
    await page.click('[data-action="new-project"]');
    await page.click('[data-action="save-spec-version"]');
    await expect(page.locator('.toast')).toContainText('Write something');
  });

  test('spec auto-snapshots on add iteration', async ({ page }) => {
    await page.click('[data-action="new-project"]');

    const spec = page.locator('#spec-whatItDoes');
    await spec.fill('My app does X');
    await spec.blur();

    // Adding iteration should auto-snapshot
    await page.click('[data-action="add-iteration"]');

    // Check spec history count
    const data = await page.evaluate(() => {
      return JSON.parse(localStorage.getItem('stepback_notebook_v1'));
    });
    expect(data.projects[0].spec.history.length).toBe(1);
  });

  test('handles special characters in project name', async ({ page }) => {
    await page.click('[data-action="new-project"]');
    await page.locator('.field-input-name').fill('My "App" <script>alert(1)</script>');
    await page.locator('.field-input-name').blur();

    await page.reload();
    await expect(page.locator('.field-input-name')).toHaveValue('My "App" <script>alert(1)</script>');

    // The tab should render the text safely (escHtml escapes it in innerHTML)
    // Verify the tab's innerHTML contains escaped entities, not raw tags
    const tab = page.locator('.tab[aria-selected="true"]');
    const tabInner = await tab.innerHTML();
    expect(tabInner).toContain('&lt;script&gt;');
    expect(tabInner).not.toContain('<script>alert');
  });

  test('empty project name reverts (does not save blank)', async ({ page }) => {
    await page.click('[data-action="new-project"]');
    await page.locator('.field-input-name').fill('Good Name');
    await page.locator('.field-input-name').blur();

    // Clear the name
    await page.locator('.field-input-name').fill('');
    await page.locator('.field-input-name').blur();

    // Should still be "Good Name" since empty is rejected
    await page.reload();
    await expect(page.locator('.field-input-name')).toHaveValue('Good Name');
  });
});
