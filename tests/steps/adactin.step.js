import{Given, When, Then}from '@cucumber/cucumber'
import { LoginPage } from '../page/LoginPage.js';
Given('navigate to adactin Application',async function () {
    this.loginPage=new LoginPage(this.page)
    await this.loginPage.visitUrl()

           
         });
         When('enter the username in username field',async function () {
            await this.loginPage.enterUsername()
           
         });
         When('enter the password in password field',async function () {
           await this.loginPage.enterUsername()
         });
         Then('click the login button it navigate to hotel search',async function () {
           await this.loginPage.clickButton()
         });