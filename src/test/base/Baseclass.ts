import { ElementHandle, Locator, Page, expect } from "@playwright/test";
import { fixture } from "../hooks/Pagefixture";
import { setDefaultAutoSelectFamily } from "net";
import { setDefaultTimeout } from "@cucumber/cucumber";
import { ElementFinder } from "protractor";

export class common_methods {
    page: Page;
   
    constructor(page: Page) {
        this.page = page;
    }

  /*  static ec: ProtractorExpectedConditions = protractor.ExpectedConditions;
    static timeOut = 10000;
 


    static async click(element: Locator ) {
        await element.isEnabled()
        await element.click();
    }

    static async type(element: Locator, testData: string) {
        await element.isEnabled()
        await element.fill(testData);
    }



   static async clearAndType(element: ElementFinder, testData: string) {
        await this.visibilityOf(element);
        await element.clear()
        await element.sendKeys(testData);
    }

    static async assertText(element: ElementFinder, expectedText: string) {
        await this.visibilityOf(element);
        let actualText = await element.getText();
        expect(actualText.trim()).toBe(expectedText);
    }

    static async visibilityOf(element: ElementFinder) {
        await browser.wait(this.ec.visibilityOf(element), this.timeOut,
            "Element is not visible");
    }

    static async inVisibilityOf(element: ElementFinder) {
        await browser.wait(this.ec.invisibilityOf(element), this.timeOut,
            "Element is still visible");
    }
    static async assertTrue(element: ElementFinder) {
        await this.visibilityOf(element);
        expect(await element.isDisplayed()).toBe(true);
    }

    static async assertFalse(element: ElementFinder) {
        await this.visibilityOf(element);
        expect(await element.isDisplayed()).toBe(false);
    }

    static async acceptAlert() {
        await browser.wait(this.ec.alertIsPresent(), this.timeOut, "Alert is not present");
        await (await browser.switchTo().alert()).accept();
    }

    static async dismissAlert() {
        await this.waitForAlert();
        await (await browser.switchTo().alert()).dismiss();
    }

    static async waitForAlert() {
        await browser.wait(this.ec.alertIsPresent(), this.timeOut, "Alert is not present");
    }

    static async tyepInAlert(data: string) {
        await this.waitForAlert();
        await (await browser.switchTo().alert()).sendKeys(data);
    }
    static async getTextFromAlert(): Promise<string> {
        await this.waitForAlert();
        let alertText = await (await browser.switchTo().alert()).getText();
        return alertText;
    }

    public async switchToFrame(frameNumber: number) {
        await browser.switchTo().frame(frameNumber);
    }


    static async typeAndTab(element: ElementFinder, testData: string) {
        await this.visibilityOf(element);
        await element.clear();
        await element.sendKeys(testData, protractor.Key.TAB)
    }

    static async typeAndEnter(element: ElementFinder, testData: string) {
        let capabilities = await browser.getCapabilities()
        let platform = capabilities.get('platform');
        await this.visibilityOf(element);
        await element.clear();
        if (platform === "Mac OS X") {
            await element.sendKeys(testData, protractor.Key.RETURN)
        } else {
            await element.sendKeys(testData, protractor.Key.ENTER)
        }
    }

    static async mouseHoverAndClick(element: ElementFinder) {
        await browser.actions()
            .mouseMove(await element.getWebElement())
            .click()
            .perform();

    }
    static async moveToElement(element: ElementFinder) {
        await browser.actions()
            .mouseMove(await element.getWebElement())
            .perform();
    }*/
    async selectByIndex(locator: string, index: number) {
        const dropdown = await this.page.locator(locator);
        await dropdown.click();
        await this.page.waitForSelector('.mat-option');
        const options = await this.page.$$('.mat-option');
        if (index >= 0 && index < options.length) {

            const selectedOption = options[index];
            const selectedOptionText = await selectedOption.innerText();
            await selectedOption.click();
            console.log(`Selected option: ${selectedOptionText}`);

        }
    }

    async selectByText(locator: string, Text: string) {
        const dropdown = this.page.locator(locator);
        await dropdown.waitFor({ state: 'visible' });
        await dropdown.click();
        await this.page.fill(locator, Text);
        const optionSelector = `.mat-option:has-text("${Text}")`;
        await this.page.waitForSelector(optionSelector);
        const options = await this.page.$$(optionSelector);
        for (const option of options) {
            const optionText = await option.innerText();
            if (optionText.includes(Text)) {
                const selectedOptionText = await option.innerText();
                await option.click();
                console.log(`Selected option: ${selectedOptionText}`);
                return;
            }
        }

        console.error(`No option with partial text "${Text}" found in the dropdown.`);
    }

