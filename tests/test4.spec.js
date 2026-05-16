import {test} from "@playwright/test"
test("keyboard",async ({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("#name").click()
    await page.keyboard.insertText('sudeep')
    await page.waitForTimeout(3000)
    await page.keyboard.down('Space')
    await page.keyboard.up("Space")
    await page.keyboard.down("C")
    await page.keyboard.up("C")
    await page.keyboard.down('Space')
    await page.keyboard.up("Space")
       await page.keyboard.down("J")
    await page.keyboard.up("J")
    await page.keyboard.press('Tab')
    await page.keyboard.insertText("sudeep@gmai.com")
    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C")
    await page.keyboard.press('Tab')
     await page.keyboard.press("Control+V")
     await page.waitForTimeout(5000)


    

        






})