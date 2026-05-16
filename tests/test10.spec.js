import {test} from "@playwright/test"
test("getby",async ({page})=>{
   await page.goto("https://www.amazon.in/s?k=soes&crid=2206FUBASZOH7&sprefix=shoes%2Caps%2C427&ref=nb_sb_noss_2")
   await page.locator("#s-result-sort-select").click({force:true})
   await page.locator('//a[@class="a-dropdown-link"]').first().waitFor()
   let opt=await page.locator('//a[@class="a-dropdown-link"]').all()
   for(let optn of opt)
   {
      let text=await optn.textContent()
      if(text.includes("Best "))
      {
         await optn.click()
      }
   }
 await page.waitForTimeout(3000)
})