import { test, expect } from '@playwright/test';

test('Chat Advanced Features Verification', async ({ page }) => {
    // 1. Login
    await page.goto('http://localhost:5173');
    await page.getByRole('button', { name: /Sign in with Google/i }).click();
    await page.waitForURL('**/');

    // 2. Send a message
    await page.getByPlaceholder(/Ask anything/i).fill('Hello, show me some code');
    await page.keyboard.press('Enter');

    // 3. Wait for assistant response (mocked in store usually, let's see)
    // Actually, in the current implementation, sending a message adds it to the list.
    // The store might have a timer for the assistant response.
    
    // Check if the user message is visible
    await expect(page.getByText('Hello, show me some code')).toBeVisible();

    // 4. Check for character counter
    const counter = page.locator('span:has-text(" / 4000")');
    await expect(counter).toBeVisible();

    // 5. Check for Model Selector
    await expect(page.getByText('llama3:8b').first()).toBeVisible();

    console.log('Chat features verified!');
});
