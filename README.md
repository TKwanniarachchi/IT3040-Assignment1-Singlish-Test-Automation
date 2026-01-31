# Singlish to Sinhala Converter - Test Automation

## 📋 Project Information
- **Course:** IT3040 - ITPM
- **Assignment:** Assignment 1
- **Application Under Test:** https://www.swifttranslator.com/
- **Testing Framework:** Playwright
- **Language:** JavaScript (Node.js)

---

## 🎯 Assignment Objective
This project automates testing of the Singlish to Sinhala converter to:
- Verify accurate conversion of Singlish input to Sinhala output
- Test UI stability and usability under different conditions
- Identify system weaknesses and failure scenarios

---

## 📊 Test Coverage

### Total Test Cases: 35
- **Positive Functional Tests:** 24
- **Negative Functional Tests:** 10
- **UI Tests:** 1

### Test Categories:
✅ Sentence structures (simple, compound, complex)  
✅ Interrogative and imperative forms  
✅ Positive and negative sentence forms  
✅ Tense variations (past, present, future)  
✅ Pronoun variations (singular, plural)  
✅ Polite vs informal phrasing  
✅ Mixed Singlish + English content  
✅ Input length variations (short, medium, long)  
✅ Punctuation and formatting  
✅ Slang and colloquial language  
✅ Edge cases and error handling  
✅ Real-time UI behavior  

---

## 🛠️ Prerequisites

Before running the tests, ensure you have the following installed:

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

3. **Git** (for version control)
   - Download from: https://git-scm.com/
   - Verify installation: `git --version`

---

## 🚀 Installation Steps

### Step 1: Clone or Download the Repository

If you have Git installed:
```bash
git clone <repository-url>
cd <project-folder>
```

Or download the ZIP file and extract it.

### Step 2: Install Dependencies

Open terminal/command prompt in the project folder and run:

```bash
npm install
```

This will install Playwright and all required dependencies.

### Step 3: Install Playwright Browsers

```bash
npx playwright install
```

This downloads Chromium, Firefox, and WebKit browsers needed for testing.

---

## ▶️ Running Tests

### Run All Tests
```bash
npm test
```
or
```bash
npx playwright test
```

### Run Specific Test Suites

**Positive Tests Only:**
```bash
npm run test:positive
```

**Negative Tests Only:**
```bash
npm run test:negative
```

**UI Tests Only:**
```bash
npm run test:ui
```

**Run Tests with HTML Report:**
```bash
npm run test:all
```

---

## 📊 Viewing Test Results

### Console Output
Test results are displayed in the terminal/console during execution, showing:
- Input text
- Actual output
- Expected output
- Test status (Pass/Fail)

### HTML Report
After running tests, view the detailed HTML report:
```bash
npm run report
```
This opens the report in your default browser.

### Screenshots
All test screenshots are saved in: `test-results/*.png`

### Test Results Files
- HTML Report: `test-results/html-report/`
- JSON Results: `test-results/test-results.json`

---

## 📁 Project Structure

```
project-folder/
├── tests/
│   ├── positive-tests.spec.js    # 24 positive test cases
│   ├── negative-tests.spec.js    # 10 negative test cases
│   └── ui-tests.spec.js          # 1 UI test case
├── test-results/
│   ├── html-report/              # HTML test reports
│   ├── *.png                     # Test screenshots
│   └── test-results.json         # JSON results
├── playwright.config.js          # Playwright configuration
├── package.json                  # Project dependencies
└── README.md                     # This file
```

---

## 🧪 Test Case Details

### Positive Functional Tests (24 cases)

**Sentence Structures (6 tests):**
- Pos_Fun_0001: Simple sentence - daily activity
- Pos_Fun_0002: Compound sentence - two ideas joined
- Pos_Fun_0003: Complex sentence with condition
- Pos_Fun_0004: Simple sentence - food request
- Pos_Fun_0005: Compound sentence with multiple actions
- Pos_Fun_0006: Complex sentence - cause and effect

**Interrogative Forms (3 tests):**
- Pos_Fun_0007: Simple question - greeting
- Pos_Fun_0008: Question about timing
- Pos_Fun_0009: Verification question

**Imperative Forms (3 tests):**
- Pos_Fun_0010: Direct command - come quickly
- Pos_Fun_0011: Command - tell me
- Pos_Fun_0012: Command - give that

**Positive vs Negative Forms (2 tests):**
- Pos_Fun_0013: Positive form
- Pos_Fun_0014: Negative form

**Tense Variations (3 tests):**
- Pos_Fun_0015: Past tense
- Pos_Fun_0016: Present tense
- Pos_Fun_0017: Future tense

**Pronoun Variations (2 tests):**
- Pos_Fun_0018: Singular pronoun - he/she
- Pos_Fun_0019: Plural pronoun - they

**Polite vs Informal (2 tests):**
- Pos_Fun_0020: Polite request
- Pos_Fun_0021: Informal phrasing

**Mixed Singlish + English (3 tests):**
- Pos_Fun_0022: English tech terms embedded
- Pos_Fun_0023: Multiple English words with places
- Pos_Fun_0024: Long mixed language with multiple tech terms

### Negative Functional Tests (10 cases)

**Joined Words (2 tests):**
- Neg_Fun_0001: Completely joined sentence
- Neg_Fun_0002: Multiple joined words

**Complex Slang (2 tests):**
- Neg_Fun_0003: Heavy slang with emphasis
- Neg_Fun_0004: Complex colloquial with mixed slang

**Long Input (1 test):**
- Neg_Fun_0005: Very long paragraph (300+ chars)

**Formatting Issues (2 tests):**
- Neg_Fun_0006: Input with excessive spaces
- Neg_Fun_0007: Multi-line input with line breaks

**Punctuation (2 tests):**
- Neg_Fun_0008: Input with parentheses
- Neg_Fun_0009: Input with quotation marks

**Abbreviations (1 test):**
- Neg_Fun_0010: Mixed abbreviations with time format

### UI Tests (1 case)

- Pos_UI_0001: Real-time output updates while typing

---

## 🔧 Configuration

The `playwright.config.js` file contains:
- Test timeout: 60 seconds
- Headless mode: Disabled (browser visible during testing)
- Screenshots: Captured on failure
- Video: Recorded on failure
- Browser: Chromium (Chrome)

To run tests in headless mode (faster, no GUI):
Change `headless: false` to `headless: true` in `playwright.config.js`

---

## 📝 Notes

1. **Internet Connection Required:** Tests access https://www.swifttranslator.com/
2. **Test Duration:** Complete test suite takes approximately 5-10 minutes
3. **Browser Windows:** Tests run with visible browser windows by default
4. **Automatic Waiting:** Tests include appropriate waits for page loads and conversions

---

## 🐛 Troubleshooting

### Tests Fail to Start
- Ensure Node.js and npm are installed correctly
- Run `npm install` to install dependencies
- Run `npx playwright install` to install browsers

### Browser Doesn't Open
- Check if `headless: false` in `playwright.config.js`
- Try updating Playwright: `npm install -D @playwright/test@latest`

### Tests Time Out
- Check your internet connection
- Increase timeout in `playwright.config.js`

### Cannot Find Input/Output Fields
- The website structure may have changed
- Update selectors in test files if needed

---

## 👨‍💻 Author
[Lakshan WAKTK]  
[it23698918]  
BSc (Hons) in Information Technology - Year 3

---

## 📅 Last Updated
January 2026