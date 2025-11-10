import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { fixture } from "../hooks/Pagefixture";
import { common_methods } from "../base/Baseclass";
import * as testdata from "../../main/testdata/testdata.json";
import * as sql from "../../main/database/database";
import payment_HoldandRelease_Objects from "../Locater/Payment - Hold and Release Objects";
import { databasequrey } from "../../main/database/databasequrey";
import * as sql_Time_High from "../../main/database/Control_Excetion_databse";
import { workerData } from "node:worker_threads";

setDefaultTimeout(150000);
let Invoice_View_Number: string;

const Base = new common_methods(fixture.page)

Given('User can able to Login Function on HQ-SSC Scrutinizer HDR-Document Creation', async function () {
  
  let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    try {
      const query_document = databasequrey.Query.Hold_and_Release ;
      const data_connection = await sql.executeQuery('AWM', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(3000);
    await fixture.page.waitForTimeout(3000);
    const user = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name)
    const Login_time = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login)
    console.log(' Logged-In User : ' + user)
    console.log(' Session Start Time : ' + Login_time)
    
  });

  /*When('User can able to Navigated on Menu to Finance', async function () {
    await fixture.page.waitForTimeout(2000);   
    fixture.page.click(payment_HoldandRelease_Objects.Navigation.ClickMenu);
    const finance = fixture.page.locator(payment_HoldandRelease_Objects.Navigation.finance);
    const finance_text = await finance.innerText()
    console.log(' Menu to navigated : ' + finance_text)
    await finance.click();
  });

  When('User can able to Navigated on Finance to Accounts Payable', async function () {
    const Accounts_Payable = fixture.page.locator(payment_HoldandRelease_Objects.Navigation.Accounts_Payable);
    const Accounts_Payable_text = await Accounts_Payable.innerText()
    console.log('Finance to navigated : ' + Accounts_Payable_text)
    await Accounts_Payable.click();
  });

  When('User can able to Navigated on Accounts Payable to Payment - Hold and Release', async function () {
    const Hold_And_Release = fixture.page.locator(payment_HoldandRelease_Objects.Navigation.Hold_And_Release);
    const Hold_And_Release_text = await Hold_And_Release.innerText()
    console.log('Accounts Payable to navigated : ' + Hold_And_Release_text)
    await Hold_And_Release.click();
  }); */

  When('User can able to verify create icon is enable or disable', async function () {
    
    const icon_ispresent = fixture.page.locator(payment_HoldandRelease_Objects.Creation.create_icon)
    if (await icon_ispresent.isEnabled()) {
      console.log('Create icon is enable');
      
    } else {
      console.log('Create icon is disable');
      await fixture.page.click(payment_HoldandRelease_Objects.Creation.Switch)
      console.log('Approval Access is enable');
    }

  });

  When('User can able to click on create icon', async function () {
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.create_icon)
  });

  When('User can able to select on type of Payment Hold - Hold on Document', async function () {
   const HDR_Document = fixture.page.locator(payment_HoldandRelease_Objects.Creation.HDR_Document)
   console.log (await HDR_Document.innerText())
    await HDR_Document.hover();
    await HDR_Document.click()

  });

  When('User can able to select on type of Payment Hold - Hold on Job', async function () {
    const HDR_Job = fixture.page.locator(payment_HoldandRelease_Objects.Creation.HDR_Job)
    console.log (await HDR_Job.innerText())
     await HDR_Job.hover();
     await HDR_Job.click()
   });

  When('User can able to declared on Vendor code on cart for HDR - Document', async function () {

    let tlreg_vendor_code;
    try {
        const query_document = databasequrey.Query.Hold_and_Release ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          tlreg_vendor_code = data_connection.recordset[0].tlreg_vendor_code;
            console.log('DB Vendor Code : ' + tlreg_vendor_code);
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }

    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Cart_Vendor)
    await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Cart_Vendor,tlreg_vendor_code)
    const a =  await fixture.page.$(payment_HoldandRelease_Objects.Creation.Cart_Vendor)
    a?.press("Backspace")
    await fixture.page.waitForTimeout(5000);
    a?.press("Delete")
    await fixture.page.waitForTimeout(5000);
    await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Cart_Vendor,tlreg_vendor_code)
    console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Selected))
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Selected)
    
  });

  When('User can able to declared on Job code on cart for HDR - Document', async function () {

    let tlreg_job_code;
    try {
        const query_document = databasequrey.Query.Hold_and_Release ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          tlreg_job_code = data_connection.recordset[0].tlreg_job_code;
            console.log('DB Invoice Number : ' + tlreg_job_code);
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }

    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Cart_Job)
    const a =  await fixture.page.$(payment_HoldandRelease_Objects.Creation.Cart_Job)
    a?.press("Backspace")
    await fixture.page.waitForTimeout(5000);
    a?.press("Delete")
    await fixture.page.waitForTimeout(5000);
    await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Cart_Job,tlreg_job_code)
    console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Selected))
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Selected)
    
  });

  When('User can able to select on Document Type on cart for HDR - Document', async function () {

    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Cart_Document_Type)
    await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Cart_Document_Type, testdata.Invoice_Type)
    await fixture.page.hover(payment_HoldandRelease_Objects.Creation.Selected)
    console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Selected))
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Selected)

  });

  When('User can able to declared on Document Number on cart for HDR - Document', async function () {
    
    let tlreg_lr_number;
    try {
        const query_document = databasequrey.Query.Hold_and_Release ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          tlreg_lr_number = data_connection.recordset[0].tlreg_lr_number;
            console.log('DB Invoice Number : ' + tlreg_lr_number);
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }

    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Cart_Document_No)
    await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Cart_Document_No,tlreg_lr_number)

  });

  When('User can able to click on search icon on cart', async function () {
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Cart_search)
  });

  When('User can able to selected Items on cart', async function () {
    await fixture.page.waitForTimeout(5000)
    await fixture.page.waitForLoadState()
    await fixture.page.dblclick(payment_HoldandRelease_Objects.Creation.Cart_select_document)
  });

  When('User can able to click on post icon on cart', async function () {
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Cart_Post)
  });

  When('User can able to document attachment on HDR - Document', async function () {

    let bankNameCreated = 'Manual'
    await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Attachment_Icon)
    await fixture.page.locator(payment_HoldandRelease_Objects.Document_attachment.Input).setInputFiles("src/main/attachement/EIP_Logo.png");
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Document_type)
    if (bankNameCreated === "Manual") {
      const dropdownResults = await fixture.page.$$(payment_HoldandRelease_Objects.Document_attachment.select_document_type);
      for (const element of dropdownResults) {
          const textContent = await element.textContent();
          console.log(textContent)
          if (textContent === testdata.Attachment_Document) {
              await element.hover()
              await element.click()
              console.log(`selected Document Attachmet Typed : `+ testdata.Attachment_Document );
              break;
          }
      }
  } else if (bankNameCreated === "Random") {
      const dropdownResults = await fixture.page.$$(payment_HoldandRelease_Objects.Document_attachment.select_document_type); 
      const randomIndex = Math.floor(Math.random() * dropdownResults.length);
      console.error(`Listed on Document Attachment Type : ${randomIndex}`);

      const selectRandomCurrencyElement = dropdownResults[randomIndex];
      const selectRandomCurrency = await selectRandomCurrencyElement.textContent();
      console.error(`Document Type Description: ${selectRandomCurrency}`);

      for (const element of dropdownResults) {
          const textContent = await element.textContent();
          if (textContent === selectRandomCurrency) {
              await element.click();
              console.log(`Selected Document Attachmet Typed: ${selectRandomCurrency}`);
              break;
          }
      }
  }

  await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Upload)
  await fixture.page.waitForTimeout(5000)
  console.log (await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Header))
  console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Body))
  await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Ok)
    
  });

  When('User can able to declared on Remark on HDR - Document', async function () {
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Remark)
    await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Remark, testdata.Remarks)
  });

  When('User can able to click on submit icon to HDR - Document', async function () {
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.submit)
  });

  When('User can able to click on Save draft icon to HDR - Document', async function () {
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.save_draft)
  });

  When('User can able to handeled on Confirmation alert box to HDR - Document', async function () {

    const yes = fixture.page.locator(payment_HoldandRelease_Objects.Creation.Yes)
    if (await yes.isVisible()) {
      
      console.log (await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Header))
      console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Body))
      await fixture.page.click(payment_HoldandRelease_Objects.Creation.Yes)

    } else {
      console.log('Confirmation Alert Box Not Present');
      
    }
    
  });

  When('User can able to handeled on Information alert box to HDR - Document', async function () {
    
    let textContent
    await fixture.page.waitForTimeout(5000);
    console.log (await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Information))
    const text = await fixture.page.$$(payment_HoldandRelease_Objects.Creation.Information_Details)
    for (const element of text) {
      textContent = await element.textContent();
      console.log(textContent);
    }
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Ok)

    if (textContent === 'Failure - 1') {
      await fixture.page.click(payment_HoldandRelease_Objects.Creation.close)
    } else {
      console.log('Not Present in Popup')
    }

  });

  When('User can able to Verify on DS Code on Back End for HDR - Document', async function () {

    let TVPH_DS_Code;
    try {
        const query_document = "select top 1 TVPH_DS_Code from eip40fin.acp.FAS_T_Vendor_Payment_Hold order by TVPH_Updated_On desc ";
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          TVPH_DS_Code = data_connection.recordset[0].TVPH_DS_Code;
            console.log('DS Code : ' + TVPH_DS_Code);
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }
  });

  When('User can able to handeled on alert box to HDR - Document', async function () {

    const Ok = fixture.page.locator(payment_HoldandRelease_Objects.Advance_search.Ok)

    if (await Ok.isVisible()) {
      
      await fixture.page.waitForTimeout(2000)
      console.log (await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Header))
      console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Body))
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Ok)

    } else {
      try {
        await fixture.page.click(payment_HoldandRelease_Objects.Workbench.Ok)
      } catch (error) {
        await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Ok)
      }      
    }  

  });

  When('User can able to declare on Request Number for Advance search', async function () {  
   
    const query_document = databasequrey.Query.Hold_And_Release_Approver ;
    const data_connection = await sql.executeQuery('FAS', query_document);

    if (data_connection.recordset.length > 0) {
            
     const TVPH_VPH_Number = data_connection.recordset[0].TVPH_VPH_Number;
        console.log('Hold and Release Number : ' + TVPH_VPH_Number);
        await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
        await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Number, TVPH_VPH_Number )
    } else {
        console.log('No data found in the result set');
    }

  });

  When('User can able to declare on Request Number Reject for Advance search', async function () {
    
   
    const query_document = databasequrey.Query.Hold_And_Release_Reject ;
    const data_connection = await sql.executeQuery('FAS', query_document);

    if (data_connection.recordset.length > 0) {
            
     const TVPH_VPH_Number = data_connection.recordset[0].TVPH_VPH_Number;
        console.log('Hold and Release Number : ' + TVPH_VPH_Number);
        await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
        await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Number, TVPH_VPH_Number )
    } else {
        console.log('No data found in the result set');
    }

  });

  When('User can able to Click on Advance Search on Search icon', async function () {
    await fixture.page.waitForTimeout(5000)
    await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Search)
  });

  When('User can able to select on document', async function () {
    
    await fixture.page.waitForTimeout(4000);
    let noRecordText: string | null = null;
    const noRecordElement = fixture.page.locator(payment_HoldandRelease_Objects.Releasable_Deductions.No_Record);

    try {
      noRecordText = await noRecordElement.textContent();
    } catch {
      console.log('No record text not found, continuing...');
    }

    // ✅ Case 1: No records found
    if (noRecordText?.trim() === 'No records available.') {
      console.log('Message: ' + noRecordText);

      // 🔹 Hide floating icons (chat/help/feedback) that might block clicks
      await fixture.page.evaluate(() => {
        document.querySelectorAll('*').forEach(node => {
          const el = node as HTMLElement; // ✅ Type-safe cast
          const style = window.getComputedStyle(el);
          if (style.position === 'fixed' || style.position === 'sticky') {
            el.style.display = 'none';
          }
        });
      });

      // 🔹 Workbench Navigation
      const Workbench_Navigation = fixture.page.locator(payment_HoldandRelease_Objects.Releasable_Deductions.Navigation_Workbench);
      await Workbench_Navigation.waitFor({ state: 'visible', timeout: 10000 });
      await Workbench_Navigation.scrollIntoViewIfNeeded();

      try {
        await Workbench_Navigation.click({ force: true });
      } catch (error) {
        console.log('Workbench Navigation click blocked — retrying with JS click');
        const navEl = await Workbench_Navigation.elementHandle();
        if (navEl) {
          await fixture.page.evaluate((el) => {
            (el as HTMLElement).click(); // ✅ Safe cast for TypeScript
          }, navEl);
        }
      }

      // 🔹 Workbench
      const Workbench = fixture.page.locator(payment_HoldandRelease_Objects.Releasable_Deductions.Workbench);
      await Workbench.waitFor({ state: 'visible', timeout: 10000 });
      await Workbench.scrollIntoViewIfNeeded();

      try {
        await Workbench.click({ force: true });
      } catch (error) {
        console.log('Workbench click blocked — retrying with JS click');
        const wbEl = await Workbench.elementHandle();
        if (wbEl) {
          await fixture.page.evaluate((el) => {
            (el as HTMLElement).click(); // ✅ Safe cast
          }, wbEl);
        }
      }

      // 🔹 Filter and Query Approver
      await fixture.page.click(payment_HoldandRelease_Objects.Workbench.Filter);

      const query_document = databasequrey.Query.Hold_And_Release_Approver;
      const data_connection = await sql.executeQuery('FAS', query_document);

      if (data_connection.recordset.length > 0) {
        const TVPH_VPH_Number = data_connection.recordset[0].TVPH_VPH_Number;
        console.log('Hold and Release Number : ' + TVPH_VPH_Number);

        await fixture.page.fill(payment_HoldandRelease_Objects.Workbench.Document_No, TVPH_VPH_Number);
      } else {
        console.log('No records found in Hold_And_Release_Approver query.');
      }

    } 
    // ✅ Case 2: Records exist
    else {
      console.log('Records found, proceeding with Advance Search checkbox...');
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.check_Box);
    }    
   
  });

  When('User can able to click on document approve icon', async function () {

    try {      
      await fixture.page.waitForTimeout(2000)
      await fixture.page.hover(payment_HoldandRelease_Objects.Workbench.Roll)
      await fixture.page.waitForTimeout(2000)
      await fixture.page.click(payment_HoldandRelease_Objects.Workbench.Approval)  
    } catch (error) {
      await fixture.page.waitForTimeout(2000)
      await fixture.page.hover(payment_HoldandRelease_Objects.Advance_search.Roll)
      await fixture.page.waitForTimeout(2000)
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Approval)
    }
 
  });

  Given('User can able to Login Function on HDR-Document Approver', async function () {

    let Login_User_Name;
    try {
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Hold_And_Release_Approver ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    const VPH_Number = await data_connection.recordset[0].TVPH_VPH_Number;
    console.log('Hold and Release Number pending to Approve : ' + VPH_Number)
    const query = `
    SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
    INNER JOIN EIP40AWM.ACS.ACS_M_Users
    ON MUSER_USER_ID = TDF_RECEIVER_UID
    WHERE TDF_Document_Reference_No = '${VPH_Number}'
    AND TDF_ISActive = 'Y'  `;
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(payment_HoldandRelease_Objects.LoginPage.User_Name)
    const user_time = fixture.page.locator(payment_HoldandRelease_Objects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)
    } catch (error) {
      console.log(error)
    }


});

