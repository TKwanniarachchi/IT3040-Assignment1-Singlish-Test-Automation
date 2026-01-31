const { test, expect } = require('@playwright/test');

test.describe('Positive Functional Tests - Singlish to Sinhala Converter', () => {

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


  test('Pos_Fun_0001: Simple sentence - daily activity', async ({ page }) => {
    const input = 'mama gedhara yanavaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මම ගෙදර යනවා`);
    
    // Screenshot
    await page.screenshot({ path: 'test-results/Pos_Fun_0001.png' });
  });

  test('Pos_Fun_0002: Compound sentence - two ideas joined', async ({ page }) => {
    const input = 'mama gedhara yanavaa, haebaeyi vahina nisaa dhaenma yannee naee';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මම ගෙදර යනවා, හැබැයි වහින නිසා දැන්ම යන්නේ නැහැ`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0002.png' });
  });

  test('Pos_Fun_0003: Complex sentence with condition', async ({ page }) => {
    const input = 'oya enavaanam mama balan innavaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: ඔයා එනවානම් මම බලන් ඉන්නවා`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0003.png' });
  });

  test('Pos_Fun_0004: Simple sentence - food request', async ({ page }) => {
    const input = 'mata bath oonee';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මට බත් ඕනේ`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0004.png' });
  });

  test('Pos_Fun_0005: Compound sentence with multiple actions', async ({ page }) => {
    const input = 'api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: අපි කෑම කන්න යනවා සහ පස්සේ චිත්‍රපටයකුත් බලනවා`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0005.png' });
  });

  test('Pos_Fun_0006: Complex sentence - cause and effect', async ({ page }) => {
    const input = 'mama sunaQQgu vunee maarga thadhabadhaya nisaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මම සුනඛ්ඛගු වුනේ මාර්ග තදබදය නිසා`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0006.png' });
  });


  test('Pos_Fun_0007: Simple question - greeting', async ({ page }) => {
    const input = 'oyaata kohomadha?';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: ඔයාට කොහොමද?`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0007.png' });
  });

  test('Pos_Fun_0008: Question about timing', async ({ page }) => {
    const input = 'oyaa kavadhdha enna hithan inne?';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: ඔයා කවද්ද එන්න හිතන් ඉන්නේ?`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0008.png' });
  });

  test('Pos_Fun_0009: Verification question', async ({ page }) => {
    const input = 'meeka hariyata vaeda karanavaadha?';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මේක හරියට වැඩ කරනවාද?`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0009.png' });
  });


  test('Pos_Fun_0010: Direct command - come quickly', async ({ page }) => {
    const input = 'vahaama enna';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: වහාම එන්න`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0010.png' });
  });

  test('Pos_Fun_0011: Command - tell me', async ({ page }) => {
    const input = 'mata kiyanna';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මට කියන්න`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0011.png' });
  });

  test('Pos_Fun_0012: Command - give that', async ({ page }) => {
    const input = 'eeka dhenna';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: ඒක දෙන්න`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0012.png' });
  });


  test('Pos_Fun_0013: Positive form', async ({ page }) => {
    const input = 'mama ehema karanavaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මම එහෙම කරනවා`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0013.png' });
  });

  test('Pos_Fun_0014: Negative form', async ({ page }) => {
    const input = 'mama ehema karannee naehae';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මම එහෙම කරන්නේ නැහැ`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0014.png' });
  });


  test('Pos_Fun_0015: Past tense', async ({ page }) => {
    const input = 'mama iiyee gedhara giyaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මම ඊයේ ගෙදර ගියා`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0015.png' });
  });

  test('Pos_Fun_0016: Present tense', async ({ page }) => {
    const input = 'mama dhaen vaeda karanavaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මම දැන් වැඩ කරනවා`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0016.png' });
  });

  test('Pos_Fun_0017: Future tense', async ({ page }) => {
    const input = 'mama heta enavaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: මම හෙට එනවා`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0017.png' });
  });


  test('Pos_Fun_0018: Singular pronoun - he/she', async ({ page }) => {
    const input = 'eyaa gedhara giyaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: එයා ගෙදර ගියා`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0018.png' });
  });

  test('Pos_Fun_0019: Plural pronoun - they', async ({ page }) => {
    const input = 'eyaalaa enavaa';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: එයාලා එනවා`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0019.png' });
  });


  test('Pos_Fun_0020: Polite request', async ({ page }) => {
    const input = 'karuNaakaralaa mata podi udhavvak karanna puLuvandha?';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුළුවන්ද?`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0020.png' });
  });

  test('Pos_Fun_0021: Informal phrasing', async ({ page }) => {
    const input = 'eeyi, ooka dhiyan';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: ඒයි, ඔක දියන්`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0021.png' });
  });


  test('Pos_Fun_0022: English tech terms embedded', async ({ page }) => {
    const input = 'Zoom meeting ekak thiyennee';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: Zoom meeting එකක් තියෙන්නේ`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0022.png' });
  });

  test('Pos_Fun_0023: Multiple English words with places', async ({ page }) => {
    const input = 'Lamayi school yannee vaeen ekee';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: ළමයි school යන්නේ වැඩෙන් එකේ`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0023.png' });
  });

  test('Pos_Fun_0024: Long mixed language with multiple tech terms', async ({ page }) => {
    const input = 'Documents tika attach karalaa mata email ekak evanna. Teams meeting ekee link eka WhatsApp karanna puLuvandha?';
    const output = await convertText(page, input);
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${output}`);
    console.log(`Expected: Documents ටික attach කරලා මට email එකක් එවන්න. Teams meeting එකේ link එක WhatsApp කරන්න පුළුවන්ද?`);
    
    await page.screenshot({ path: 'test-results/Pos_Fun_0024.png' });
  });

});