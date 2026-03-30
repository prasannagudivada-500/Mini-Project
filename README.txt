================================================================================
CASE STUDY: REDIFF MULTIPLE WINDOW & LINK VALIDATION SUITE
================================================================================

1. PROJECT OVERVIEW
------------------------------------------------------------
This project is a test to see if we can:
1. Count all the links on the Rediff "Create Account" page.
2. Handle opening and closing a separate "Terms and Conditions" window.

2. TECHNOLOGY STACK
------------------------------------------------------------

* Core Tool       : Playwright 
* Browser Engines : Chromium (Chrome), Firefox, Webkit (Safari)
* Language        : TypeScript
* Reporting       : Allure, Playwright HTML, and Console Line reporters.

3. PROJECT STRUCTURE
------------------------------------------------------------
MULTIPLEWINDOW/
├── .github/workflows/    # CI/CD pipeline for automated execution
├── screenshots/          # Audit trail: Custom timestamped screenshots
├── test-results/         # Automated video recordings & trace files
├── tests/                # Automation scripts
│   └── multipleWindow.spec.ts  # Primary Case Study implementation
├── playwright.config.ts  # Configuration for multi-browser support
└── README.txt            # Project documentation

4. PREREQUISITES (What you need)
------------------------------------------------------------
* Node.js installed on your computer.

5. PROJECT SETUP (How to start)
------------------------------------------------------------
1. Open your terminal in the project folder.
2. Type 'npm install' to get the necessary files.
3. Type 'npx playwright install' to download the browsers.

6. TEST EXECUTION (How to run)
------------------------------------------------------------
* Run all tests         : npx playwright test
* Watch the test happen : npx playwright test --headed
* See the HTML report   : npx playwright show-report

7. TEST SCENARIO DETAILS (What the test does)
------------------------------------------------------------
1. Opens Rediff.com.
2. Clicks "Create Account."
3. Finds every link on the page and prints the count.
4. Clicks "Terms and Conditions" (opens a new window).
5. Switches to the new window and checks the title.
6. Closes that window and returns to the main page.
7. Close the browser.

8. SCREENSHOTS (Photos taken)
------------------------------------------------------------
Photos are saved in the /screenshots/ folder:
* 01-homepage_date.png           : Main Rediff site.
* 02-create-account_date.png     : Account sign-up page.
* 03-child-window-page_date.png  : Terms & Conditions window.
* ERROR.png                      : Taken only if the test fails.

9. VIDEO RECORDING
------------------------------------------------------------
A video is recorded for every test. If something fails, you can 
watch the video in the 'test-results' folder to see what happened.

10. MULTIPLE WINDOW HANDLING
------------------------------------------------------------
The code is designed to "catch" a new window as it opens, check the 
information inside it, and then close it properly without getting 
lost.

11. ERROR HANDLING (Safety net)
------------------------------------------------------------
If the internet is slow or a button is missing, the code:
1. Catches the error so the script doesn't just crash.
2. Prints a message explaining what went wrong.
3. Takes an 'ERROR' screenshot.

12. UTILITIES (Helpers)
------------------------------------------------------------
We use a helper called 'getFormattedDate'. This adds the current 
time (Date and Hour) to every screenshot name so they are unique.

13. KEY CONCEPTS (How it works)
------------------------------------------------------------
* Multi-Browser: Works on Chrome, Firefox, and Safari.
* Smart Waiting: The code waits for the page to be ready before 
  clicking.
* Assertions: The code checks if the URL and Title are correct.

14. NOTES
------------------------------------------------------------
* Sequential: Tests run one by one to keep the logs clean.
* Timeouts: We gave the site 60 seconds to load because 
  Rediff can sometimes be slow.

15. AUTHOR
------------------------------------------------------------
Name      : Prasanna Gudivada
Role      : Programmer Analyst Trainee
Location  : Chennai

============================================================
END OF README
============================================================