When('User can able to click on document Reject icon', async function () {

    await fixture.page.hover(payment_HoldandRelease_Objects.Advance_search.Roll)
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Rejection)

});

When('User can able to declare on Remark for Rejection', async function () {

  await fixture.page.click(payment_HoldandRelease_Objects.Creation.Rejection_Remarks)
  await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Rejection_Remarks, testdata.Remarks)
  await fixture.page.click(payment_HoldandRelease_Objects.Creation.Yes)
  
});
When('User can able to click on Edit icon', async function () {

  await fixture.page.hover(payment_HoldandRelease_Objects.Advance_search.Roll)
  await fixture.page.click(payment_HoldandRelease_Objects.Creation.Edit)

});

When('User can able to click on Save icon', async function () {

  await fixture.page.hover(payment_HoldandRelease_Objects.Advance_search.Roll)
  await fixture.page.click(payment_HoldandRelease_Objects.Creation.Save)

});
Given('User can able to Login Function on HDR-Document Rejected and Edit to Create', async function () {
  let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    try {
      const query_document = databasequrey.Query.Hold_And_Release_Reject ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name)
    const Login_time = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login)
    console.log(' Logged-In User : ' + user)
    console.log(' Session Start Time : ' + Login_time)
    
});

Given('User can able to Login Function on HQ-SSC Scrutinizer HDR-Document cancel', async function () {
  let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    try {
      const query_document = databasequrey.Query.Hold_and_Release_Cancel ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name)
    const Login_time = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login)
    console.log(' Logged-In User : ' + user)
    console.log(' Session Start Time : ' + Login_time)
    
});

