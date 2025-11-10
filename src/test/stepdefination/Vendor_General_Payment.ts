import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { fixture } from "../hooks/Pagefixture";
import { common_methods } from "../base/Baseclass";
import * as testdata from "../../main/testdata/testdata.json";
import * as sql from "../../main/database/database";
import { databasequrey } from "../../main/database/databasequrey";
import VGP_Objects from "../Locater/VGP_Object";
import { fix } from "mssql";

setDefaultTimeout(150000);

const Base = new common_methods(fixture.page)
let LUJFR_Job_Code: string

Given('User can able to Login Function Vendor General Payment For Supplier General Payment - VGP HQ-SSC Scrutinizer', async function () {
    
    let Login_User_Name 
    await fixture.page.goto(testdata.Environment)    
      const query_document = databasequrey.Query.VGP_Creation ;
      const data_connection = await sql.executeQuery('GLM', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)

      if (data_connection.recordset.length > 0) {           
           LUJFR_Job_Code = data_connection.recordset[0].LUJFR_Job_Code;
          console.log('Job Code : ' + LUJFR_Job_Code);
        } 

    console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
    await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
    await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(3000);
    await fixture.page.waitForTimeout(3000);
    const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
    const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
    console.log(' Logged-In User : ' + user)
    console.log(' Session Start Time : ' + Login_time)

  });

  When('User can able to click or enable for create icon from Vendor General Payment', async function () {
    await fixture.page.click(VGP_Objects.Function.Create)
  });

  When('User can able to verify on selected on payment to Supplier', async function () {
    
    await fixture.page.waitForTimeout(3000)
    console.log(await fixture.page.textContent(VGP_Objects.Function.Supplier))
    await fixture.page.click(VGP_Objects.Function.Supplier)
  });

  When('User can able to select on payment type for General Payment', async function () {
    await fixture.page.click(VGP_Objects.Function.Payment_type)
    console.log(await fixture.page.textContent(VGP_Objects.Function.selected_drop_down))
    await fixture.page.click(VGP_Objects.Function.selected_drop_down)
  });

  When('User can able to verify on accounting center', async function () {
    await fixture.page.click(VGP_Objects.Function.Accounting_center)
    console.log(await fixture.page.textContent(VGP_Objects.Function.selected_drop_down))
    await fixture.page.click(VGP_Objects.Function.selected_drop_down)
  });

  When('User can able to verify on currency', async function () {
    console.log(await fixture.page.getAttribute(VGP_Objects.Function.Currency,"title"))
  });

  When('User can able to select on Job code for general payment', async function () {
       
        await fixture.page.click(VGP_Objects.Function.Job)
       /* const query_document = databasequrey.Query.VGP_Creation ;
        const data_connection = await sql.executeQuery('GLM', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          const LUJFR_Job_Code = data_connection.recordset[0].LUJFR_Job_Code;
            console.log('Job Code : ' + LUJFR_Job_Code);

            await fixture.page.fill(VGP_Objects.Function.Job,LUJFR_Job_Code)
            await fixture.page.waitForTimeout(3000)
            await fixture.page.keyboard.down('Control'); 
            await fixture.page.keyboard.press('KeyA');
            await fixture.page.keyboard.up('Control'); 
            await fixture.page.keyboard.down('Control'); 
            await fixture.page.keyboard.press('KeyX');
            await fixture.page.keyboard.up('Control'); 
            await fixture.page.keyboard.down('Control'); 
            await fixture.page.keyboard.press('KeyV');
            await fixture.page.keyboard.up('Control'); 
            await fixture.page.waitForTimeout(3000)
            
        console.log(await fixture.page.textContent(VGP_Objects.Function.selected_drop_down))
        await fixture.page.click(VGP_Objects.Function.selected_drop_down) 

        } else {
            console.log('No data found in the result set');
        } */

           let bankNameCreated = 'Manual'
            await fixture.page.fill(VGP_Objects.Function.Job,testdata.Job_Code)
            if (bankNameCreated === "Manual") {
              const dropdownResults = await fixture.page.$$(VGP_Objects.Function.Random_selected);
              for (const element of dropdownResults) {
                  const textContent = await element.textContent();
                  console.log(textContent)
                  if (textContent === testdata.Job_Code) {
                      await element.hover()
                      await element.click()
                      console.log(`Manual Declared Job to Selected : `+ testdata.Job_Code );
                      break;
                  }
              }
          } else if (bankNameCreated === "Random") {
              const dropdownResults = await fixture.page.$$(VGP_Objects.Function.Random_selected); 
              const randomIndex = Math.floor(Math.random() * dropdownResults.length);
              console.error(`Listed on Job Code Count : ${randomIndex}`);
          
              const selectRandomCurrencyElement = dropdownResults[randomIndex];
              const selectRandomCurrency = await selectRandomCurrencyElement.textContent();
              console.error(`Job Code Description : ${selectRandomCurrency}`);
          
              for (const element of dropdownResults) {
                  const textContent = await element.textContent();
                  if (textContent === selectRandomCurrency) {
                      await element.click();
                      console.log(`Randomly Selected Job Code : ${selectRandomCurrency}`);
                      break;
                  }
              }

            }
  });

  When('User can able to declared on vendor code and selected for general payment', async function () {
    
        await fixture.page.click(VGP_Objects.Function.Vendor)
        /*const query_document = databasequrey.Query.VGP_Creation;
        const data_connection = await sql.executeQuery('GLM', query_document);
        
        if (data_connection.recordset.length > 0) {
            
            const MBA_BA_Code = data_connection.recordset[0].MBA_BA_Code;
            console.log('DB Vendor Code : ' + MBA_BA_Code);
          
            await fixture.page.fill(VGP_Objects.Function.Vendor, MBA_BA_Code )
            await fixture.page.waitForTimeout(3000)
            await fixture.page.keyboard.down('Control'); 
            await fixture.page.keyboard.press('KeyA');
            await fixture.page.keyboard.up('Control'); 
            await fixture.page.keyboard.down('Control'); 
            await fixture.page.keyboard.press('KeyX');
            await fixture.page.keyboard.up('Control'); 
            await fixture.page.keyboard.down('Control'); 
            await fixture.page.keyboard.press('KeyV');
            await fixture.page.keyboard.up('Control'); 
            await fixture.page.waitForTimeout(3000)
            console.log(await fixture.page.textContent(VGP_Objects.Function.selected_drop_down))
            await fixture.page.click(VGP_Objects.Function.selected_drop_down)

        } else {
            console.log('No data found in the result set');
        }*/

            let bankNameCreated = 'Manual'
            await fixture.page.fill(VGP_Objects.Function.Vendor,testdata.BA_Code)
            await fixture.page.waitForTimeout(3000)
                    await fixture.page.keyboard.down('Control'); 
                    await fixture.page.keyboard.press('KeyA');
                    await fixture.page.keyboard.up('Control'); 
                    await fixture.page.keyboard.down('Control'); 
                    await fixture.page.keyboard.press('KeyX');
                    await fixture.page.keyboard.up('Control'); 
                    await fixture.page.keyboard.down('Control'); 
                    await fixture.page.keyboard.press('KeyV');
                    await fixture.page.keyboard.up('Control'); 
                    await fixture.page.waitForTimeout(3000)
                    console.log(await fixture.page.textContent(VGP_Objects.Function.selected_drop_down))
                    await fixture.page.click(VGP_Objects.Function.selected_drop_down)
            if (bankNameCreated === "Manual") {
              const dropdownResults = await fixture.page.$$(VGP_Objects.Function.Random_selected);
              for (const element of dropdownResults) {
                  const textContent = await element.textContent();
                  console.log(textContent)
                  if (textContent === testdata.BA_Code) {
                      await element.hover()
                      await element.click()                    
                      console.log(`Manual Declared Job to Selected : `+ testdata.BA_Code );
                      break;
                  }
              }
          } else if (bankNameCreated === "Random") {
              const dropdownResults = await fixture.page.$$(VGP_Objects.Function.Random_selected); 
              const randomIndex = Math.floor(Math.random() * dropdownResults.length);
              console.error(`Listed on Job Code Count : ${randomIndex}`);
          
              const selectRandomCurrencyElement = dropdownResults[randomIndex];
              const selectRandomCurrency = await selectRandomCurrencyElement.textContent();
              console.error(`Job Code Description : ${selectRandomCurrency}`);
          
              for (const element of dropdownResults) {
                  const textContent = await element.textContent();
                  if (textContent === selectRandomCurrency) {
                      await element.click();
                      console.log(`Randomly Selected Job Code : ${selectRandomCurrency}`);
                      break;
                  }
              }
            }
    
  });

  When('User can able to need on Bill Number to declared other wise leave it opt', async function () {
    console.log('Option')
  });

  When('User can able to need on Invoice Number to declared other wise leave it opt', async function () {
    console.log('Option')
  });

  When('User can able to need on Invoice Date to declared other wise leave it opt', async function () {
    console.log('Option')
  });

  When('User can able to payment mode', async function () {
    await fixture.page.waitForTimeout(1000);
    await fixture.page.click(VGP_Objects.Function.Mode);
    const dropdownResultCustomer = await fixture.page.$$(VGP_Objects.Function.Random_selected);
    const randomIndex = Math.floor(Math.random() * dropdownResultCustomer.length);
    console.log('List of Payment Mode Count :', randomIndex);
    const selectRandomCurrency = await dropdownResultCustomer[randomIndex].textContent();
    console.log('List of Payment Mode Description:', selectRandomCurrency);
    for (const webElement of dropdownResultCustomer) {
        const text = await webElement.textContent();
        if (text === selectRandomCurrency) {
            await webElement.click();
            console.log('Selected Payment Mode:', selectRandomCurrency);
            break;
        }
    }
  });

  When('User can able to declared on amount', async function () {
    await fixture.page.click(VGP_Objects.Function.Amount)
    await fixture.page.fill(VGP_Objects.Function.Amount,'100000')
  });

  When('User can able to declared on purpose on atleast minimum {int} charater', async function (int) {
    await fixture.page.click(VGP_Objects.Function.Remarks)
    await fixture.page.fill(VGP_Objects.Function.Remarks,testdata.Remarks)
  });

  When('User can able to verify on Vendor details', async function () {
    const vendorDetails = await fixture.page.$$(VGP_Objects.Function.Vendore_Details);
    const vendorDetailsHeader = await fixture.page.$$(VGP_Objects.Function.Vendore_Details_Header);

    const size = vendorDetails.length;
    for (let i = 1; i < size; i++) {
        const webElement = vendorDetailsHeader[i];
        const webElement2 = vendorDetails[i];
        const text1 = await webElement.textContent();
        const text2 = await webElement2.textContent();

        console.log(`${text1}      :     ${text2}`);
    }
  });

  When('User can able to verify on Vendor History', async function () {
    await fixture.page.click(VGP_Objects.Function.Vendore_History)
  });

  When('User can able to close on Vendor History', async function () {
    await fixture.page.click(VGP_Objects.Function.Vendore_History_close)
  });

  When('User can able to click on submit on for General Payment VGP', async function () {
    await fixture.page.click(VGP_Objects.Function.submit)
  });

  When('User can able to verify on alert box message', async function () {
    let detailsText, headerText
    await fixture.page.waitForTimeout(4000);
    const yesButton = await fixture.page.$(VGP_Objects.Function.Yes);

    if (yesButton?.isEnabled()) {
        headerText = await fixture.page.textContent(VGP_Objects.Function.Header);
        detailsText = await fixture.page.textContent(VGP_Objects.Function.Details);
        console.log("Alert box Header Message: ", headerText);
        console.log("Alert box Details Message: ", detailsText);
        await yesButton.click();
    } else {
        console.log("Alert box Header Message: ", headerText);
        console.log("Alert box Details Message: ", detailsText);
        const okButton = await fixture.page.$(VGP_Objects.Function.Ok);
        if (okButton?.isEnabled()) {
            await okButton.click();
        }
    }
    await fixture.page.waitForTimeout(2000)
    let okButtonDisplayed = fixture.page.locator(VGP_Objects.Function.Ok);

      if (await okButtonDisplayed.isEnabled()) {
        const approvalLevels = await fixture.page.$$(VGP_Objects.Function.Approval_level);
        const approvalRoles = await fixture.page.$$(VGP_Objects.Function.Approval_level_Role);     
        try {
          for (let i = 0; i < approvalLevels.length; i++) {
            const approvalLevelText = await approvalLevels[i].textContent();
            const approvalRoleText = await approvalRoles[i].textContent();
            console.log(`${approvalLevelText}    :   ${approvalRoleText}`);
        }
        } catch (error) {
          console.log("")
        }
        await fixture.page.waitForTimeout(2000)
        await okButtonDisplayed.click()     
    } else { 
        console.log("");
    }
          
  });

  Given('User can able to Login Function on General Payment - VGP Site-Project Head', async function () {

    let Login_User_Name;

    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VGP_Approval;
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TGPR_Request_Number = await data_connection.recordset[0].TGPR_Request_Number;
    console.log('Approval Pending Document Number : ' + TGPR_Request_Number)
    const query = `
    SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
    INNER JOIN EIP40AWM.ACS.ACS_M_Users
    ON MUSER_USER_ID = TDF_RECEIVER_UID
    WHERE TDF_Document_Reference_No = '${TGPR_Request_Number}'
    AND TDF_ISActive = 'Y'  `;
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
    await fixture.page.click(VGP_Objects.LoginPage.Otheruser)
    await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(VGP_Objects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login))
    

  });

  When('User can able to clcik on Advance search', async function () {
    await fixture.page.click(VGP_Objects.Function.Advance_Click)
  });

  When('User can able to declared on document number for advance search', async function () {
    await fixture.page.click(VGP_Objects.Function.Advance_Document_no)
  });

  When('User can able to click on advance search seacrvh icon', async function () {
    await fixture.page.click(VGP_Objects.Function.Advance_Search)
  });

  When('User can able to select on listed document', async function () {
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(VGP_Objects.Function.Check_Box)
    await fixture.page.hover(VGP_Objects.Function.Select)
  });

  When('User can able to click on approve icon', async function () {
    await fixture.page.waitForTimeout(5000);
    const approvedElement = await fixture.page.$(VGP_Objects.Function.Approved);
    if (approvedElement) {
        await approvedElement.hover();
        await approvedElement.click();
    } else {
        console.log("Approved element not found");
    }
  });

  When('User can able to confirmation for approve', async function () {
    await fixture.page.waitForTimeout(5000);

    try {
       
        const headerText = await fixture.page.textContent(VGP_Objects.Function.Header);
        const detailsText = await fixture.page.textContent(VGP_Objects.Function.Details);
        console.log("Alert box Header Message:", headerText);
        console.log("Alert box Details Message:", detailsText);
        const yesButton = await fixture.page.$(VGP_Objects.Function.Yes);
        if (yesButton) {
            await yesButton.click();
        }
    } catch (e) {
        console.log("");
    }
  });

  When('User can able to handle on Alert box for approval', async function () {
    try {
      const headerText = await fixture.page.textContent(VGP_Objects.Function.Header);
      const detailsText = await fixture.page.textContent(VGP_Objects.Function.Details);

      console.log("Alert box Header Message:", headerText);
      console.log("Alert box Details Message:", detailsText);
    } catch (error) {
      console.log(error)
    }
  });

  Given('User can able to Login Function on General Payment - VGP HQ-SBG Finance Head', async function () {

    let Login_User_Name;
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VGP_Approval ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TGPR_Request_Number = await data_connection.recordset[0].TGPR_Request_Number;
    console.log('Approval Pending Document Number : ' + TGPR_Request_Number)
    const query = `
    SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
    INNER JOIN EIP40AWM.ACS.ACS_M_Users
    ON MUSER_USER_ID = TDF_RECEIVER_UID
    WHERE TDF_Document_Reference_No = '${TGPR_Request_Number}'
    AND TDF_ISActive = 'Y'  `;
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
    await fixture.page.click(VGP_Objects.LoginPage.Otheruser)
    await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(VGP_Objects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login))

  });

  Given('User can able to Login Function Vendor General Payment For Sub contractor General Payment-VGP', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VGP_Creation_VGS ;
    const data_connection = await sql.executeQuery('GLM', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    if (data_connection.recordset.length > 0) {           
          LUJFR_Job_Code = data_connection.recordset[0].LUJFR_Job_Code;
          console.log('Job Code : ' + LUJFR_Job_Code);
        } 
    console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
    await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
    await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
    const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
    console.log(' Logged-In User : ' + user)
    console.log(' Session Start Time : ' + Login_time)

  });

  When('User can able to verify on selected on payment to sub contractor', async function () {
    
    await fixture.page.waitForTimeout(3000)
    console.log(await fixture.page.textContent(VGP_Objects.Function.Sub_Contractor))
    await fixture.page.click(VGP_Objects.Function.Sub_Contractor)
  });

  When('User can able to declared on Reject Remark for Reason', async function () {
    
    await fixture.page.click(VGP_Objects.Function.Approval_Remark)
    await fixture.page.fill(VGP_Objects.Function.Approval_Remark,testdata.Remarks)
  });

  When('User can able to click on Rejection icon', async function () {
    await fixture.page.waitForTimeout(5000);
    const approvedElement = await fixture.page.$(VGP_Objects.Function.Rejection);
    if (approvedElement) {
        await approvedElement.hover();
        await approvedElement.click();
    } else {
        console.log("Approved element not found");
    }
  });

  When('User can able to click on Save Draft on for General Payment VGP', async function () {
    await fixture.page.click(VGP_Objects.Function.Save_Draft)
  });

  When('User can able to click on Edit icon on general payment', async function () {

    await fixture.page.waitForTimeout(2000)
    await fixture.page.hover(VGP_Objects.Function.Mouse_Over)
    await fixture.page.click(VGP_Objects.Function.Edit)
  });

  Given('User can able to Login Function Vendor General Payment Edit and Submit For Supplier HQ-SSC Scrutinizer', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
     try {
      const query_document = databasequrey.Query.VGP_Edit_cancel ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
    await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
    await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(6000);
    const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
    const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
    console.log(' Logged-In User : ' + user)
    console.log(' Session Start Time : ' + Login_time)

  });

    When('User can able to Verify on Vendor General Payment Data on table', async function () {
  
          const query = databasequrey.Query.VGP_Table;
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

    Given('User can able to Login Function Vendor General Payment For General Payment HQ-SSC Scrutinizer Cancel', async function () {
    
      let Login_User_Name
      await fixture.page.goto(testdata.Environment)
       try {
        const query_document = databasequrey.Query.VGP_Cancel_User ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
        console.log('Create User Login ID from Data Base : ' + Login_User_Name)
      } catch (error) {
        console.log(error)
      }
      console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
      console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
      await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
      await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
      await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
      await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
      await fixture.page.waitForTimeout(3000);
      await fixture.page.waitForTimeout(3000);
      const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
      const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
      console.log(' Logged-In User : ' + user)
      console.log(' Session Start Time : ' + Login_time)
  
    });

    When('User can able to Verify on present in tab', async function () {
      console.log('For Action')
    });

    When('User can able to Click on Advance Search icon', async function () {
      await fixture.page.waitForTimeout(3000)
      await fixture.page.click(VGP_Objects.Advance_Search.AD_Search)
    });

    When('User can able to declare on Document Number', async function () {
      
        await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
        const query_document = databasequrey.Query.VGP_Cancel_User ;
        const data_connection = await sql.executeQuery('FAS', query_document);        
        if (data_connection.recordset.length > 0) {           
          const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
          console.log('Request Number : ' + TGPR_Request_Number);
          await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

        } else {
            console.log('No data found in the result set');
        }
    });

    Given('User can able to Login Function Vendor General Payment For General Payment HQ-SSC Scrutinizer Cancel sub contractor', async function () {
    
      let Login_User_Name
      await fixture.page.goto(testdata.Environment)
       try {
        const query_document = databasequrey.Query.VGS_Cancel_User ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
        console.log('Create User Login ID from Data Base : ' + Login_User_Name)
      } catch (error) {
        console.log(error)
      }
      console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
      console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
      await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
      await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
      await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
      await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
      await fixture.page.waitForTimeout(3000);
      await fixture.page.waitForTimeout(3000);
      const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
      const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
      console.log(' Logged-In User : ' + user)
      console.log(' Session Start Time : ' + Login_time)
  
    });

    When('User can able to declare on Document Number sub contractor', async function () {
      
      await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
      const query_document = databasequrey.Query.VGS_Cancel_User ;
      const data_connection = await sql.executeQuery('FAS', query_document);        
      if (data_connection.recordset.length > 0) {           
        const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
        console.log('Request Number : ' + TGPR_Request_Number);
        await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

      } else {
          console.log('No data found in the result set');
      }
  });

    When('User can able to click on search icon for VGP', async function () {
      await fixture.page.waitForTimeout(3000)
      await fixture.page.click(VGP_Objects.Advance_Search.search)
    });

    When('User can able to clcik on cancel icon', async function () {
      await fixture.page.waitForTimeout(3000)
      await fixture.page.hover(VGP_Objects.Function.Roll)
      await fixture.page.click(VGP_Objects.Function.cancel)
    });

    When('User can able to declare on Cancel Remarks', async function () {
      await fixture.page.click(VGP_Objects.Function.Remark_cancel)
      await fixture.page.fill(VGP_Objects.Function.Remark_cancel,testdata.Remarks)
      await fixture.page.click(VGP_Objects.Function.Yes)
    });

    When('User can able to handel on popup for VGP', async function () {
      console.log( await fixture.page.textContent(VGP_Objects.Function.Header))
      console.log( await fixture.page.textContent(VGP_Objects.Function.Status_Document))
      await fixture.page.click(VGP_Objects.Function.Close)
    });

    Given('User can able to Login Function Vendor General Payment For Sub contractor General Payment-VGP Approval Tab', async function () {
    
      let Login_User_Name
      await fixture.page.goto(testdata.Environment)
       try {
        const query_document = databasequrey.Query.VGS_Approved_User ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
        console.log('Create User Login ID from Data Base : ' + Login_User_Name)
      } catch (error) {
        console.log(error)
      }
      console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
      console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
      await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
      await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
      await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
      await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
      await fixture.page.waitForTimeout(3000);
      await fixture.page.waitForTimeout(3000);
      const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
      const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
      console.log(' Logged-In User : ' + user)
      console.log(' Session Start Time : ' + Login_time)
  
    });

    When('User can able to declare on Document Number for Approved VGS', async function () {
      
      await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
      const query_document = databasequrey.Query.VGS_Approved_User ;
      const data_connection = await sql.executeQuery('FAS', query_document);        
      if (data_connection.recordset.length > 0) {           
        const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
        console.log('Request Number : ' + TGPR_Request_Number);
        await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

      } else {
          console.log('No data found in the result set');
      }
  });

  When('User can able to Verify on present in tab Approval', async function () {
    await fixture.page.waitForLoadState()
    await fixture.page.click(VGP_Objects.Function.Approved_Tab)
    console.log(await fixture.page.textContent(VGP_Objects.Function.Approved_Tab))
  });

  When('User can able to Verify on Request Number', async function () {
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(3000);
    console.log('Request Number : ' + await fixture.page.textContent(VGP_Objects.Function.Request_Number))
  });

  When('User can able to Verify on BR Number', async function () {
    
    await fixture.page.waitForLoadState()
    const BR_Number = fixture.page.locator(VGP_Objects.Function.BR_Number)
    BR_Number.scrollIntoViewIfNeeded()
    if (await BR_Number.isVisible()) {     
      console.log('BR Number : '+ await fixture.page.textContent(VGP_Objects.Function.BR_Number))
    } else {
      console.log('BR Number is not generated');      
    }

  });

  When('User can able to Verify on Status', async function () {

    try {
      console.log('Status : '+await fixture.page.textContent(VGP_Objects.Function.Status)) 
    } catch (error) {
      console.log('Status : '+await fixture.page.textContent(VGP_Objects.Function.Rejected_status))
    }
  
  });

  Given('User can able to Login Function Vendor General Payment For Supplier General Payment-VGP Approval Tab', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
     try {
      const query_document = databasequrey.Query.VGP_Approved_User ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
    await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
    await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(3000);
    await fixture.page.waitForTimeout(3000);
    const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
    const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
    console.log(' Logged-In User : ' + user)
    console.log(' Session Start Time : ' + Login_time)

  });

  When('User can able to declare on Document Number for Approved VGP', async function () {
    
    await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
    const query_document = databasequrey.Query.VGP_Approved_User ;
    const data_connection = await sql.executeQuery('FAS', query_document);        
    if (data_connection.recordset.length > 0) {           
      const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
      console.log('Request Number : ' + TGPR_Request_Number);
      await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

    } else {
        console.log('No data found in the result set');
    }
});

When('User can able to Verify on present in tab Rejected', async function () {
  await fixture.page.waitForLoadState()
  await fixture.page.click(VGP_Objects.Function.Rejected_Tab)
  console.log(await fixture.page.textContent(VGP_Objects.Function.Rejected_Tab))
});

When('User can able to Verify on present in tab All', async function () {
  await fixture.page.waitForLoadState()
  await fixture.page.click(VGP_Objects.Function.All_Tab)
  console.log(await fixture.page.textContent(VGP_Objects.Function.All_Tab))
});

Given('User can able to Login Function Vendor General Payment For Supplier General Payment-VGP Rejected Tab', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
   try {
    const query_document = databasequrey.Query.VGP_Rejected_User ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  } catch (error) {
    console.log(error)
  }
  console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
  console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
  await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
  await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(3000);
  await fixture.page.waitForTimeout(3000);
  const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
  const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
  console.log(' Logged-In User : ' + user)
  console.log(' Session Start Time : ' + Login_time)

});

When('User can able to declare on Document Number for Rejected VGP', async function () {
  
  await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
  const query_document = databasequrey.Query.VGP_Rejected_User ;
  const data_connection = await sql.executeQuery('FAS', query_document);        
  if (data_connection.recordset.length > 0) {           
    const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
    console.log('Request Number : ' + TGPR_Request_Number);
    await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

  } else {
      console.log('No data found in the result set');
  }
});

/*Given('User can able to Login Function Vendor General Payment For sub contractor General Payment-VGP Rejected Tab', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
   try {
    const query_document = databasequrey.Query.VGS_Rejected_User ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  } catch (error) {
    console.log(error)
  }
  console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
  console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
  await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
  await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(3000);
  await fixture.page.waitForTimeout(3000);
  const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
  const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
  console.log(' Logged-In User : ' + user)
  console.log(' Session Start Time : ' + Login_time)

});*/

/* When('User can able to declare on Document Number for Rejected VGS', async function () {
  
  await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
  const query_document = databasequrey.Query.VGS_Rejected_User ;
  const data_connection = await sql.executeQuery('FAS', query_document);        
  if (data_connection.recordset.length > 0) {           
    const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
    console.log('Request Number : ' + TGPR_Request_Number);
    await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

  } else {
      console.log('No data found in the result set');
  }
}); */

Given('User can able to Login Function Vendor General Payment For sub contractor General Payment-VGP Rejected Tab', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
   try {
    const query_document = databasequrey.Query.VGS_Rejected_User ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  } catch (error) {
    console.log(error)
  }
  console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
  console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
  await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
  await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(3000);
  await fixture.page.waitForTimeout(3000);
  const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
  const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
  console.log(' Logged-In User : ' + user)
  console.log(' Session Start Time : ' + Login_time)

});

