# Sign up Automation – Authorized Partner

## Project Overview
This project automates the sign up flow up to the OTP page of:<br>
https://authorized-partner.vercel.app/

## Tech Stack
- Language: JavaScript
- Automation Framework: Playwright
- Node.js v22.19.0
- Chromium browser 

## Prerequisites
- Node.js installed
- npm installed
- Git installed

## Setup
1. Clone repository:
    <br>git clone https://github.com/Kalpit-Pandey/QA_test.git

2. Install dependencies:
    <br> npm install

3. Install Playwright browsers:
    <br>npx playwright install

## Run Test
### Headless Mode
    npm test
### Headed Mode 
    npm run test:headed

## Test Data
-Dynamic eamil IDs and phone number generated at runtime
-No real accounts used
-No sensitive data stored

## OTP Handling
-OTP verification appears after the first page <br>
-Real OTP cannot be automated without backend/test access <br>
-Automation stops at OTP page 

## Demo video
-Captured using Playwright's built-in video recording <br>
-Stored in `test-results/` folder
