import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './verification',
    timeout: 30000,
    use: {
        baseURL: 'http://localhost:5173',
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        viewport: { width: 1280, height: 720 },
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
    webServer: {
        command: 'echo "Server already running"',
        url: 'http://localhost:5173',
        reuseExistingServer: true,
    },
});