Given('User can able to Login Function on HQ-SSC Scrutinizer HDR-Vendor cancel', async function () {
  let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    try {
      const query_document = databasequrey.Query.Vendor_Hold_Cancel ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name)
    const Login_time = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login)
    console.log(' Logged-In User : ' + user)
    console.log(' Session Start Time : ' + Login_time)
    
});

When('User can able to declare on Request Number cancel for Advance search', async function () {
       
  const query_document = databasequrey.Query.Hold_and_Release_Cancel ;
  const data_connection = await sql.executeQuery('FAS', query_document);

  if (data_connection.recordset.length > 0) {
          
   const TVPH_VPH_Number = data_connection.recordset[0].TVPH_VPH_Number;
      console.log('Hold and Release Number : ' + TVPH_VPH_Number);
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
      await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Number, TVPH_VPH_Number )
  } else {
      console.log('No data found in the result set');
  }
  
});

  When('User can able to declare on HDR - Vendor Request Number cancel for Advance search', async function () {
    
   
    const query_document = databasequrey.Query.Vendor_Hold_Cancel ;
    const data_connection = await sql.executeQuery('FAS', query_document);
  
    if (data_connection.recordset.length > 0) {
            
     const TVPH_VPH_Number = data_connection.recordset[0].TVPH_VPH_Number;
        console.log('Hold and Release Number : ' + TVPH_VPH_Number);
        await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
        await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Number, TVPH_VPH_Number )
    } else {
        console.log('No data found in the result set');
    }

});

When('User can able to declare on Request Number for Releasable cancel for Advance search', async function () {
    
   
  const query_document = databasequrey.Query.Hold_and_Release_Releasable_Cancel ;
  const data_connection = await sql.executeQuery('FAS', query_document);

  if (data_connection.recordset.length > 0) {
          
   const TVPH_VPH_Number = data_connection.recordset[0].TVPH_VPH_Number;
      console.log('Hold and Release Number : ' + TVPH_VPH_Number);
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
      await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Number, TVPH_VPH_Number )
  } else {
      console.log('No data found in the result set');
  }

});

When('User can able to click on cancel icon', async function () {

  await fixture.page.hover(payment_HoldandRelease_Objects.Advance_search.Roll)
  await fixture.page.click(payment_HoldandRelease_Objects.Creation.cancel)

});
When('User can able to handel on cancel alert box', async function () {

  try {
    await fixture.page.waitForLoadState();
  console.log (await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Header))
  console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Body))
  await fixture.page.waitForTimeout(5000);
  } catch (error) {
    console.log('')
  }

});
When('User can able to click on Trace icon', async function () {

  await fixture.page.hover(payment_HoldandRelease_Objects.Advance_search.Roll)
  await fixture.page.click(payment_HoldandRelease_Objects.Creation.Trace)

});
When('User can able to close on Trace alert box', async function () {

  await fixture.page.waitForLoadState()
  await fixture.page.click(payment_HoldandRelease_Objects.Creation.close)

});

When('User can able to declared on Job code on cart for HDR - Job', async function () {

 /* let LUJFR_Job_Code;
  try {
      const query_document = databasequrey.Query.Hold_and_Release_Job_User_Creation ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      
      if (data_connection.recordset.length > 0) {
          
        LUJFR_Job_Code = data_connection.recordset[0].LUJFR_Job_Code;
          console.log('DB Invoice Number : ' + LUJFR_Job_Code);
      } else {
          console.log('No data found in the result set');
      }
  } catch (error) {
      console.log('Database connection error: ', error);
  }*/

  await fixture.page.click(payment_HoldandRelease_Objects.Creation.Cart_Job)
  await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Cart_Job,'LE')

// Random 

      const dropdownResults = await fixture.page.$$(payment_HoldandRelease_Objects.Document_attachment.select_document_type); 
      const randomIndex = Math.floor(Math.random() * dropdownResults.length);
      console.error(`Count of Job Listing : ${randomIndex}`);

      const selectRandomCurrencyElement = dropdownResults[randomIndex];
      const selectRandomCurrency = await selectRandomCurrencyElement.textContent();
      console.error(`Job Code Description: ${selectRandomCurrency}`);

      for (const element of dropdownResults) {
          const textContent = await element.textContent();
          if (textContent === selectRandomCurrency) {
              await element.click();
              console.log(`Selected Job Code : ${selectRandomCurrency}`);
              break;
          }
      }
  // console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Selected))
  // await fixture.page.click(payment_HoldandRelease_Objects.Creation.Selected)
  
});

