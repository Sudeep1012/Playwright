import { test, expect } from "@playwright/test";

test("demo", async ({ page }) => {
  await page.goto("https://www.flipkart.com/search?q=shoes&as=on&as-show=on&otracker=AS_Query_TrendingAutoSuggest_1_0_na_na_na&otracker1=AS_Query_TrendingAutoSuggest_1_0_na_na_na&as-pos=1&as-type=HISTORY&suggestionId=shoes&requestId=ee8b2c47-e657-4e10-acc7-4e141b60e8ac");
  await page.getByLabel('PUMA').check()
  await expect(page.getByLabel('PUMA')).toBeChecked()
  await page.waitForTimeout(2000)
  

});