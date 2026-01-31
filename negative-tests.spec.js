const { test, expect } = require('@playwright/test');

test.describe('Negative Functional Tests - Singlish to Sinhala Converter', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
  });

  async function convertText(page, inputText) {
    const inputField = page.locator('textarea').first();
    await inputField.clear();
    await page.waitForTimeout(500);
    await inputField.fill(inputText);
    await page.waitForTimeout(2000);
    
    const outputField = page.locator('textarea').nth(1);
    const outputText = await outputField.inputValue();
    return outputText;
  }


  test('Neg_Fun_0001: Completely joined sentence', async ({ page }) => {
    const input = 'mamagedharayanavaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මම ගෙදර යනවා`);
    console.log(`Note: System likely fails to segment joined words`);
    
    await page.screenshot({ path: 'test-results/Neg_Fun_0001.png' });
  });

  test('Neg_Fun_0002: Multiple joined words', async ({ page }) => {
    const input = 'matapaankannaoonee';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මට පාන් කන්න ඕනේ`);
    console.log(`Note: Cannot separate compound joined words`);
    
    await page.screenshot({ path: 'test-results/Neg_Fun_0002.png' });
  });


  test('Neg_Fun_0003: Heavy slang with emphasis', async ({ page }) => {
    const input = 'ela machan! supiri!!';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: ඇල මචන්! සුපිරි!!`);
    console.log(`Note: May not handle slang "ela" or multiple exclamations correctly`);
    
    await page.screenshot({ path: 'test-results/Neg_Fun_0003.png' });
  });

  test('Neg_Fun_0004: Complex colloquial with mixed slang', async ({ page }) => {
    const input = 'adoo vaedak baaragaththaanam eeka hariyata karapanko bQQ';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: ඇඩෝ වැඩක් බාරගත්තානම් ඒක හරියට කරපන්කෝ බං`);
    console.log(`Note: May fail on complex slang patterns, "bQQ" notation`);
    
    await page.screenshot({ path: 'test-results/Neg_Fun_0004.png' });
  });


  test('Neg_Fun_0005: Very long paragraph (300+ chars)', async ({ page }) => {
    const input = 'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara, ehi samastha dhiga pramaaNaya kiloomiitar 300k pamaNa vana bava pravaahana,mahaamaarga saha naagarika sQQvarDhana amaathYaa bimal rathnaayaka saDHahan kaLeeya';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: දිට්ට සුලි කුණාටුව සමග ඇති වු ගංවතුර සහ නායයෑම් හේතුවෙන් මාර්ග සංවර්ධන අධිකාරිය සතු මාර්ග කොටස් 430ක් විනාශයට පත්ව ඇති අතර, එහි සමස්ථ දිග ප්‍රමාණය කිලෝමීටර් 300ක් පමණ වන බව ප්‍රවාහන, මහාමාර්ග සහ නාගරික සංවර්ධන අමාත්‍ය බිමල් රත්නායක සඳහන් කළේය`);
    console.log(`Note: System may truncate, produce incomplete output, or have formatting issues`);
    
    await page.screenshot({ path: 'test-results/Neg_Fun_0005.png' });
  });


  test('Neg_Fun_0006: Input with excessive spaces', async ({ page }) => {
    const input = 'mama     gedhara     yanavaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මම ගෙදර යනවා`);
    console.log(`Note: May preserve extra spaces in output`);
    
    await page.screenshot({ path: 'test-results/Neg_Fun_0006.png' });
  });

  test('Neg_Fun_0007: Multi-line input with line breaks', async ({ page }) => {
    const input = 'mama gedhara yanavaa.\noyaa enavadha maath ekka yanna?';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මම ගෙදර යනවා.\nඔයා එනවාද මාත් එක්ක යන්න?`);
    console.log(`Note: May not preserve line breaks or format incorrectly`);
    
    await page.screenshot({ path: 'test-results/Neg_Fun_0007.png' });
  });


  test('Neg_Fun_0008: Input with parentheses', async ({ page }) => {
    const input = 'mama (api) gedhara yanavaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මම (අපි) ගෙදර යනවා`);
    console.log(`Note: May not handle parentheses correctly`);
    
    await page.screenshot({ path: 'test-results/Neg_Fun_0008.png' });
  });

  test('Neg_Fun_0009: Input with quotation marks', async ({ page }) => {
    const input = 'eyaa kiwwa "mama enavaa" kiyalaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: එයා කිව්ව "මම එනවා" කියලා`);
    console.log(`Note: Quotation marks may cause conversion issues`);
    
    await page.screenshot({ path: 'test-results/Neg_Fun_0009.png' });
  });


  test('Neg_Fun_0010: Mixed abbreviations with time format', async ({ page }) => {
    const input = 'mata ASAP 7.30 AM walata email ekak evanna';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මට ASAP 7.30 AM වලට email එකක් එවන්න`);
    console.log(`Note: May not preserve abbreviations and time format correctly`);
    
    await page.screenshot({ path: 'test-results/Neg_Fun_0010.png' });
  });

});