class loginpage{
    constructor(page)
    {
        this.username=page.locator("input#username")
        this.password=page.locator("input#password")
        this.submit=page.getByRole("button",{name:"Submit"})
    }
}
export default loginpage