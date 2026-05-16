import {test} from "@playwright/test"
import loginpage from "./pom/login.page"
test("pom",async ({page})=>{
    let l=new loginpage(page);
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await l.username.fill("student")
    await l.password.fill("Password123")
    await l.submit.click()
    await page.waitForTimeout(2000)
})