Given('User can able to Login Function on HDR-Job Creation', async function () {
  let Login_User_Name
    await fixture.page.goto(testdata.Environment)
   /* try {
      const query_document = databasequrey.Query.Hold_and_Release_Job_User_Creation ;
      const data_connection = await sql.executeQuery('FAS', query_document);

      if (data_connection.recordset.length > 0) {           
        Login_User_Name = data_connection.recordset[0].MUSER_Login_Name;
          console.log('DB Login User : ' + Login_User_Name);
      } else {
          console.log('No data found in the result set');
      }
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }*/
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    const query_document = databasequrey.Query.Hold_and_Release_Job_User_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    if (data_connection.recordset.length > 0) {           
        Login_User_Name = data_connection.recordset[0].MUSER_Login_Name;
        console.log('Job Hold Creater Login User : ' + Login_User_Name);
    }
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name)
    const Login_time = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login)
    console.log(' Logged-In User : ' + user)
    console.log(' Session Start Time : ' + Login_time)
    
});

When('User can able to document attachment on HDR - Job', async function () {

  let bankNameCreated = 'Manual'
  await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Attachment_Icon_Job)
  await fixture.page.locator(payment_HoldandRelease_Objects.Document_attachment.Input).setInputFiles("src/main/attachement/EIP_Logo.png");
  await fixture.page.waitForTimeout(2000)
  await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Document_type)
  if (bankNameCreated === "Manual") {
    const dropdownResults = await fixture.page.$$(payment_HoldandRelease_Objects.Document_attachment.select_document_type);
    for (const element of dropdownResults) {
        const textContent = await element.textContent();
        console.log(textContent)
        if (textContent === testdata.Attachment_Document) {
            await element.hover()
            await element.click()
            console.log(`selected Document Attachmet Typed : `+ testdata.Attachment_Document );
            break;
        }
    }
} else if (bankNameCreated === "Random") {
    const dropdownResults = await fixture.page.$$(payment_HoldandRelease_Objects.Document_attachment.select_document_type); 
    const randomIndex = Math.floor(Math.random() * dropdownResults.length);
    console.error(`Listed on Document Attachment Type : ${randomIndex}`);

    const selectRandomCurrencyElement = dropdownResults[randomIndex];
    const selectRandomCurrency = await selectRandomCurrencyElement.textContent();
    console.error(`Document Type Description: ${selectRandomCurrency}`);

    for (const element of dropdownResults) {
        const textContent = await element.textContent();
        if (textContent === selectRandomCurrency) {
            await element.click();
            console.log(`Selected Document Attachmet Typed: ${selectRandomCurrency}`);
            break;
        }
    }
}

await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Upload)
await fixture.page.waitForTimeout(5000)
console.log (await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Header))
console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Body))
try {
  await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Ok)
} catch (error) {
  await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Ok)
}
  
});

Given('User can able to Login Function on HQ-SSC Scrutinizer HDR- Releasable Deductions Creation', async function () {
  let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    try {
      const query_document = databasequrey.Query.Hold_and_Release_Releasable_Deductions ;
      const data_connection = await sql.executeQuery('AWM', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log(' Logged-In User : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name))
    console.log(' Session Start Time : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login))
});

When('User can able to select on type of Payment Hold - Hold on Releasable Deductions', async function () {
 
  const HDR_Releaseable_Deductions = fixture.page.locator(payment_HoldandRelease_Objects.Creation.HDR_Releaseable_Deductions)
   console.log (await HDR_Releaseable_Deductions.innerText())
    await HDR_Releaseable_Deductions.hover();
    await HDR_Releaseable_Deductions.click()

});

When('User can able to declared on Vendor code on cart for HDR - Releasable Deductions', async function () {
  /*let tlreg_vendor_code;
    try {
        const query_document = databasequrey.Query.Hold_and_Release_Releasable_Deductions ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          tlreg_vendor_code = data_connection.recordset[0].TLREG_Vendor_Code;
            console.log('DB Vendor Code : ' + tlreg_vendor_code);
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }

    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Cart_Vendor)
    await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Cart_Vendor,tlreg_vendor_code)
    const a =  await fixture.page.$(payment_HoldandRelease_Objects.Creation.Cart_Vendor)
    a?.press("Backspace")
    await fixture.page.waitForTimeout(5000);
    a?.press("Delete")
    await fixture.page.waitForTimeout(5000);
    await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Cart_Vendor,tlreg_vendor_code)
    console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Selected))
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Selected)*/
});

When('User can able to declared on Currency on cart for HDR - Releasable Deductions', async function () {
  
  await fixture.page.click(payment_HoldandRelease_Objects.Creation.cart_currency)

});

When('User can able to declared on Document Number on cart for HDR - Releasable Deductions', async function () {
   
  let tlreg_lr_number;
  try {
      const query_document = databasequrey.Query.Hold_and_Release_Releasable_Deductions ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      
      if (data_connection.recordset.length > 0) {
          
        tlreg_lr_number = data_connection.recordset[0].TLREG_LR_Number;
          console.log('DB Invoice Number : ' + tlreg_lr_number);
      } else {
          console.log('No data found in the result set');
      }
  } catch (error) {
      console.log('Database connection error: ', error);
  }

  await fixture.page.click(payment_HoldandRelease_Objects.Creation.Cart_Document_No)
  await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Cart_Document_No,tlreg_lr_number)

});

When('User can able to select on Hold Type on Releasable Deductions', async function () {
  
  let bankNameCreated = 'Random'
  await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.Hold_Type)
  
  if (bankNameCreated === "Manual") {
    const dropdownResults = await fixture.page.$$(payment_HoldandRelease_Objects.Releasable_Deductions.Select_Drop_Down)
    for (const element of dropdownResults) {
        const textContent = await element.textContent();
        console.log(textContent)
        if (textContent === testdata.Attachment_Document) {
            await element.hover()
            await element.click()
            console.log(`selected Document Attachmet Typed : `+ testdata.Attachment_Document );
            break;
        }
    }
} else if (bankNameCreated === "Random") {
    const dropdownResults = await fixture.page.$$(payment_HoldandRelease_Objects.Releasable_Deductions.Select_Drop_Down); 
    const randomIndex = Math.floor(Math.random() * dropdownResults.length);
    console.error(`Listed on Hold Type : ${randomIndex}`);

    const selectRandomCurrencyElement = dropdownResults[randomIndex];
    const selectRandomCurrency = await selectRandomCurrencyElement.textContent();
    console.error(`Document Type Description: ${selectRandomCurrency}`);

    for (const element of dropdownResults) {
        const textContent = await element.textContent();
        if (textContent === selectRandomCurrency) {
            await element.click();
            console.log(`Selected Hold Type : ${selectRandomCurrency}`);
            break;
        }
      }
    }
});

When('User can able to declared on Hold Value on Releasable Deductions', async function () {
  
  await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.Hold_Value)
  await fixture.page.fill(payment_HoldandRelease_Objects.Releasable_Deductions.Hold_Value, '1')

});

When('User can able to document attachment on HDR - Releasable Deductions', async function () {
  
  let bankNameCreated = 'Manual'
  await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Attachment_Icon_Job)
  await fixture.page.locator(payment_HoldandRelease_Objects.Document_attachment.Input).setInputFiles("src/main/attachement/EIP_Logo.png");
  await fixture.page.waitForTimeout(2000)
  await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Document_type)
  if (bankNameCreated === "Manual") {
    const dropdownResults = await fixture.page.$$(payment_HoldandRelease_Objects.Document_attachment.select_document_type);
    for (const element of dropdownResults) {
        const textContent = await element.textContent();
        console.log(textContent)
        if (textContent === testdata.Attachment_Document) {
            await element.hover()
            await element.click()
            console.log(`selected Document Attachmet Typed : `+ testdata.Attachment_Document );
            break;
        }
    }
} else if (bankNameCreated === "Random") {
    const dropdownResults = await fixture.page.$$(payment_HoldandRelease_Objects.Document_attachment.select_document_type); 
    const randomIndex = Math.floor(Math.random() * dropdownResults.length);
    console.error(`Listed on Document Attachment Type : ${randomIndex}`);

    const selectRandomCurrencyElement = dropdownResults[randomIndex];
    const selectRandomCurrency = await selectRandomCurrencyElement.textContent();
    console.error(`Document Type Description: ${selectRandomCurrency}`);

    for (const element of dropdownResults) {
        const textContent = await element.textContent();
        if (textContent === selectRandomCurrency) {
            await element.click();
            console.log(`Selected Document Attachmet Typed: ${selectRandomCurrency}`);
            break;
        }
    }
  }

  await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Upload)
  await fixture.page.waitForTimeout(5000)
  console.log (await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Header))
  console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Body))
  await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Ok)

});
When('User can able to click on submit icon', async function () {
  await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.submit)
});

