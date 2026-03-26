import{Before,After}from '@cucumber/cucumber'
import { LoginPage } from '../page/LoginPage.js'
Before(async function(){
    await this.openBrowser()
    this.loginPage=new LoginPage(this.page)

})
After(async function(){
    await this.closeBrowser()
})