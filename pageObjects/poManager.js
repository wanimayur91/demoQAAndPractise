const {FormPage} = require('./formpage');
const { HomePage } = require('./homepage');

exports.POManager = class POManager {
    constructor(page){
        this.formPage = new FormPage(page);
        this.homePage = new HomePage(page);
    }

    getFormPage(){
        return this.formPage;
    }

    getHomePage(){
        return this.homePage;
    }
}