When('User can able to declare on Document Number for Rejected VGS', async function () {
  
  await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
  const query_document = databasequrey.Query.VGS_Rejected_User ;
  const data_connection = await sql.executeQuery('FAS', query_document);        
  if (data_connection.recordset.length > 0) {           
    const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
    console.log('Request Number : ' + TGPR_Request_Number);
    await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

  } else {
      console.log('No data found in the result set');
  }
});

Given('User can able to Login Function Vendor General Payment For Supplier General Payment-VGP Approver Tab', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
   try {
    const query_document = databasequrey.Query.VGP_All_Tab_Approver ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  } catch (error) {
    console.log(error)
  }
  console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
  console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
  await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
  await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(3000);
  await fixture.page.waitForTimeout(3000);
  const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
  const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
  console.log(' Logged-In User : ' + user)
  console.log(' Session Start Time : ' + Login_time)

});

When('User can able to declare on Document Number for Approver VGP', async function () {
  
  await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
  const query_document = databasequrey.Query.VGP_All_Tab_Approver ;
  const data_connection = await sql.executeQuery('FAS', query_document);        
  if (data_connection.recordset.length > 0) {           
    const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
    console.log('Request Number : ' + TGPR_Request_Number);
    await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

  } else {
      console.log('No data found in the result set');
  }
});

