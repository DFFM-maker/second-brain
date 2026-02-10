import { test, expect } from '@playwright/test';

test('App Verification', async ({ page }) => {
    // 1. Navigate to the app (should redirect to login)
    console.log('Navigating to app...');
    await page.goto('http://localhost:5173');

    // 2. Perform login
    console.log('Logging in...');
    await page.getByRole('button', { name: /Sign in with Google/i }).click();
    await page.waitForURL('**/');

    // 3. Verified Page Title/Header
    console.log('Verifying Header...');
    await expect(page.getByText('Second Brain').first()).toBeVisible();

    // 4. Sidebar Elements
    console.log('Verifying Sidebar...');
    await expect(page.getByText('New Chat')).toBeVisible();
    await expect(page.getByText('History').first()).toBeVisible();

    // 5. Test Chat Interface Load
    console.log('Verifying Chat Interface...');
    await expect(page.getByPlaceholder(/Ask anything/i)).toBeVisible();

    // 6. Test Model Selector presence
    await expect(page.getByText('llama3:8b').first()).toBeVisible();

    console.log('All checks passed!');

    // Take a screenshot
    await page.screenshot({ path: 'full_app_verification.png', fullPage: true });
});
