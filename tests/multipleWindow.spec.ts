import { test, expect } from '@playwright/test';

test.describe('Rediff Account Creation', () => {

    test.beforeAll(async () => {
        console.log(`--- Test Run Started: ${runDate} ---`);
    });

    test.beforeEach(async ({ page }) => {
        try {
            // Wait until 'domcontentloaded' ensures the basic HTML is there before taking a screenshot
            await page.goto('https://www.rediff.com', {
                waitUntil: 'domcontentloaded',
                timeout: 60 * 1000
            });

            await page.screenshot({ path: `screenshots/01-homepage_${runDate}.png` });
        } catch (error) {
            console.error('Error during navigation:', error);
        }
    });

    test.afterAll(async () => {
        console.log('--- Test Run Completed ---');
    });

    test('Rediff Create Account - Link Count and Window Handling', async ({ page, context }) => {
        try {
            // 1. Click "Create Account"
            await page.click('text=Create Account');

            // 2. Proper Wait: toHaveURL auto-retries until it matches
            await expect(page).toHaveURL(/register/, { timeout: 15000 });
            const heading = page.getByText(/Create a Rediffmail account/i);
            await expect(heading).toBeVisible();

            // 3. Find links
            const linkLocator = page.locator('a');

            const count = await linkLocator.count();
            console.log(`\nTotal links found: ${count}\n`);

            for (let i = 0; i < count; i++) {
                const element = linkLocator.nth(i);
                const text = await element.innerText();
                const href = await element.getAttribute('href');

                const cleanedText = text.trim() || "[No Text / Icon Link]";
                const cleanedHref = href || "[No URL]";

                console.log(`Link ${i + 1}: ${cleanedText}  -  ${cleanedHref}`);
            }

            // 4. Window Handling with catch for timeout
            // Handles multiple "asynchronous" tasks at the same time.
            const [childPage] = await Promise.all([
                context.waitForEvent('page', { timeout: 15000 }), // Added 15s timeout
                page.locator('a:has-text("terms and conditions")').click()
            ]);

            // Ensure the child window is fully loaded before interacting
            await childPage.waitForLoadState('networkidle');

            const childTitle = await childPage.title();
            console.log(`\nChild window title: ${childTitle}`);

            // Proper Wait: assertion for title
            await expect(childPage).toHaveTitle(/Terms and Conditions/i);

            await childPage.screenshot({ path: `screenshots/03-child-window-page_${runDate}.png`, fullPage: true });

            // 5. Close child window
            await childPage.close();

            // 6. Final Parent Validation
            await expect(page).toHaveTitle(/Rediffmail/i);
            await page.screenshot({ path: `screenshots/02-create-account-page_${runDate}.png`, fullPage: true });

        } catch (error) {
            console.error('Test failed during execution:', error);
            // Optionally: Take an error screenshot
            await page.screenshot({ path: `screenshots/Error_${runDate}.png` });
            throw error; // Rethrow so the test report shows as 'Failed'
        }
    });
});

// Function to get a formatted date string (YYYY-MM-DD_HH-MM-SS)
const getFormattedDate = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day}_${hours}-${minutes}-${seconds}`;
};

const runDate = getFormattedDate();