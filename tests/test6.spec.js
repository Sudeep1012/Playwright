import {test} from "@playwright/test" 
test("radio",async({page})=>{
   await page.goto("https://www.amazon.in/s?k=shoes&crid=21F9T500YTSDP&sprefix=shoes%2Caps%2C663&ref=nb_sb_noss_2")
   await page.locator("#a-autoid-0").click()
   await page.waitForTimeout(2000)
   await page.locator("//a[@class='a-dropdown-link']").first().waitFor()
   let a=await page.locator("//a[@class='a-dropdown-link']").all()
   for(let o of a)
   {
     let text=await o.textContent()
     if(text.includes('Bestm')){
        await o.click()
     }
   }
  await page.waitForTimeout(5000)
}) 