Given('User can able to Login Function Vendor General Payment For Supplier General Payment-VGP Save Draft', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
   try {
    const query_document = databasequrey.Query.VGP_All_Tab_Draft ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  } catch (error) {
    console.log(error)
  }
  console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
  console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
  await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
  await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(3000);
  await fixture.page.waitForTimeout(3000);
  const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
  const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
  console.log(' Logged-In User : ' + user)
  console.log(' Session Start Time : ' + Login_time)

});

When('User can able to declare on Document Number for Save Draft VGP', async function () {
  
  await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
  const query_document = databasequrey.Query.VGP_All_Tab_Draft ;
  const data_connection = await sql.executeQuery('FAS', query_document);        
  if (data_connection.recordset.length > 0) {           
    const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
    console.log('Request Number : ' + TGPR_Request_Number);
    await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

  } else {
      console.log('No data found in the result set');
  }
});

Given('User can able to Login Function Vendor General Payment For Supplier General Payment-VGP created', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
   try {
    const query_document = databasequrey.Query.VGP_All_Tab_create ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  } catch (error) {
    console.log(error)
  }
  console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
  console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
  await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
  await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(3000);
  await fixture.page.waitForTimeout(3000);
  const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
  const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
  console.log(' Logged-In User : ' + user)
  console.log(' Session Start Time : ' + Login_time)

});

