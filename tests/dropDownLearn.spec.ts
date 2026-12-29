import {test, expect, Locator} from '@playwright/test';


test('Dropdown deal', async({page})=>{

await page.goto('https://the-internet.herokuapp.com/dropdown');
let abc: Locator = page.getByRole('combobox', {name:'Dropdown List'});

abc.selectOption('1');

await page.pause()

})