const { test, expect } = require("@playwright/test");

test("Page 1: fill account details upto OTP", async ({ page }) => {
  //open the website
  await page.goto("https://authorized-partner.vercel.app/");

  //click join us now
  await page.click('button:has-text("Join Us Now")');

  //tick terms and condition checkbox
  await page.waitForSelector('#remember',{state:'visible'})
  await page.click('#remember');

  //click continue
  await page.click('button:has-text("Continue")');

  //for email and phone
  const timestamp = Date.now();
  const testEmail = `test.user+${timestamp}@email.com`;
  const testPhone = `9800${timestamp.toString().slice(-6)}`;

  //fill account form fields
  await page.fill('input[name="firstName"]', "Test");
  await page.fill('input[name="lastName"]', "User");
  await page.fill('input[name="email"]', testEmail);
  await page.fill('input[name="phoneNumber"]', testPhone);
  await page.fill('input[name="password"]', "Password.123");
  await page.fill('input[name="confirmPassword"]', "Password.123");

  //click next
  await page.click('button:has-text("Next")');

  // OTP screen
  await expect(page.locator('input[data-input-otp="true"]')).toBeVisible();
  await expect(
    page.locator("text=We sent a 6-digit email verification code")
  ).toBeVisible();
});
