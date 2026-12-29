import{test, expect, Locator } from '@playwright/test'
import {retTextWE,sendDataToTB,performClick} from '../src/utils/uiUtils'


test("text, textbox, button",async ({page})=> {

    await page.goto("https://the-internet.herokuapp.com/forgot_password")
    let data
    
    
    
    // forgotpassword ele
    let forgotPasswordText:Locator=page.getByRole('heading',{name:'Forgot Password'})
    retTextWE(forgotPasswordText,"Forgot Password")
    // email ele
    let emailTextWE:Locator=page.locator("//label[text()='E-mail']")
    retTextWE(emailTextWE,"E-mail")

    // send data to text box
    let emailTB:Locator=page.getByRole('textbox', { name: 'E-mail' })
    sendDataToTB(emailTB,"hello@hello.com")

    //perform click on button
    let retrBTN:Locator=page.getByRole('button',{ name: 'Retrieve password' })
    performClick(retrBTN)
    


    data=await page.locator("//div[@id='content']").innerText()
    console.log(data)

    // 50 50


     await page.pause()

})