    async selectRandomOption(locator: string) {
        const dropdown = await this.page.locator(locator);
        await dropdown.click();
        await this.page.waitForSelector('.mat-option');
        const options = await this.page.$$('.mat-option');

        if (options.length > 0) {
            const randomIndex = Math.floor(Math.random() * options.length);
            const selectedOption = options[randomIndex];
            const selectedOptionText = await selectedOption.innerText();
            await selectedOption.click();
            console.log(`Selected option: ${selectedOptionText}`);

        }
    }
    async getText(locator: string): Promise<string | null> {
        await this.page.waitForSelector(locator);
        const element = await this.page.$(locator);
        const textContent = await element?.textContent();
        return textContent || null;
    }

   public static async Attachment () {
        
        // await fixture.page.waitForTimeout(2000);
        await fixture.page.locator('(//input[@name="files" or dir="ltr"])[2]').setInputFiles("src/main/attachement/Copy of Intern Task.xlsx");
        // await fixture.page.waitForTimeout(3000);
        await fixture.page.click('(//*[starts-with(@class,"mat-select-value")])[1]')
        // await fixture.page.waitForTimeout(3000);
        await fixture.page.click('(//*[@class="mat-option-text"])[2]');
        // await fixture.page.waitForTimeout(3000);
        await fixture.page.click('//button[text()="Upload Documents"]')
        
        }
    // Added by Praveenkumar Raj
    
        public static RandomLetter(){
            function generateRandomLetters(count: number): string {
                let result = '';
                for (let i = 0; i < count; i++) {
                    const randomCharCode = 'A'.charCodeAt(0) + Math.floor(Math.random() * 26);
                    const randomLetter = String.fromCharCode(randomCharCode);
                    result += randomLetter;
                }
                return result;
            }
            const numberOfLetters = 10; // Change this to the number of letters you want
            const randomLetters = generateRandomLetters(numberOfLetters);
            console.log(randomLetters); // Output: e.g., "abcde" or "xyz"
            return randomLetters;
        }


        

 // added by sindhu

        public static async ChooseOption(){ 
            const options = await fixture.page.$$('//kendo-grid-list/div/div[1]/table/tbody/tr[1]/td[2]');
            if (options.length > 0) {
                const randomIndex = Math.floor(Math.random() * options.length);
                const selectedOptionText = await options[randomIndex].innerText();
                console.log("Selected Option:" + selectedOptionText);
                await options[randomIndex].click();
                await fixture.page.waitForTimeout(1000)
            }
    }
    public static async foractionAttachment () {
        
        // await fixture.page.waitForTimeout(2000);
        await fixture.page.locator('(//input[@name="files" or dir="ltr"])[2]').setInputFiles("src/main/attachement/Copy of Intern Task.xlsx");
        // await fixture.page.waitForTimeout(3000);
        await fixture.page.click('(//*[starts-with(@class,"mat-select-value")])[1]')
        // await fixture.page.waitForTimeout(3000);
        await fixture.page.click('(//*[@class="mat-option-text"])[2]');
        // await fixture.page.waitForTimeout(3000);
        await fixture.page.click('//button[text()="Upload Documents"]')
        
            // await fixture.page.waitForTimeout(2000);
            await fixture.page.locator('(//input[@name="files" or dir="ltr"])[2]').setInputFiles("src/main/attachement/Hello.txtt");
            // await fixture.page.waitForTimeout(3000);
            await fixture.page.click('(//*[starts-with(@class,"mat-select-value")])[1]')
            // await fixture.page.waitForTimeout(3000);
            await fixture.page.click('(//*[@class="mat-option-text"])[2]');
            // await fixture.page.waitForTimeout(3000);
            await fixture.page.click('//button[text()="Upload Documents"]')
            
        
        }

        public static async foractionAttachment1 () {
        
            // await fixture.page.waitForTimeout(2000);
            await fixture.page.locator('(//*[@title="type="file"]').setInputFiles("src/main/foraction_attachement/Hello.txt");
            // await fixture.page.waitForTimeout(3000);
            await fixture.page.click('(//*[starts-with(@class,"mat-select-value")])[1]')
            // await fixture.page.waitForTimeout(3000);
            await fixture.page.click('(//*[@class="mat-option-text"])[2]');
            // await fixture.page.waitForTimeout(3000);
            await fixture.page.click('//button[text()="Upload Documents"]')
            
            }
            
        
        // public static async Excelupload2 () {
        //     await fixture.page.goto("src/main/attachement/BMM.xlsx");
        //     // await fixture.page.waitForTimeout(3000):
        // }
        
           
}
   
