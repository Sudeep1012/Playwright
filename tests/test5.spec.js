import {test} from"@playwright/test"
test("scroll keyboard",async ({page})=>{
    await page.goto("https://www.amazon.in/")
   for(let i=1;i<=10;i++)
    {
     await page.keyboard.press('ArrowDown')
   }
    await page.waitForTimeout(5000)
      for(let i=1;i<=10;i++)
   {
     await page.keyboard.press('ArrowUp')
   }
    await page.waitForTimeout(5000)
})