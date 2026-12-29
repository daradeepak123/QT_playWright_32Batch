
import { Locator, test } from '@playwright/test'
import { retTextWE, checkTheCheckBox, unCheckTheCheckBox } from '../src/utils/uiUtils'


test("checkboxes learning", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/checkboxes")


    let headingText: Locator = page.getByRole('heading', { name: 'Checkboxes' })
    retTextWE(headingText, "Checkboxes")

    let chkBox1: Locator = page.locator("(//input)[1]")
    let chkBox2: Locator = page.locator("(//input)[2]")
    checkTheCheckBox(chkBox1)
    checkTheCheckBox(chkBox2)
    unCheckTheCheckBox(chkBox1)
    unCheckTheCheckBox(chkBox2)

    await page.pause()
})