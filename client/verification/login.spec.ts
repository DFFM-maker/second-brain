import { test, expect } from '@playwright/test';

test('Login Page Verification', async ({ page }) => {
    // 1. Navigate to the app (should redirect to login)
    console.log('Navigating to app...');
    await page.goto('http://localhost:5173');

    // 2. Wait for redirect
    await page.waitForURL('**/login');
    console.log('Redirected to login page');

    // 3. Verify Login Page content
    await expect(page.getByText('System Access')).toBeVisible();
    await expect(page.getByText('Crafting Intelligence.')).toBeVisible();
    await expect(page.getByText('DEFRA SECOND BRAIN AI').first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Sign in with Google/i })).toBeVisible();

    // 4. Take a screenshot of the login page
    await page.screenshot({ path: 'login_page_final.png', fullPage: true });
    console.log('Login page screenshot saved to login_page_final.png');

    // 5. Perform login
    await page.getByRole('button', { name: /Sign in with Google/i }).click();

    // 6. Verify redirect to home
    await page.waitForURL('**/');
    console.log('Logged in and redirected to home');

    // 7. Verify main app content
    await expect(page.getByText('Second Brain').first()).toBeVisible();

    // 8. Take a screenshot of the home page after login
    await page.screenshot({ path: 'home_page_after_login_final.png', fullPage: true });
    console.log('Home page screenshot saved to home_page_after_login_final.png');
});
