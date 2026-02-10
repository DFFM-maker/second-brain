import { test, expect } from '@playwright/test';

test('App Verification', async ({ page }) => {
    page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
    page.on('pageerror', error => console.log('BROWSER ERROR:', error.message));

    // 1. Navigate to the app
    console.log('Navigating to app...');
    await page.goto('http://localhost:5173');

    // 2. Wait for some content to be visible
    console.log('Waiting for content...');
    await page.waitForLoadState('networkidle');

    // 3. Verified Page Title/Header
    console.log('Verifying Header...');
    await expect(page.getByText('Second Brain').first()).toBeVisible();

    // 4. Sidebar Elements
    console.log('Verifying Sidebar...');
    await expect(page.getByText('New Chat')).toBeVisible();
    await expect(page.getByText('History').first()).toBeVisible();
    await expect(page.getByText('Recents').first()).toBeVisible();

    // 5. Test Chat Interface Load
    console.log('Verifying Chat Interface...');
    await expect(page.getByPlaceholder('Message Brain...')).toBeVisible();

    // 6. Test Model Selector presence
    await expect(page.getByText('llama3:8b')).toBeVisible();

    console.log('All checks passed!');

    // Take a screenshot
    await page.screenshot({ path: 'verification_result.png', fullPage: true });
});