When('User can able to Select on HDR - Category for HDR-Releasable Deductions', async function () {
 
await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.clear)
await fixture.page.click(payment_HoldandRelease_Objects.Creation.HDR_Releaseable_Deductions)

});

When('User can able to Select on HDR - Category for HDR-Job', async function () {
 
  await fixture.page.waitForLoadState()
  await fixture.page.waitForTimeout(2000)
  const clear =  fixture.page.locator(payment_HoldandRelease_Objects.Releasable_Deductions.clear_Approve)
  await clear.click()
  console.log('Category : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.HDR_Job))
  await fixture.page.click(payment_HoldandRelease_Objects.Creation.HDR_Job)
  
  });

Given('User can able to Login Function on HQ-SSC Scrutinizer HDR-Releasable Deductions cancel', async function () {
  let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    try {
      const query_document = databasequrey.Query.Hold_and_Release_Cancel ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log(' Logged-In User : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name))
    console.log(' Session Start Time : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login))
});

Given('User can able to Login Function on HDR-Releasable Deductions Rejected and Edit to Submit', async function () {
  let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    try {
      const query_document = databasequrey.Query.Hold_and_Release_Releasable_Deductions_Edit ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log(' Logged-In User : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name))
    console.log(' Session Start Time : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login))
});

When('User can able to declare on Request Number created for Advance search', async function () {
  
  await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)

});

Given('User can able to Login Function on HDR-Vendor Creation', async function () {
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
  try {
    const query_document = databasequrey.Query.Hold_And_Release_Vendor_Hold_Creation ;
    const data_connection = await sql.executeQuery('AWM', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  } catch (error) {
    console.log(error)
  }
  await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
  await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(5000);
  console.log(' Logged-In User : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name))
  console.log(' Session Start Time : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login))
});

When('User can able to select on type of Payment Hold - Hold on Vendor', async function () {

   const HDR_Vendor = fixture.page.locator(payment_HoldandRelease_Objects.Creation.HDR_Vendor)
   console.log (await HDR_Vendor.innerText())
    await HDR_Vendor.hover();
    await HDR_Vendor.click()
});

When('User can able to declared on Vendor code on cart for HDR - Vendor', async function () {

  let tlreg_vendor_code;
    try {
        const query_document = databasequrey.Query.Hold_And_Release_Vendor_Hold_Creation ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          tlreg_vendor_code = data_connection.recordset[0].TLREG_Vendor_Code;
            console.log('DB Vendor Code : ' + tlreg_vendor_code);
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }

    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Cart_Vendor)
    await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Cart_Vendor,tlreg_vendor_code)
    const a =  await fixture.page.$(payment_HoldandRelease_Objects.Creation.Cart_Vendor)
    a?.press("Backspace")
    await fixture.page.waitForTimeout(5000);
    a?.press("Delete")
    await fixture.page.waitForTimeout(5000);
    await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Cart_Vendor,tlreg_vendor_code)
    console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Selected))
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Selected)
});

When('User can able to Select on HDR - Category for HDR-Vendor', async function () {

  try {
    await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.clear_Approve)
  } catch (error) {
    await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.clear)
  }
  await fixture.page.click(payment_HoldandRelease_Objects.Creation.HDR_Vendor)

});

Given('User can able to Login on Release to Document creator', async function () {

  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
  try {
    const query_document = databasequrey.Query.Release_Document_Creation ;
    const data_connection = await sql.executeQuery('AWM', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  } catch (error) {
    console.log(error)
  }
  await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
  await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(3000);
  await fixture.page.waitForTimeout(3000);
  console.log('User successfully logged as : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name))
  console.log('Session Start Time : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login))

});

When('User can able to Click on Inprogress Tab', async function () {
  
  await fixture.page.waitForTimeout(10000)
  console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.InProgress))
  await fixture.page.click(payment_HoldandRelease_Objects.Creation.InProgress)
  

});

When('User can able to declared on Request Number on Advance search', async function () {
  
  await fixture.page.waitForTimeout(5000)
  const query_document = databasequrey.Query.Release_Document_Creation ;
  const data_connection = await sql.executeQuery('FAS', query_document);

  if (data_connection.recordset.length > 0) {
          
   const TVPH_VPH_Number = data_connection.recordset[0].TVPH_VPH_Number;
      console.log('Hold and Release Number : ' + TVPH_VPH_Number);
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
      await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Number, TVPH_VPH_Number )
  } else {
      console.log('No data found in the result set');
  }
});

When('User can able to declared on Request Number on Advance search for Approval', async function () {
  
  await fixture.page.waitForTimeout(5000)
  const query_document = databasequrey.Query.Rlease_Document_Approval ;
  const data_connection = await sql.executeQuery('FAS', query_document);

  if (data_connection.recordset.length > 0) {
          
   const TVPH_VPH_Number = data_connection.recordset[0].TVPH_VPH_Number;
      console.log('Hold and Release Number : ' + TVPH_VPH_Number);
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
      await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Number, TVPH_VPH_Number )
  } else {
      console.log('No data found in the result set');
  }
});

