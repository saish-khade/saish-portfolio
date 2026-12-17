import { test, expect } from '@playwright/test';

test.describe('Saish Portfolio Comprehensive E2E Tests (Headed)', () => {
  test('should test every section, theme toggle, project filtering, and detail navigation', async ({ page }) => {
    // 1. Load Home Page
    await page.goto('http://127.0.0.1:4200/');
    await expect(page).toHaveTitle(/Saish Khade/);

    // 2. Test Dark / Light Mode Toggle
    const themeToggle = page.locator('button[aria-label*="Switch to"]');
    await expect(themeToggle).toBeVisible();

    const initialTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme') || 'dark');
    await themeToggle.click();
    await page.waitForTimeout(500);

    // Take verification screenshot of light mode
    await page.screenshot({ path: 'screenshots/light-mode-verified.png', fullPage: true });

    const toggledTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    expect(toggledTheme).not.toEqual(initialTheme);

    // Toggle back
    await themeToggle.click();
    const finalTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    expect(finalTheme).toEqual(initialTheme);

    // 3. Test Navigation Anchor Links
    const workNavLink = page.locator('header nav[aria-label="Primary"] a', { hasText: 'Work' });
    await workNavLink.click();
    await expect(page.locator('#projects')).toBeVisible();

    const expNavLink = page.locator('header nav[aria-label="Primary"] a', { hasText: 'Experience' });
    await expNavLink.click();
    await expect(page.locator('#experience')).toBeVisible();

    const skillsNavLink = page.locator('header nav[aria-label="Primary"] a', { hasText: 'Skills' });
    await skillsNavLink.click();
    await expect(page.locator('#skills')).toBeVisible();

    const aboutNavLink = page.locator('header nav[aria-label="Primary"] a', { hasText: 'About' });
    await aboutNavLink.click();
    await expect(page.locator('#about')).toBeVisible();

    // 4. Test Interactive Project Filtering
    await workNavLink.click();
    const angularFilter = page.locator('button.filter-chip', { hasText: 'Angular' });
    await expect(angularFilter).toBeVisible();
    await angularFilter.click();
    await expect(angularFilter).toHaveClass(/active/);

    const nestFilter = page.locator('button.filter-chip', { hasText: 'NestJS' });
    await nestFilter.click();
    await expect(nestFilter).toHaveClass(/active/);

    const allFilter = page.locator('button.filter-chip', { hasText: 'All' });
    await allFilter.click();
    await expect(allFilter).toHaveClass(/active/);

    // 5. Test Project Detail Navigation & Content
    const firstProjectLink = page.locator('app-project-card a.project-link').first();
    await expect(firstProjectLink).toBeVisible();
    await firstProjectLink.click();

    // Verify project detail page loaded
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('text=The problem')).toBeVisible();
    await expect(page.locator('text=My contribution')).toBeVisible();

    // Go back home using back button
    const backHome = page.locator('a', { hasText: 'Back to selected work' });
    await backHome.click();
    await expect(page.locator('#projects')).toBeVisible();

    // 6. Test Contact / Let's talk button
    const letsTalk = page.locator('a', { hasText: 'Let’s talk' }).first();
    await letsTalk.click();
    await expect(page.locator('#contact')).toBeVisible();
  });
});