When('User can able to declare on Document Number for created VGP', async function () {
  
  await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
  const query_document = databasequrey.Query.VGP_All_Tab_create ;
  const data_connection = await sql.executeQuery('FAS', query_document);        
  if (data_connection.recordset.length > 0) {           
    const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
    console.log('Request Number : ' + TGPR_Request_Number);
    await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

  } else {
      console.log('No data found in the result set');
  }
});

Given('User can able to Login Function Vendor General Payment For sub contractor General Payment-VGP Approver Tab', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
   try {
    const query_document = databasequrey.Query.VGS_All_Tab_Approver ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  } catch (error) {
    console.log(error)
  }
  console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
  console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
  await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
  await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(3000);
  await fixture.page.waitForTimeout(3000);
  const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
  const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
  console.log(' Logged-In User : ' + user)
  console.log(' Session Start Time : ' + Login_time)

});

When('User can able to declare on Document Number for Approver VGS', async function () {
  
  await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
  const query_document = databasequrey.Query.VGS_All_Tab_Approver ;
  const data_connection = await sql.executeQuery('FAS', query_document);        
  if (data_connection.recordset.length > 0) {           
    const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
    console.log('Request Number : ' + TGPR_Request_Number);
    await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

  } else {
      console.log('No data found in the result set');
  }
});