When('User can able to declared on Request Number on Advance search for Approval Releasable Deducation', async function () {
  
  await fixture.page.waitForTimeout(5000)
  const query_document = databasequrey.Query.Releasable_Deduction_Approval ;
  const data_connection = await sql.executeQuery('FAS', query_document);

  if (data_connection.recordset.length > 0) {
          
   const TVPH_VPH_Number = data_connection.recordset[0].TLNDR_Request_Number;
      console.log('Hold and Release Number : ' + TVPH_VPH_Number);
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
      await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Number, TVPH_VPH_Number )
  } else {
      console.log('No data found in the result set');
  }
});

When('User can able to Selected on Document Number', async function () {
 
  /*
  await fixture.page.waitForTimeout(4000)
  const No_Record = fixture.page.textContent(payment_HoldandRelease_Objects.Releasable_Deductions.No_Record)
  if (await No_Record === ' No records available. ') {
    console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Releasable_Deductions.No_Record))
    await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.Navigation_Workbench)
    console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Releasable_Deductions.Workbench))
    await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.Workbench)
  } else {
    await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.check_Box)
  } */

    await fixture.page.waitForTimeout(4000)
    try {
      const noRecordElement = await fixture.page.waitForSelector(
        payment_HoldandRelease_Objects.Releasable_Deductions.No_Record,
        { state: 'visible', timeout: 30000 }
      );
      const noRecordText = await noRecordElement.textContent();
      if (noRecordText?.trim() === 'No records available.') {
        console.log(noRecordText);
        await fixture.page.hover(payment_HoldandRelease_Objects.Releasable_Deductions.Navigation_Workbench);
        await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.Navigation_Workbench);
        console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Releasable_Deductions.Workbench));
        await fixture.page.hover(payment_HoldandRelease_Objects.Releasable_Deductions.Workbench);
        await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.Workbench);
      } 
    } catch (error) {
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.check_Box);
    }
    

});

When('User can able to declared on Remark on Release to Document', async function () {
  
  
  const Remark = await fixture.page.locator(payment_HoldandRelease_Objects.Releasable_Deductions.Remark)
  await Remark.scrollIntoViewIfNeeded()
  await Remark.click()
  await fixture.page.fill(payment_HoldandRelease_Objects.Releasable_Deductions.Remark,testdata.Remarks)

});

When('User can able to click on Release icon', async function () {
  
  // await fixture.page.hover(payment_HoldandRelease_Objects.Releasable_Deductions.Mouse_Hover)
  await fixture.page.waitForTimeout(2000)
  const release = fixture.page.locator(payment_HoldandRelease_Objects.Releasable_Deductions.Release)
  await release.hover()
  await release.scrollIntoViewIfNeeded()
  await release.click()

});

When('User can able to declare on Release Amount', async function () {
  
await fixture.page.waitForTimeout(2000);

const release = fixture.page.locator(payment_HoldandRelease_Objects.Releasable_Deductions.Release_Amount);
await release.waitFor({ state: 'visible', timeout: 10000 });
await release.fill(''); 
await fixture.page.keyboard.type('1');


});

When('User can able to Releasable Deduction Submit', async function () {
  
  await fixture.page.waitForTimeout(2000)
  const release = fixture.page.locator(payment_HoldandRelease_Objects.Releasable_Deductions.submit)
  await release.scrollIntoViewIfNeeded()
  await release.click()

});

When('User can able to handeled on Confirmation alert box', async function () {

  const yes = fixture.page.locator(payment_HoldandRelease_Objects.Creation.Yes)
  if (await yes.isVisible()) {
    console.log (await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Header))
    console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Body))
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Yes)
  } else {
    console.log("Confirmation Alert Box Not Present")
  }
 
});

When('User can able to handeled on Success alert box', async function () {

  await fixture.page.waitForTimeout(3000)
  const ok = fixture.page.locator(payment_HoldandRelease_Objects.Advance_search.Ok)
  if (await ok.isVisible()) {
    console.log (await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Header))
    console.log(await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Body))
    await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Ok)
  } else {
    await fixture.page.click(payment_HoldandRelease_Objects.Workbench.Ok)
  }

});

When('User can able to verify on DS code for against Release document Number', async function () {
  let TVPH_DS_Code;
  try {
      const query_document = "select top 1 TVPH_DS_Code from eip40fin.acp.FAS_T_Vendor_Payment_Hold order by TVPH_Updated_On desc ";
      const data_connection = await sql.executeQuery('FAS', query_document);
      
      if (data_connection.recordset.length > 0) {
          
        TVPH_DS_Code = data_connection.recordset[0].TVPH_DS_Code;
          console.log('DS Code : ' + TVPH_DS_Code);
      } else {
          console.log('No data found in the result set');
      }
  } catch (error) {
      console.log('Database connection error: ', error);
  }
});

Then('User can able to sign out on Release', async function () {
  await fixture.page.waitForTimeout(3000)
  await fixture.page.click(payment_HoldandRelease_Objects.signout.Home)
  await fixture.page.click(payment_HoldandRelease_Objects.signout.signout_dropdown)
  await fixture.page.click(payment_HoldandRelease_Objects.signout.signout)
  console.log('Signout')
});

Given('User can able to Login for Approval to Release Document', async function () {
  let Login_User_Name;

  await fixture.page.goto(testdata.Environment)
  const query_document = databasequrey.Query.Rlease_Document_Approval ;
  const data_connection = await sql.executeQuery('FAS', query_document);
  const VPH_Number = await data_connection.recordset[0].TVPH_VPH_Number;
  console.log('Hold and Release Number pending to Approve : ' + VPH_Number)
  const query = `
  SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
  INNER JOIN EIP40AWM.ACS.ACS_M_Users
  ON MUSER_USER_ID = TDF_RECEIVER_UID
  WHERE TDF_Document_Reference_No = '${VPH_Number}'
  AND TDF_ISActive = 'Y'  `;
  const data = await sql.executeQuery('AWM', query);
  Login_User_Name = await data.recordset[0].MUSER_Login_Name;
  console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
  await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser)
  await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(5000);
  console.log('Loging User Name : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name))
  console.log('User Login Time : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login))
  
});

Given('User can able to Login for Approval to Releasable Deduction Release Document', async function () {
  let Login_User_Name;
  await fixture.page.goto(testdata.Environment)
  const query_document = databasequrey.Query.Releasable_Deduction_Approval ;
  const data_connection = await sql.executeQuery('FAS', query_document);
  const VPH_Number = await data_connection.recordset[0].TLNDR_Request_Number;
  console.log('Hold and Release Number pending to Approve : ' + VPH_Number)
  const query = `
  SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
  INNER JOIN EIP40AWM.ACS.ACS_M_Users
  ON MUSER_USER_ID = TDF_RECEIVER_UID
  WHERE TDF_Document_Reference_No = '${VPH_Number}'
  AND TDF_ISActive = 'Y'  `;
  const data = await sql.executeQuery('AWM', query);
  Login_User_Name = await data.recordset[0].MUSER_Login_Name;
  console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
  await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser)
  await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(5000);
  console.log('Loging User Name : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name))
  console.log('User Login Time : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login))

});

When('User can able to select on request type to Release', async function () {

  const enable = fixture.page.locator(payment_HoldandRelease_Objects.Advance_search.Request_Type)
  if (await enable.isEnabled()) {    
    await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.clear)
    await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Type,'Release')
    console.log('Selected Request Type : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Creation.Selected))
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Selected)
  } else {
    console.log("Hold not having Access");
  }

});

