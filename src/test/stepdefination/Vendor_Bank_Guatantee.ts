import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { fixture } from "../hooks/Pagefixture";
import { common_methods } from "../base/Baseclass";
import * as testdata from "../../main/testdata/testdata.json";
import * as sql from "../../main/database/database";
import { databasequrey } from "../../main/database/databasequrey";
import Vendor_Bank_Guarantee_Objects from "../Locater/Vendor_Bank_Guarantee_Objects";

setDefaultTimeout(150000);
const Base = new common_methods(fixture.page)

Given('User can able to Login Function on Vendor BG Scrutiny III Line', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Otheruser);
    const query_document = databasequrey.Query.Vendor_Bank_Guarantee_Vendor_creation ;
    const data_connection = await sql.executeQuery('AWM', query_document);
    await fixture.page.waitForTimeout(5000)
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Scrutiny III Line : ' + Login_User_Name)         
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.User_Name)
    const user_time = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)

  });

  When('User can able to click on ForAction icon for Vendor Bank Guarantee', async function () {  
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(3000)
    console.log('Action : ' + await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.For_Action));  
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.For_Action)
  });


  When('User can able to click on creation icon', async function () {
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Create)
  });


  When('User can able to declared on vendor code', async function () {

    await fixture.page.waitForTimeout(4000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Vendor)
    const query_document = databasequrey.Query.Vendor_Bank_Guarantee_Vendor_creation
    const data_connection = await sql.executeQuery('FAS', query_document);
    const MBA_BA_Code = await data_connection.recordset[0].MBA_BA_Code;    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Vendor)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Vendor, MBA_BA_Code)
    console.log(MBA_BA_Code);    
    await fixture.page.waitForTimeout(2000)
    await fixture.page.keyboard.down('Control');
    await fixture.page.keyboard.press('A');
    await fixture.page.keyboard.up('Control');
    await fixture.page.waitForTimeout(2000)
    await fixture.page.keyboard.down('Control');
    await fixture.page.keyboard.press('X');
    await fixture.page.keyboard.up('Control');
    // await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Vendor, MBA_BA_Code)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.keyboard.down('Control');
    await fixture.page.keyboard.press('V');
    await fixture.page.keyboard.up('Control');
    await fixture.page.waitForTimeout(2000)
    // await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Vendor, MBA_BA_Code)
    console.log(MBA_BA_Code);  
    console.log('Vendor Code : ' +  await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Drop_down));    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Drop_down)

  });


  When('User can able to declared on Treasury Center', async function () {

      let bankNameCreated = 'Manual'
            await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Account_Center)
            await fixture.page.waitForTimeout(2000)
            await fixture.page.keyboard.down('Control');
            await fixture.page.keyboard.press('A');
            await fixture.page.keyboard.up('Control');
            await fixture.page.keyboard.press('Delete');
            if (bankNameCreated === "Manual") {
              await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Account_Center, testdata.Accounting_center)
              await fixture.page.waitForTimeout(5000)
              const dropdownResults = await fixture.page.$$(Vendor_Bank_Guarantee_Objects.Function.Drop_down);
              for (const element of dropdownResults) {
                  const textContent = await element.textContent();
                  console.log(textContent)
                  if (textContent?.trim().includes(testdata.Accounting_center.trim())) {
                    await element.hover();
                    await element.click();
                    console.log(`Manual Declared Accounting Center Selected: ` + textContent);
                    break;
                }
              }
          } else if (bankNameCreated === "Random") {
              const dropdownResults = await fixture.page.$$(Vendor_Bank_Guarantee_Objects.Function.Drop_down); 
              const randomIndex = Math.floor(Math.random() * dropdownResults.length);
              console.error(`Listed on Accounting Center Count : ${randomIndex}`);
          
              const selectRandomCurrencyElement = dropdownResults[randomIndex];
              const selectRandomCurrency = await selectRandomCurrencyElement.textContent();          
              for (const element of dropdownResults) {
                  const textContent = await element.textContent();
                  if (textContent === selectRandomCurrency) {
                      await element.click();
                      console.log(`Randomly Selected Accounting Center : ${selectRandomCurrency}`);
                      break;
                  }
              }
            }
  });

  When('User can able to click on Use same for zonal branch check box to enable', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Same_to_Zonal_Branch)
  });

  When('User can able to declare on IFSC Code or Bank Name for Issuing Branch', async function () {

        let bankNameCreated = 'Random'
        await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.IFSC_Code)
        if (bankNameCreated === "Manual") {
          const dropdownResults = await fixture.page.$$(Vendor_Bank_Guarantee_Objects.Function.Drop_down);
          for (const element of dropdownResults) {
              const textContent = await element.textContent();
              console.log(textContent)
              if (textContent === testdata.Accounting_center) {
                  await element.hover()
                  await element.click()
                  console.log(`Manual Declared Accounting Center to Selected : `+ textContent);
                  break;
              }
          }
      } else if (bankNameCreated === "Random") {
        await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.IFSC_Code, '00000')
        await fixture.page.waitForTimeout(3000)
            await fixture.page.keyboard.down('Control');
            await fixture.page.keyboard.press('A');
            await fixture.page.keyboard.up('Control');
            await fixture.page.keyboard.press('Delete');
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.IFSC_Code, '00000')
            await fixture.page.waitForTimeout(5000)
          const dropdownResults = await fixture.page.$$(Vendor_Bank_Guarantee_Objects.Function.Drop_down); 
          const randomIndex = Math.floor(Math.random() * dropdownResults.length);
          console.error(`Listed on Accounting Center Count : ${randomIndex}`);
      
          const selectRandomCurrencyElement = dropdownResults[randomIndex];
          const selectRandomCurrency = await selectRandomCurrencyElement.textContent();   
          for (const element of dropdownResults) {
              const textContent = await element.textContent();
              if (textContent === selectRandomCurrency) {
                  await element.click();
                  console.log(`Randomly Selected Accounting Center : ${selectRandomCurrency}`);
                  break;
              }
          }
        }
  });

  When('User can able to declared on Contact Person for Issuing Branch', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Contact_person)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Contact_person, testdata.Remarks)
  });


  When('User can able to declared on Contact Number for Issuing Branch', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Contact_Number)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Contact_Number, testdata.Account_No)
  });


  When('User can able to declare on Banker Email ID for Issuing Branch', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Banker_Email)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Banker_Email, testdata.Email)
  });


  When('user can able to verify on IFSC Code or Bank Name for Zonal Branch', async function () {
    console.log ('Zonal IFSC Code : ' + await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Zonal_IFSC_Code))
    console.log ('Zonal Adderss Details : ' + await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Zonal_Bank_Address))
  });


  When('User can able to verify on Contact Person for Zonal Branch', async function () {
    console.log ('Zonal Contact Person name : ' + await fixture.page.getAttribute(Vendor_Bank_Guarantee_Objects.Function.Zonal_Contact_Person, 'ng-reflect-model'))
  });


  When('User can able to verify on Contact Number for Zonal Branch', async function () {
    console.log ('Zonal Contact Number : ' + await fixture.page.getAttribute(Vendor_Bank_Guarantee_Objects.Function.Zonal_Contact_Number, 'ng-reflect-model'))
  });

  When('User can able to verify on Banker Email ID for Zonal Branch', async function () {
    console.log ('Zonal Banker Email ID : ' + await fixture.page.getAttribute(Vendor_Bank_Guarantee_Objects.Function.Zonal_Bank_Mail_ID, 'ng-reflect-model'))
  });


  When('user can able to declared on BG Number', async function () {

    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.BG_Number)
    const query_document = databasequrey.Query.Data_Time ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const DatePartString = data_connection.recordset[0].DatePartString;
            console.log('BG Number : ' + DatePartString);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.BG_Number, DatePartString)
        } else {
            console.log('No data found in the result set');
        }
    
  });


  When('User can able to declared on BG Date', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.BG_Date_Calendar)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Today)
  });


  When('User can able to select on BG Type', async function () {

    let bankNameCreated = 'Random'
        await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.BG_Type)
        if (bankNameCreated === "Manual") {
          const dropdownResults = await fixture.page.$$(Vendor_Bank_Guarantee_Objects.Function.Drop_down);
          for (const element of dropdownResults) {
              const textContent = await element.textContent();
              console.log(textContent)
              if (textContent === testdata.BG_Type) {
                  await element.hover()
                  await element.click()
                  console.log(`Vendor Bank Guarantee Type : `+ textContent);
                  break;
              }
          }
      } else if (bankNameCreated === "Random") {
          const dropdownResults = await fixture.page.$$(Vendor_Bank_Guarantee_Objects.Function.Drop_down); 
          const randomIndex = Math.floor(Math.random() * dropdownResults.length);
          console.error(`Listed on Vendor Bank Guarantee Type Count : ${randomIndex}`);
      
          const selectRandomCurrencyElement = dropdownResults[randomIndex];
          const selectRandomCurrency = await selectRandomCurrencyElement.textContent(); 
          for (const element of dropdownResults) {
              const textContent = await element.textContent();
              if (textContent === selectRandomCurrency) {
                  await element.click();
                  console.log(`Vendor Bank Guarantee Type to Selected : ${selectRandomCurrency}`);
                  break;
              }
          }
        }
  });


  When('User can able to select on Currency', async function () {
    let bankNameCreated = 'Random'
        await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Currency)
        if (bankNameCreated === "Manual") {
          const dropdownResults = await fixture.page.$$(Vendor_Bank_Guarantee_Objects.Function.Drop_down);
          for (const element of dropdownResults) {
              const textContent = await element.textContent();
              console.log(textContent)
              if (textContent === testdata.Currency) {
                  await element.hover()
                  await element.click()
                  console.log(`Vendor Bank Guarantee Currency : `+ textContent);
                  break;
              }
          }
      } else if (bankNameCreated === "Random") {
          const dropdownResults = await fixture.page.$$(Vendor_Bank_Guarantee_Objects.Function.Drop_down); 
          const randomIndex = Math.floor(Math.random() * dropdownResults.length);
          console.error(`Listed on Vendor Bank Guarantee Currency Count : ${randomIndex}`);
      
          const selectRandomCurrencyElement = dropdownResults[randomIndex];
          const selectRandomCurrency = await selectRandomCurrencyElement.textContent();      
          for (const element of dropdownResults) {
              const textContent = await element.textContent();
              if (textContent === selectRandomCurrency) {
                  await element.click();
                  console.log(`Vendor Bank Guarantee Currency to Selected : ${selectRandomCurrency}`);
                  break;
              }
          }
        }
  });


  When('User can able to declared on BG Amount', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.BG_Value)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.BG_Value, testdata.Amount)
  });


  When('User can able to select on BG Valid From Date', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Valid_From)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Today)
  });

  When('User can able to select on BG Valid Upto Date', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Valid_Upto)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Future_Date)
  });

  When('User can able to select on BG Claim Upto Date', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Claim_Upto)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Future_Date)
  });

  When('User can able to declare on Remarks', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Remarks)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Remarks, testdata.Remarks)
  });


  When('User can able to click on BG Add icon', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Add)
       
  });

  When('User can able to click on BG Submit icon', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Submit)
  });

  When('User can able to Handel Alert Box', async function () {

    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Header));
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Details));
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Yes)
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Alert_Box_Header));
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Alert_BG_Number));
    try {
      await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Alert_Ok)
    } catch (error) {
      await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Ok)
    }

  });

  When('User can able to Handel Alert Popup for Add BG Details', async function () {

    await fixture.page.waitForTimeout(3000)
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Header));
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Details));
    try {
      await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Ok)
    } catch (error) {
      await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Close)
    }
    await fixture.page.waitForTimeout(3000)
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Header));
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Details));
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Close)
    await fixture.page.waitForTimeout(3000)
    
  });

  When('User can able to verify on Database for Vendor Bank Guarantee Details', async function () {
    
              const query = databasequrey.Query.Vendor_Bank_Guarantee_table;
              const data_connection = await sql.executeQuery('FAS', query);
              const recordset = data_connection.recordset;
      
              if (recordset.length > 0) {
                  const columns = Object.keys(recordset[0]);
                  recordset.forEach((row: { [x: string]: any; }) => {
                      columns.forEach(column => {
                          console.log(`${column}  :  ${row[column]}`);
                      });
                  });
              } else {
                  console.log('No records found.');
              }
  });

  Then('User can able to sign out on Vendor BG Scrutiny III Line', async function () {

        await fixture.page.waitForTimeout(3000)
        await fixture.page.click(Vendor_Bank_Guarantee_Objects.signout.Home)
        await fixture.page.click(Vendor_Bank_Guarantee_Objects.signout.signout_dropdown)
        await fixture.page.click(Vendor_Bank_Guarantee_Objects.signout.signout)
        console.log('Sign out')
  });

  Given('User can able to Login Function on Vendor BG Scrutiny III Line - Acknowledge', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Otheruser);
    try {
        const query_document = databasequrey.Query.VBG_Acknowledge ;
        const data_connection = await sql.executeQuery('AWM', query_document);
        await fixture.page.waitForTimeout(5000)
        Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
        console.log('Create User Login ID from Scrutiny III Line : ' + Login_User_Name)
      } catch (error) {
        console.log(error)
      }          
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.User_Name)
    const user_time = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)

  });

  When('User can able to click on Acknowledge tab', async function () {

    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(6000)
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Acknowledge));    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Acknowledge)
  });

  When('User can able to click on Advance Search icon - VBG', async function () {
    await fixture.page.waitForTimeout(4000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Advance_Search)
  });

  When('User can able to declare BG Refernace Number in Advance Search', async function () {
    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No)
    const query_document = databasequrey.Query.VBG_Acknowledge ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const TVBGR_VBGR_Number = data_connection.recordset[0].TVBGR_VBGR_Number;
            console.log('Vendor Bank Guarantee Number : ' + TVBGR_VBGR_Number);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No, TVBGR_VBGR_Number)
        } else {
            console.log('No data found in the result set');
        }

  });

  When('User can able to click on Seach icon from VBG', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.search)
  });

  When('User can able to click on check box to BG Number Against', async function () {
    
    await fixture.page.waitForLoadState()
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Check_Box)

  });

  When('User can able to Attached to document for BG Copy', async function () {

    await fixture.page.waitForTimeout(2000)
    await fixture.page.hover(Vendor_Bank_Guarantee_Objects.Function.Roll)
    await fixture.page.waitForTimeout(2000)
    const Attachment =  fixture.page.locator('//*[@class="fa fa-paperclip"]')
    await Attachment.hover()
    await Attachment.click()
    await fixture.page.waitForTimeout(2000);
    await fixture.page.locator('(//input[@name="files" or dir="ltr"])[2]').setInputFiles("src/main/attachement/EIP_Logo.png");
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click('(//*[starts-with(@class,"mat-select-value")])[1]')
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click('//*[text()=" BG Copy "]');
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click('//button[text()="Upload Documents"]');
    await fixture.page.waitForTimeout(3000);
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Header))
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Details))
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Okiee_Button)

  });

  When('User can able to Acknowledge to VBG', async function () {    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Approved)
  });

  When('User can able to Handel Alert Popup from Acknowledge', async function () {
   
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(3000)
    const Yes = fixture.page.locator(Vendor_Bank_Guarantee_Objects.Function.Yes)
    const Ok = fixture.page.locator(Vendor_Bank_Guarantee_Objects.Function.Okiee_Button)
    if (await Yes.isVisible()) {
      console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Header))
      console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Details))
      Yes.click()

    } else {
      console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Header))
      console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Details))
      await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Okiee_Button)
    }
    await fixture.page.waitForTimeout(3000)
    if (await Ok.isVisible()) {
      console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Header))
      console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Details))
      Ok.click()
    } else {
      try {
        console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Header))
        console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Details))
        await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Close)
      } catch (error) {
        console.log('');
        
      }
    }
    
  });

  Given('User can able to Login Function on Vendor BG Scrutiny III Line - Format Verification', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Otheruser);
    try {
        const query_document = databasequrey.Query.VBG_Format_Verification ;
        const data_connection = await sql.executeQuery('AWM', query_document);
        await fixture.page.waitForTimeout(5000)
        Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
        console.log('Create User Login ID from Scrutiny III Line : ' + Login_User_Name)
      } catch (error) {
        console.log(error)
      }          
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.User_Name)
    const user_time = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)

  });

  When('User can able to click on Format Verification tab', async function () {

    await fixture.page.waitForTimeout(3000)
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Format_Verification));    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Format_Verification)
  });

  When('User can able to declare BG Refernace Number Format Verification in Advance Search', async function () {
    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No)
    const query_document = databasequrey.Query.VBG_Format_Verification ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const TVBGR_VBGR_Number = data_connection.recordset[0].TVBGR_VBGR_Number;
            console.log('Vendor Bank Guarantee Number : ' + TVBGR_VBGR_Number);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No, TVBGR_VBGR_Number)
        } else {
            console.log('No data found in the result set');
        }

  });

  When('User can able to click on Verification to BG Number Against', async function () {    
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Verified)

  });

  When('User can able to Approved to VBG', async function () {    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Approved)
  });

  Given('User can able to Login Function on Vendor BG Scrutiny III Line - Format Scrutiny', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Otheruser);
    try {
        const query_document = databasequrey.Query.VBG_Scrutiny ;
        const data_connection = await sql.executeQuery('AWM', query_document);
        await fixture.page.waitForTimeout(5000)
        Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
        console.log('Create User Login ID from Scrutiny III Line : ' + Login_User_Name)
      } catch (error) {
        console.log(error)
      }          
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.User_Name)
    const user_time = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)

  });

  When('User can able to click on Format Scrutiny tab', async function () {
    await fixture.page.waitForTimeout(3000)
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Scrutiny));    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Scrutiny)
  });

  When('User can able to declare BG Refernace Number Format Scrutiny in Advance Search', async function () {
    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No)
    const query_document = databasequrey.Query.VBG_Scrutiny ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const TVBGR_VBGR_Number = data_connection.recordset[0].TVBGR_VBGR_Number;
            console.log('Vendor Bank Guarantee Number : ' + TVBGR_VBGR_Number);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No, TVBGR_VBGR_Number)
        } else {
            console.log('No data found in the result set');
        }

  });

  When('User can able to click on Bank icon from VBG Scrutiny', async function () {
    await fixture.page.hover(Vendor_Bank_Guarantee_Objects.Function.Linking_Order_Number_Roll)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Bank)
  });

  When('User can able to declare on Bank Confirmation Refernace Number', async function () {

    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.New_Referance_No)
    const query_document = databasequrey.Query.Data_Time ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const DatePartString = data_connection.recordset[0].DatePartString;
            console.log('New Referance Number : ' + DatePartString);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.New_Referance_No, DatePartString)
        } else {
            console.log('No data found in the result set');
        }
  });

  When('User can able to declare on Bank Confirmation Date', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Confrimation_Date)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Today)
  });

  When('User can able to declare on Bank Remarks from VBG', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Bank_Confirmation_Remarks)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Bank_Confirmation_Remarks, testdata.Remarks)
    
  });

  Given('User can able to Login Function on Vendor BG Scrutiny III Line - Extension letter Generation', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Otheruser);
    try {
        const query_document = databasequrey.Query.VBG_Extension_letter_Generation ;
        const data_connection = await sql.executeQuery('AWM', query_document);
        await fixture.page.waitForTimeout(5000)
        Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
        console.log('Create User Login ID from Scrutiny III Line : ' + Login_User_Name)
      } catch (error) {
        console.log(error)
      }          
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.User_Name)
    const user_time = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)

  });

  When('User can able to click on Format Extension letter Generation tab', async function () {
    await fixture.page.waitForTimeout(3000)
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Extension_letter_Generation));    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Extension_letter_Generation)
  });

  When('User can able to declare BG Refernace Number Format Extension letter Generation in Advance Search', async function () {
    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No)
    const query_document = databasequrey.Query.VBG_Extension_letter_Generation
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const TVBGR_VBGR_Number = data_connection.recordset[0].TVBGR_VBGR_Number;
            console.log('Vendor Bank Guarantee Number : ' + TVBGR_VBGR_Number);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No, TVBGR_VBGR_Number)
        } else {
            console.log('No data found in the result set');
        }

  });

  When('User can able to Close to Extension letter Generation Copy', async function () {    
    await fixture.page.waitForTimeout(3000)
    await fixture.page.waitForLoadState()
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Extension_letter_Generation_Close)
  });

  When('User can able to click on Rejection to BG Number Against', async function () {    
    await fixture.page.waitForTimeout(5000)
    await fixture.page.waitForLoadState()
    const checkBox = fixture.page.locator(Vendor_Bank_Guarantee_Objects.Function.Rejection_Check_Box);
    await checkBox.waitFor({ state: 'visible', timeout: 10000 });
    if (await checkBox.isVisible() && await checkBox.isEnabled()) {
        await checkBox.click();
    } else {
        console.error('Rejection Check Box is not visible or not enabled');
    }

  });

    When('User can able to Handel Rejection Reason Popup', async function () {    
     
    let bankNameCreated = 'Random'   
    await fixture.page.waitForTimeout(5000)
    await fixture.page.waitForLoadState()
    const rejectionReason = fixture.page.locator(Vendor_Bank_Guarantee_Objects.Function.Rejection_Reason);
    await rejectionReason.waitFor({ state: 'visible', timeout: 10000 });
    if (await rejectionReason.isVisible() && await rejectionReason.isEnabled()) {
        await rejectionReason.click();
    } else {
        console.error('Rejection Reason is not visible or not enabled');
    }
     if (bankNameCreated === "Manual") {
              await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Account_Center, testdata.Accounting_center)
              await fixture.page.waitForTimeout(5000)
              const dropdownResults = await fixture.page.$$(Vendor_Bank_Guarantee_Objects.Function.Drop_down);
              for (const element of dropdownResults) {
                  const textContent = await element.textContent();
                  console.log(textContent)
                  if (textContent?.trim().includes(testdata.Accounting_center.trim())) {
                    await element.hover();
                    await element.click();
                    console.log(`Manual Declared Accounting Center Selected: ` + textContent);
                    break;
                }
              }
          } else if (bankNameCreated === "Random") {
              const dropdownResults = await fixture.page.$$(Vendor_Bank_Guarantee_Objects.Function.Drop_down); 
              const randomIndex = Math.floor(Math.random() * dropdownResults.length);
              console.error(`Listed on Accounting Center Count : ${randomIndex}`);
          
              const selectRandomCurrencyElement = dropdownResults[randomIndex];
              const selectRandomCurrency = await selectRandomCurrencyElement.textContent();          
              for (const element of dropdownResults) {
                  const textContent = await element.textContent();
                  if (textContent === selectRandomCurrency) {
                      await element.click();
                      console.log(`Randomly Selected Accounting Center : ${selectRandomCurrency}`);
                      break;
                  }
              }
            }

      const signoutHome = fixture.page.locator(Vendor_Bank_Guarantee_Objects.Function.PrintApprovername);
      await signoutHome.waitFor({ state: 'visible', timeout: 10000 });
      if (await signoutHome.isVisible() && await signoutHome.isEnabled()) {
          await signoutHome.hover();
          await signoutHome.click();
      } else {
          console.error('Signout Home is not visible or not enabled');
      }
      await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Rejection_Remarks)
      await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Rejection_Remarks,testdata.Remarks)

  });

  When('User can able to declare Remarks for Format Verification', async function () {    
    await fixture.page.waitForLoadState()
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Format_Verification_Remarks)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Format_Verification_Remarks,testdata.Remarks)
  });

  When('User can able to Cancelled or Rejected to VBG', async function () {    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Cancel)
  });

  Given('User can able to Login Function on Vendor BG Scrutiny III Line - Amendment', async function () {
       
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Otheruser);
    try {
        const query_document = databasequrey.Query.VBG_Amendment ;
        const data_connection = await sql.executeQuery('AWM', query_document);
        await fixture.page.waitForTimeout(5000)
        Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
        console.log('Create User Login ID from Scrutiny III Line : ' + Login_User_Name)
      } catch (error) {
        console.log(error)
      }          
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.User_Name)
    const user_time = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)

  });

  When('User can able to click on Amendment tab', async function () {   
    await fixture.page.waitForTimeout(3000) 
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Amendment));    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Amendment)
  });

  When('User can able to click on Edit icon from Amendment', async function () {
    await fixture.page.hover(Vendor_Bank_Guarantee_Objects.Function.Roll)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Edit)
  });

  When('User can able to declare BG Refernace Number Amendment in Advance Search', async function () {
      
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No)
    const query_document = databasequrey.Query.VBG_Amendment
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const TVBGR_VBGR_Number = data_connection.recordset[0].TVBGR_VBGR_Number;
            console.log('Vendor Bank Guarantee Number : ' + TVBGR_VBGR_Number);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No, TVBGR_VBGR_Number)
        } else {
            console.log('No data found in the result set');
        }

  });

  When('User can able to select on Valid Upto Date - Amendment', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Amendment_Valid_Upto)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Future_Date)
  });

  When('User can able to select on Claim Upto Date - Amendment', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Amendment_Claim_Upto)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Future_Date)
  });

  When('User can able toi select on Bank Confirm Date - Amendment', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Amendment_Bank_Confirm_Date)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Future_Date)
  });

  When('User can able to declare on Refernace Number for Amendment', async function () {

    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Reference_Number)
    const query_document = databasequrey.Query.Data_Time
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const DatePartString = data_connection.recordset[0].DatePartString;
            console.log('Vendor Bank Guarantee Number : ' + DatePartString);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Reference_Number, DatePartString)
        } 
  });

  When('User can able to declare on Bank Remarks from VBG - Amendment', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Amendment_Remarks)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Amendment_Remarks, testdata.Remarks) 
  });

  Given('User can able to Login Function on Vendor BG Scrutiny III Line Order Against WOD', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Otheruser);
    const query_document = databasequrey.Query.VBG_Order_Against ;
    const data_connection = await sql.executeQuery('AWM', query_document);
    await fixture.page.waitForTimeout(5000)
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Scrutiny III Line : ' + Login_User_Name)         
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.User_Name)
    const user_time = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)
    
    });

  When('User can able to click on Order toggle button', async function () {
    
    const Order = fixture.page.locator(Vendor_Bank_Guarantee_Objects.Function.Order)
    console.log (await Order.textContent())
    await Order.click()

         });

  When('User can able to click on Advance search icon', async function () {
    await fixture.page.waitForTimeout(4000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Advance_Search)
         });

  When('User can able to select Document Number in Advance search', async function () {
    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Clear)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Document)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Advance_Search.Document, 'Work Order')
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Drop_down));    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Drop_down)

    });

  When('User can able to declared Document Number in Advance search WOD', async function () {
    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No)
    const query_document = databasequrey.Query.VBG_Order_Against ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const HWO_WO_Number = data_connection.recordset[0].HWO_WO_Number;
            console.log('Order Number : ' + HWO_WO_Number);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No, HWO_WO_Number)
        } else {
            console.log('No data found in the result set');
        }

         });

  When('User can able to click on create icon for Order Against for BG', async function () {
      
    await fixture.page.hover(Vendor_Bank_Guarantee_Objects.Function.Linking_Order_Number_Roll)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Order_against_create)
         });

  When('User can able to click on BG Add icon for Order Against', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Order_against_add)
       
  });

  Given('User can able to Login Function on Vendor BG Scrutiny III Line Order Against POD', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Otheruser);
    const query_document = databasequrey.Query.VBG_Order_Against_POD ;
    const data_connection = await sql.executeQuery('AWM', query_document);
    await fixture.page.waitForTimeout(5000)
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Scrutiny III Line : ' + Login_User_Name)         
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.User_Name)
    const user_time = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)
    
    });

    When('User can able to declared Document Number in Advance search POD', async function () {
    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No)
    const query_document = databasequrey.Query.VBG_Order_Against_POD ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const DPOPT_PO_Number = data_connection.recordset[0].DPOPT_PO_Number;
            console.log('Order Number : ' + DPOPT_PO_Number);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No, DPOPT_PO_Number)
        } else {
            console.log('No data found in the result set');
        }

   });

   When('User can able to select Document Number in Advance search to POD', async function () {
    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Clear)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Document)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Advance_Search.Document, 'Purchase Order')
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Drop_down));    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Drop_down)

    });

  Given('User can able to Login Function on Vendor BG Scrutiny III Line Order Against Linking POD', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Otheruser);
    const query_document = databasequrey.Query.VBG_Linking_For_Vendor_Another_POD_Order ;
    const data_connection = await sql.executeQuery('AWM', query_document);
    await fixture.page.waitForTimeout(5000)
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Scrutiny III Line : ' + Login_User_Name)         
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.User_Name)
    const user_time = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)
    
    });

   When('User can able to declared Document Number in Advance search POD Linking', async function () {
    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No)
    const query_document = databasequrey.Query.VBG_Linking_For_Vendor_Another_POD_Order ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const HPO_PO_Number = data_connection.recordset[0].HPO_PO_Number;
            console.log('Order Number : ' + HPO_PO_Number);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No, HPO_PO_Number)
        } else {
            console.log('No data found in the result set');
        }

   });

  When('User can able to click on Link icon for Order Against for BG', async function () {
      
    await fixture.page.hover(Vendor_Bank_Guarantee_Objects.Function.Linking_Order_Number_Roll)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Link_Icon)

    });

  When('User can able to click on declared on VBGR Number', async function () {
    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.BGR_Number)
    const query_document = databasequrey.Query.VBG_Linking_For_Vendor_Another_POD_Order ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const TVBGR_VBGR_Number = data_connection.recordset[0].TVBGR_VBGR_Number;
            console.log('VBGR Number : ' + TVBGR_VBGR_Number);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.BGR_Number, TVBGR_VBGR_Number)
        } else {
            console.log('No data found in the result set');
        }

   });

  When('User can able to Add for Link BG Number', async function () {
      
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Link_Add)

   });

  When('User can able to click on Linked Submit icon', async function () {
      
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Link_Submit)

   });

   Given('User can able to Login Function on Vendor BG Scrutiny III Line Order Against Linking WOD', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Otheruser);
    const query_document = databasequrey.Query.VBG_Linking_For_Vendor_Another_WOD_Order ;
    const data_connection = await sql.executeQuery('AWM', query_document);
    await fixture.page.waitForTimeout(5000)
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Scrutiny III Line : ' + Login_User_Name)         
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.User_Name)
    const user_time = fixture.page.locator(Vendor_Bank_Guarantee_Objects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)
    
    });

   When('User can able to declared Document Number in Advance search WOD Linking', async function () {
    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No)
    const query_document = databasequrey.Query.VBG_Linking_For_Vendor_Another_WOD_Order ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const HWO_WO_Number = data_connection.recordset[0].HWO_WO_Number;
            console.log('Order Number : ' + HWO_WO_Number);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Advance_Search.Document_No, HWO_WO_Number)
        } else {
            console.log('No data found in the result set');
        }

   });

   When('User can able to click on declared on VBGR Number Order', async function () {
    
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.BGR_Number)
    const query_document = databasequrey.Query.VBG_Linking_For_Vendor_Another_WOD_Order ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const TVBGR_VBGR_Number = data_connection.recordset[0].TVBGR_VBGR_Number;
            console.log('VBGR Number : ' + TVBGR_VBGR_Number);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.BGR_Number, TVBGR_VBGR_Number)
        } else {
            console.log('No data found in the result set');
        }

   });

     When('User can able to click on Filter icon for VBG', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Filter.Filter_icon)
  });

  When('User can able to declared BG Type in Filter', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Filter.BG_Type)
    const query_document = databasequrey.Query.VBG_Linking_For_Vendor_Another_WOD_Order ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const MBGT_Description = data_connection.recordset[0].MBGT_Description;
            console.log('BG Type Description : ' + MBGT_Description);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Filter.BG_Type, MBGT_Description)
        } else {
            console.log('No data found in the result set');
        }
  });

  When('User can able to declared BG Type in Filter POD Linking', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Filter.BG_Type)
    const query_document = databasequrey.Query.VBG_Linking_For_Vendor_Another_POD_Order ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const MBGT_Description = data_connection.recordset[0].MBGT_Description;
            console.log('BG Type Description : ' + MBGT_Description);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Filter.BG_Type, MBGT_Description)
        } else {
            console.log('No data found in the result set');
        }
  });

  When('User can able to declare Utilized Amount in Link Order', async function () {
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Utilize)
    await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Utilize, testdata.Utilized_Amount)
  });

  When('User can able to Handel on Ok Button for Link Order', async function () {
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Header));
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Details));
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Yes)
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Header));
    console.log(await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Details));
    try {
      await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Alert_Ok)
    } catch (error) {
      await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Ok)
    }
  });

  When('User can able to declared on Required BG Type for WOD Linking', async function () {

    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Req_BG_type_Clear)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Requried_BG_Type)
    const query_document = databasequrey.Query.VBG_Linking_For_Vendor_Another_WOD_Order ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const MBGT_Description = data_connection.recordset[0].MBGT_Description;
            console.log('BG Type Description : ' + MBGT_Description);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Requried_BG_Type, MBGT_Description)
            console.log('Selected BG Type Description : ' + await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Drop_down));
            await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Drop_down)
        } else {
            console.log('No data found in the result set');
        }
  });

  When('User can able to declared on Required BG Type for POD Linking', async function () {

    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Req_BG_type_Clear)
    await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Requried_BG_Type)
    const query_document = databasequrey.Query.VBG_Linking_For_Vendor_Another_POD_Order ;
    const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {           
           const MBGT_Description = data_connection.recordset[0].MBGT_Description;
            console.log('BG Type Description : ' + MBGT_Description);
            await fixture.page.fill(Vendor_Bank_Guarantee_Objects.Function.Requried_BG_Type, MBGT_Description)
            console.log('Selected BG Type Description : ' + await fixture.page.textContent(Vendor_Bank_Guarantee_Objects.Function.Drop_down));
            await fixture.page.click(Vendor_Bank_Guarantee_Objects.Function.Drop_down)
        } else {
            console.log('No data found in the result set');
        }
  });