Given('User can able to Login Function Vendor General Payment For sub contractor General Payment-VGP Save Draft', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
   try {
    const query_document = databasequrey.Query.VGS_All_Tab_Draft ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  } catch (error) {
    console.log(error)
  }
  console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
  console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
  await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
  await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(3000);
  await fixture.page.waitForTimeout(3000);
  const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
  const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
  console.log(' Logged-In User : ' + user)
  console.log(' Session Start Time : ' + Login_time)

});

When('User can able to declare on Document Number for Save Draft VGS', async function () {
  
  await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
  const query_document = databasequrey.Query.VGS_All_Tab_Draft ;
  const data_connection = await sql.executeQuery('FAS', query_document);        
  if (data_connection.recordset.length > 0) {           
    const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
    console.log('Request Number : ' + TGPR_Request_Number);
    await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

  } else {
      console.log('No data found in the result set');
  }
});

Given('User can able to Login Function Vendor General Payment For sub contractor General Payment-VGP created', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
   try {
    const query_document = databasequrey.Query.VGS_All_Tab_create ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  } catch (error) {
    console.log(error)
  }
  console.error('Automation Testing Application : '+ await fixture.page.textContent(VGP_Objects.LoginPage.EIP))
  console.error('User Login On : ' +await fixture.page.textContent(VGP_Objects.LoginPage.Otheruser))
  await fixture.page.click(VGP_Objects.LoginPage.Otheruser);
  await fixture.page.fill(VGP_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(VGP_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VGP_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(3000);
  await fixture.page.waitForTimeout(3000);
  const user = await fixture.page.textContent(VGP_Objects.LoginPage.User_Name)
  const Login_time = await fixture.page.textContent(VGP_Objects.LoginPage.Time_User_Login)
  console.log(' Logged-In User : ' + user)
  console.log(' Session Start Time : ' + Login_time)

});

When('User can able to declare on Document Number for created VGS', async function () {
  
  await fixture.page.click(VGP_Objects.Advance_Search.Document_No)
  const query_document = databasequrey.Query.VGS_All_Tab_create ;
  const data_connection = await sql.executeQuery('FAS', query_document);        
  if (data_connection.recordset.length > 0) {           
    const TGPR_Request_Number = data_connection.recordset[0].TGPR_Request_Number;
    console.log('Request Number : ' + TGPR_Request_Number);
    await fixture.page.fill(VGP_Objects.Advance_Search.Document_No,TGPR_Request_Number)

  } else {
      console.log('No data found in the result set');
  }
});