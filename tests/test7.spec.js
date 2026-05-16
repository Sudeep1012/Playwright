import {test} from "@playwright/test"
test("window handles",async ({browser})=>{
   let c= await browser.newContext();
   let p=await c.newPage()
   await p.goto("https://www.flipkart.com/search?q=shoes&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off")
   await p.click("//a[text()='Trendy & Stylish Running Shoes For Men']")
   await p.waitForTimeout(3000)
})