When('User can able to click on Approve icon', async function () {
  
  const enable = fixture.page.locator(payment_HoldandRelease_Objects.Advance_search.Approval)
  if (await enable.isVisible()) {
    await fixture.page.hover(payment_HoldandRelease_Objects.Advance_search.Approval)
    await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Approval)
  } else {
    await fixture.page.click(payment_HoldandRelease_Objects.Workbench.FAS)
    await fixture.page.click(payment_HoldandRelease_Objects.Workbench.HRJ)
    await fixture.page.click(payment_HoldandRelease_Objects.Workbench.Filter)
    await fixture.page.waitForTimeout(2000)
    const query_document = databasequrey.Query.Rlease_Document_Approval ;
    const data_connection = await sql.executeQuery('FAS', query_document);  
    if (data_connection.recordset.length > 0) {            
     const TVPH_VPH_Number = data_connection.recordset[0].TVPH_VPH_Number;
        console.log('Hold and Release Number : ' + TVPH_VPH_Number);
        await fixture.page.click(payment_HoldandRelease_Objects.Workbench.Document_No)
        await fixture.page.fill(payment_HoldandRelease_Objects.Workbench.Document_No, TVPH_VPH_Number )
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.hover(payment_HoldandRelease_Objects.Workbench.Roll)
    await fixture.page.click(payment_HoldandRelease_Objects.Workbench.Approval)
  }


});

When('User can able to selected on Category on HDR - Vendor', async function () {

  await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Category_clear)
  console.log('Category : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Advance_search.Vendor));
  await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Vendor)
});

Given('User can able to Login Function on HDR-Vendor Rejected and Edit to Create', async function () {
  let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    try {
      const query_document = databasequrey.Query.Vendor_Hold_Cancel ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name)
    const Login_time = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login)
    console.log(' Logged-In User : ' + user)
    console.log(' Session Start Time : ' + Login_time)    
});

When('User can able to selected on Advance search in Category HDR - Job', async function () {

  await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Category_clear)
  console.log('Category : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Advance_search.Job));
  await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Job)
});

Given('User can able to Login Function on HDR-Job Cancel', async function () {
  let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    try {
      const query_document = databasequrey.Query.Hold_and_Release_Job_Cancel ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name)
    const Login_time = await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login)
    console.log(' Logged-In User : ' + user)
    console.log(' Session Start Time : ' + Login_time)    
});

When('User can able to click on All tab for Hold and Release', async function () {
  await fixture.page.waitForTimeout(3000)
  await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
  console.log('Tab : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Advance_search.All_Tab));
  await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.All_Tab)
});

When('User can able to declare on Request Number for Releasable Deductions for Hold', async function () {
       
  const query_document = databasequrey.Query.Hold_and_Release_Trace_Releaseable_Deduction ;
  const data_connection = await sql.executeQuery('FAS', query_document);

  if (data_connection.recordset.length > 0) {          
   const TVPH_VPH_Number = data_connection.recordset[0].TLRAB_LR_Number;
      console.log('Hold and Release Number : ' + TVPH_VPH_Number);
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
      await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Number, TVPH_VPH_Number )
  } else {
      console.log('No data found in the result set');
  }
  
});

