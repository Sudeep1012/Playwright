import {test} from "@playwright/test"
test("locater",async ({page})=>{
 await page.goto("https://demoapps.qspiders.com/ui/mouseHover?sublist=0")
 await page.pause();
 await page.locator("//img[@class='w-5 h-5 mt-5 ml-3 cursor-pointer ']").hover()
await page.waitForTimeout(5000)
 await page.mouse.move(100,200)
await page.waitForTimeout(3000)

 

})
