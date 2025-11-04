const basicTest1_testData = require('../data/basicTest1_testData.json')

exports.FormPage = class FormPage{
    constructor(page){
        this.page = page;
        this.practiseFormButton = page.locator("//span[text()='Practice Form']")
        this.firstName = page.getByRole("textbox",{name: "First Name"});
        this.lastName = page.getByRole("textbox",{name: "Last Name"});
        this.genderRadioMale = page.locator("[for='gender-radio-1']");
        this.mobileNumber = page.getByRole("textbox",{name: "Mobile Number"});
        this.uploadPicture = page.getByRole("button",{name: "Select picture"});
    }

    async openForm(){
        await this.practiseFormButton.click();
    }

    async fillForm(){
        await this.firstName.fill(basicTest1_testData['valid user']['first name']);
        await this.lastName.fill(basicTest1_testData['valid user']['first name']);
        await this.genderRadioMale.click();
        await this.mobileNumber.fill(basicTest1_testData['valid user'].mobile);
    }

    async uploadFile(){
        await this.page.setInputFiles("#uploadPicture",basicTest1_testData['valid user'].picturePath);
    }

}