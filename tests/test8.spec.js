import {test} from "@playwright/test"
import { log } from "node:console";
test("diaLOGUE", async ({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/")
   await page.getByRole("button",{name:"Simple Alert"}).click()
   await page.waitForTimeout(3000)
   await page.getByRole("button",{name: "Confirmation Alert"}).click()
   await page.waitForTimeout(3000)
   await page.getByRole("button",{name:"Prompt Alert"})
   await page.waitForTimeout(3000)

}
  


)
    
