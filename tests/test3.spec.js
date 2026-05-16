import {test} from "@playwright/test"
test("scroll", async ({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
    let src=page.locator("//div[text() ='Mobile Charger']")
    let trgt=page.locator("//div[@class='drop-column  min-h-[200px] bg-slate-100']")
    await src.dragTo(trgt)
    await page.waitForTimeout(3000)
  

    
    
    

}
)