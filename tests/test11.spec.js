import {test} from "@playwright/test"
test("dialogue",async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/")
    // await page.getByRole("button",{name:'Simple Alert'}).click()
    // await page.waitForTimeout(3000)
    // await page.getByRole("button",{name:'Confirmation Alert'}).click()
    //    await page.waitForTimeout(3000)
    // await page.getByRole("button",{name:'Prompt Alert'}).click()
    //    await page.waitForTimeout(3000)
    page.on("dialog",(dialog)=>{dialog.accept("hello")})
        await page.getByRole("button",{name:'Simple Alert'}).click()
    await page.waitForTimeout(3000)
    await page.getByRole("button",{name:'Confirmation Alert'}).click()
       await page.waitForTimeout(3000)
    await page.getByRole("button",{name:'Prompt Alert'}).click()
       await page.waitForTimeout(3000)
})