Given('User can able to Login Function on HQ-SSC Scrutinizer HDR-Releasable Deductions', async function () {
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Hold_and_Release_Trace_Releaseable_Deduction ;
    const data_connection = await sql_Time_High.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)    
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log(' Logged-In User : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name))
    console.log(' Session Start Time : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login))
});

When('User can able to Select on HDR - Category for HDR-Releasable Deductions All Tab', async function () {
 
  await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.clear_All_Tab_Document)
  await fixture.page.click(payment_HoldandRelease_Objects.Creation.HDR_Releaseable_Deductions)
  
  });

  When('User can able to click on Document Attachment icon', async function () {

    await fixture.page.hover(payment_HoldandRelease_Objects.Advance_search.Roll)
    await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Document_Attachment_View)
  
  });
  When('User can able to close on Document Attachment alert box', async function () {
  
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(8000)
    const Alter = await fixture.page.$(payment_HoldandRelease_Objects.Document_attachment.Document_Attachment_Ok)
    if (await Alter?.isVisible()) {
      await Alter?.click()
    } else {
      console.log('Document not Present')
    }
    await fixture.page.click(payment_HoldandRelease_Objects.Document_attachment.Document_attachment_close)
  
  });

  When('User can able to click on Deduction Details icon', async function () {
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(3000)
    await fixture.page.hover(payment_HoldandRelease_Objects.Releasable_Deductions.Info_Icon_Releasable_Deduction)  
  });

  When('User can able to Verify Deduction Details Amount', async function () {  

    await fixture.page.waitForLoadState()
    const Header = await fixture.page.$$(payment_HoldandRelease_Objects.Releasable_Deductions.Releasable_Deductions_Header);
    const Details = await fixture.page.$$(payment_HoldandRelease_Objects.Releasable_Deductions.Releasable_Deductions_Details);
    
    if (Header.length !== Details.length) {
        console.warn("Header and Details arrays have mismatched lengths!");
    }
    
    console.log("Formatted Console Output:");
    for (let i = 0; i < Math.min(Header.length, Details.length); i++) {
        const headerText = await Header[i].textContent();
        const detailText = await Details[i].textContent();
        console.log(`${headerText?.trim()}: ${detailText?.trim()}`);
    }
  
  });

  Given('User can able to Login on Release to Job creator', async function () {
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    try {
      const query_document = databasequrey.Query.Release_Job_Creation ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log(' Logged-In User : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name))
    console.log(' Session Start Time : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login))
  });

  When('User can able to selected on Hold and Release Advance Search in Category for Job', async function () {

    const visiable  = fixture.page.locator(payment_HoldandRelease_Objects.Releasable_Deductions.Category)  
    if (await visiable.isEnabled()) {

      await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.Category)
      await fixture.page.keyboard.press('Control')
      
      await fixture.page.waitForTimeout(3000)
      console.log('Category : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Advance_search.Job));
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Job)

    } else {

      await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.clear_Approve)
      await fixture.page.waitForTimeout(3000)
      console.log('Category : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Advance_search.Job));
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Job)

    }

  });

  When('User can able to selected on Hold and Release Advance Search in Category for Releasable Deductions', async function () {

    const visiable  = fixture.page.locator(payment_HoldandRelease_Objects.Releasable_Deductions.Category)  
    if (await visiable.isEnabled()) {

      await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.clear_Approve)
      await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.Category)
      await fixture.page.keyboard.press('Control')
      
      await fixture.page.waitForTimeout(3000)
      console.log('Category : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Advance_search.Releasable_Deducation));
      await fixture.page.hover(payment_HoldandRelease_Objects.Advance_search.Releasable_Deducation)
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Releasable_Deducation)

    } else {

      await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.clear_Approve)
      await fixture.page.waitForTimeout(3000)
      console.log('Category : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Advance_search.Releasable_Deducation));
      await fixture.page.hover(payment_HoldandRelease_Objects.Advance_search.Releasable_Deducation)
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Releasable_Deducation)

    }

  });


  When('User can able to declared on Advance search in Request Number', async function () {

    await fixture.page.waitForTimeout(5000)
    const query_document = databasequrey.Query.Release_Job_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
  
    if (data_connection.recordset.length > 0) {
            
     const TVPH_VPH_Number = data_connection.recordset[0].TVPH_VPH_Number;
        console.log('Hold and Release Number : ' + TVPH_VPH_Number);
        await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
        await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Number, TVPH_VPH_Number )
    } else {
        console.log('No data found in the result set');
    }
  });

  When('User can able to declared on Advance search in Request Number Vendor Release', async function () {
    await fixture.page.waitForTimeout(5000)
    const query_document = databasequrey.Query.Release_Vendor_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
  
    if (data_connection.recordset.length > 0) {
            
     const TVPH_VPH_Number = data_connection.recordset[0].TVPH_VPH_Number;
        console.log('Hold and Release Number : ' + TVPH_VPH_Number);
        await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
        await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Number, TVPH_VPH_Number )
    } else {
        console.log('No data found in the result set');
    }
  });

  When('User can able to declared on Advance search in Request Number Releasable Deduction Release', async function () {
    await fixture.page.waitForTimeout(5000)
    const query_document = databasequrey.Query.Release_Releaseable_Deduction ;
    const data_connection = await sql.executeQuery('FAS', query_document);
  
    if (data_connection.recordset.length > 0) {            
        const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
        console.log('Hold and Release Number : ' + TLREG_LR_Number);
        await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Request_Number)
        await fixture.page.fill(payment_HoldandRelease_Objects.Advance_search.Request_Number, TLREG_LR_Number )
    } else {
        console.log('No data found in the result set');
    }
  });

  When('User can able to click on Search icon', async function () {
    await fixture.page.waitForTimeout(5000)
    await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Search)
  });

  When('User can able to declared on Remark on Release to Job', async function () {
  
  await fixture.page.waitForTimeout(3000)
  const enable = fixture.page.locator(payment_HoldandRelease_Objects.Creation.Remark)
  if (await enable.isEnabled()) {
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Remark)
    await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Remark,testdata.Remarks)
    try {
      await fixture.page.click(payment_HoldandRelease_Objects.Creation.Yes)
    } catch (error) {
      console.log("Alert is not present");      
    }
  } else {
    await fixture.page.click(payment_HoldandRelease_Objects.Creation.Rejection_Remarks)
    await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Rejection_Remarks,testdata.Remarks)
  }
  
  });

  Given('User can able to Login on Release to Vendor creator', async function () {
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    try {
      const query_document = databasequrey.Query.Release_Vendor_Creation ;
      const data_connection = await sql.executeQuery('AWM', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log(' Logged-In User : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name))
    console.log(' Session Start Time : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login))
  });

   Given('User can able to Login on Release to Releasable Deduction creator', async function () {
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    try {
      const query_document = databasequrey.Query.Release_Releaseable_Deduction ;
      const data_connection = await sql.executeQuery('AWM', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Otheruser);
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(payment_HoldandRelease_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(payment_HoldandRelease_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log(' Logged-In User : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.User_Name))
    console.log(' Session Start Time : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.LoginPage.Time_User_Login))
  });

  When('User can able to selected on Hold and Release Advance Search in Category for Vendor', async function () {

    const visiable  = fixture.page.locator(payment_HoldandRelease_Objects.Releasable_Deductions.clear_Approve).isVisible()
  
    if (await visiable) {
      await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.clear_Approve)
      console.log('Category : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Advance_search.Vendor));
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Vendor)
    } else {
      await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.Category)
      console.log('Category : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Advance_search.Vendor));
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Vendor)
    }

  });

  When('User can able to selected on Hold and Release Advance Search in Category for Releasable Deduction', async function () {

    const visiable  = fixture.page.locator(payment_HoldandRelease_Objects.Releasable_Deductions.clear_Approve).isVisible()
  
    if (await visiable) {
      await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.clear_Approve)
      console.log('Category : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Advance_search.Releasable_Deducation));
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Releasable_Deducation)
    } else {
      try {
        await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.clear)
      } catch (error) {
        console.log('');
        
      }
      await fixture.page.click(payment_HoldandRelease_Objects.Releasable_Deductions.Category)
      console.log('Category : ' + await fixture.page.textContent(payment_HoldandRelease_Objects.Advance_search.Releasable_Deducation));
      await fixture.page.click(payment_HoldandRelease_Objects.Advance_search.Releasable_Deducation)
    }

  });

  When('User can able to click on Reject icon', async function () {
  
    const enable = fixture.page.locator(payment_HoldandRelease_Objects.Advance_search.Approval)
    if (await enable.isVisible()) {
      await fixture.page.hover(payment_HoldandRelease_Objects.Creation.Rejection)
      await fixture.page.click(payment_HoldandRelease_Objects.Creation.Rejection)
    } else {
      await fixture.page.click(payment_HoldandRelease_Objects.Workbench.FAS)
      await fixture.page.click(payment_HoldandRelease_Objects.Workbench.HRJ)
      await fixture.page.click(payment_HoldandRelease_Objects.Workbench.Filter)
      await fixture.page.waitForTimeout(2000)
      const query_document = databasequrey.Query.Rlease_Document_Approval ;
      const data_connection = await sql.executeQuery('FAS', query_document);  
      if (data_connection.recordset.length > 0) {            
       const TVPH_VPH_Number = data_connection.recordset[0].TVPH_VPH_Number;
          console.log('Hold and Release Number : ' + TVPH_VPH_Number);
          await fixture.page.click(payment_HoldandRelease_Objects.Workbench.Document_No)
          await fixture.page.fill(payment_HoldandRelease_Objects.Workbench.Document_No, TVPH_VPH_Number )
      } else {
          console.log('No data found in the result set');
      }
      await fixture.page.hover(payment_HoldandRelease_Objects.Workbench.Roll)
      await fixture.page.click(payment_HoldandRelease_Objects.Workbench.Rejected)
    }
   
  });

  When('User can able to declared on Remark on Release to Vendor', async function () {
    
    const enable = fixture.page.locator(payment_HoldandRelease_Objects.Creation.Remark)
    if (await enable.isVisible()) {
      await fixture.page.click(payment_HoldandRelease_Objects.Creation.Remark)
      await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Remark,testdata.Remarks)
      try {
        await fixture.page.click(payment_HoldandRelease_Objects.Creation.Yes)
      } catch (error) {
        console.log("Alert is not present");
        
      }
    } else {
      await fixture.page.click(payment_HoldandRelease_Objects.Creation.Rejection_Remarks)
      await fixture.page.fill(payment_HoldandRelease_Objects.Creation.Rejection_Remarks,testdata.Remarks)
    }
  });