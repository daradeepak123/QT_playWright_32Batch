import { Locator, expect } from "@playwright/test"



export async function checkVisibleEnable(ele: Locator): Promise<Boolean> {
    let flag = await ele.isVisible()
    flag &&= await ele.isEnabled()
    return flag
}


export async function performClick(ele: Locator) {
    let flag =await checkVisibleEnable(ele)
    if (flag) {
        await ele.click()
    }
    else {
        console.log("This webelement is not visible/enabled");
    }
}


export async function sendDataToTB(ele: Locator, expData: string) {
    let flag =await checkVisibleEnable(ele)
    let data
    if (flag) {
        data = await ele.fill(expData)
    }
    else {
        console.log("This webelement " + expData + " is not visible/enabled");
    }
}


export async function retTextWE(ele: Locator, expData: string) {
    let flag =await checkVisibleEnable(ele)
    let data
    if (flag) {
        data = await ele.innerText()
        expect(data).toContain(expData)
    }
    else {
        console.log("This webelement " + expData + " is not visible/enabled");
    }
}

export async function checkTheCheckBox(ele: Locator) {
    let flag =await checkVisibleEnable(ele)
    let data
    if (flag) {
        ele.check()
    }
    else {
        console.log("This webelement  is not visible/enabled");
    }
}

export async function unCheckTheCheckBox(ele: Locator) {
    let flag =await checkVisibleEnable(ele)
    if (flag) {
        ele.uncheck()
    }
    else {
        console.log("This webelement  is not visible/enabled");
    }
}




