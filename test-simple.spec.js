const { test, expect } = require('@playwright/test');

test.describe('Singlish to Sinhala - Simple Test', () => {

  test('Test 1: Simple greeting', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    
    await page.waitForTimeout(2000);
    
    const inputBox = page.locator('textarea, input[type="text"]').first();
    
    await inputBox.clear();
    
    await inputBox.fill('oyaata kohomadha?');
    
    await page.waitForTimeout(3000);
    
    await page.screenshot({ path: 'test-results/test1-screenshot.png' });
    
    console.log('Test 1 completed!');
  });

});