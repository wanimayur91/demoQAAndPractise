exports.HomePage = class HomePage{
    constructor(page){
        this.page = page
        this.formsButton = page.getByRole("heading",{name:"Forms"});
    }

    async gotoHomePage(){
        await this.page.goto("https://demoqa.com/");
    }

    async navigateToFormsPage(){
        await this.formsButton.click();
    }
}