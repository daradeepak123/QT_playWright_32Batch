import {test, expect, Locator} from '@playwright/test';
import {retTextWE,sendDataToTB,performClick} from '../src/utils/uiUtils'


test('Dropdown deal', async({page})=>{

await page.goto('https://the-internet.herokuapp.com');

let abLink:Locator=page.getByRole('link', {name:'A/B Testing'})
await performClick(abLink)

await page.pause()
let headingPostClick:Locator=page.locator("//h3")
await retTextWE(headingPostClick,'A/B Test Control')

})