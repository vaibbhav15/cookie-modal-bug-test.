Cookie Settings Modal Bug Test
This repository demonstrates a reproducible frontend bug where the Cookie Settings modal fails to open due to a missing JavaScript object:
UC_UI (Uncaught ReferenceError: UC_UI is not defined)

It includes a WebdriverIO + TypeScript automated test that:
Navigates to the website
Clicks the "Cookie Settings" button
Checks whether the modal opens
Captures console errors if the modal fails to appear

Files
test/cookieDialog.spec.ts – automated test for the cookie modal
wdio.conf.js – WebdriverIO configuration
package.json – dependencies
tsconfig.json – TypeScript config

Manual Test Case
ID: TC_001
Title: Verify Cookie Settings Modal Opens
Preconditions: User is on the homepage

Steps:
Click the "Cookie Settings" button
Observe if modal appears
Check browser console for errors

Expected Result: Modal opens
Actual Result: Modal does not open; console shows UC_UI is not defined

Setup & Run
git clone https://github.com/vaibbhav15/cookie-modal-bug-test.git
cd cookie-modal-bug-test
npm install
npx wdio run wdio.conf.js


The automated test should fail since the modal does not appear, demonstrating the bug.
