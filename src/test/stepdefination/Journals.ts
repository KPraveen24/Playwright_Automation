import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { fixture } from "../hooks/Pagefixture";
import { common_methods } from "../base/Baseclass";
import * as testdata from "../../main/testdata/testdata.json";
import * as sql from "../../main/database/database";
import { databasequrey } from "../../main/database/databasequrey";
import Journals_Objects from "../Locater/Journals object";
import { error } from "node:console";

setDefaultTimeout(150000);

const Base = new common_methods(fixture.page)
let Invoice_Number: string | null;

Given('User can able to Loging Function for Journals Creation in HQ-IC Accounts - Creator', async function () {
   
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
      const query_document = databasequrey.Query.Journal_Creation ;
      const data_connection = await sql.executeQuery('AWM', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Journals_Objects.Function.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Journals_Objects.LoginPage.Otheruser))
    await fixture.page.click(Journals_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Journals_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Journals_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Journals_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = await fixture.page.textContent(Journals_Objects.LoginPage.User_Name)
    const Login_time = await fixture.page.textContent(Journals_Objects.LoginPage.Time_User_Login)
    console.log(' Logged-In User : ' + user)
    console.log(' Session Start Time : ' + Login_time)

});

Given('User can able to Loging Function for Journals Creation FSI in HQ-IC Accounts - Creator', async function () {
   
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
  try {
    const query_document = databasequrey.Query.Journals_FSI_Creator ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  } catch (error) {
    console.log(error)
  }
  console.error('Automation Testing Application : '+ await fixture.page.textContent(Journals_Objects.Function.EIP))
  console.error('User Login On : ' +await fixture.page.textContent(Journals_Objects.LoginPage.Otheruser))
  await fixture.page.click(Journals_Objects.LoginPage.Otheruser);
  await fixture.page.fill(Journals_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(Journals_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(Journals_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(5000);
  const user = await fixture.page.textContent(Journals_Objects.LoginPage.User_Name)
  const Login_time = await fixture.page.textContent(Journals_Objects.LoginPage.Time_User_Login)
  console.log(' Logged-In User : ' + user)
  console.log(' Session Start Time : ' + Login_time)

});

  When('User can able to click on Advance Search icon', async function () {
    await fixture.page.click(Journals_Objects.Function.Advance_Search)
  });

  When('User can able to select on Document Type', async function () {

    await fixture.page.click(Journals_Objects.Function.Advance_Document_Type)
    console.log ('Selected Invoice Type : ' + await fixture.page.textContent(Journals_Objects.Function.Select_Document_Type))
    await fixture.page.click(Journals_Objects.Function.Select_Document_Type)

  });

  When('User can able to passing on latest created order number on purchase order', async function () {

    await fixture.page.click(Journals_Objects.Function.Advance_Search_Document_Number)
    const query_document = databasequrey.Query.Journal_Creation ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
            console.log('DB EBR Number : ' + TLREG_LR_Number);

            await fixture.page.fill(Journals_Objects.Function.Advance_Search_Document_Number,TLREG_LR_Number)
        } else {
            console.log('No data found in the result set');
        }
  });

  When('User can able to select on Supplier', async function () {
    await fixture.page.click(Journals_Objects.Function.Advance_Invoice_Reg_Type)
    await fixture.page.fill(Journals_Objects.Function.Advance_Invoice_Reg_Type,'Supplier')
    console.log(await fixture.page.textContent(Journals_Objects.Function.Select_Document_Type));
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Journals_Objects.Function.Select_Document_Type)

  });

  When('User can able to click on search icon', async function () {
    await fixture.page.click(Journals_Objects.Function.Advance_Search_Search)
  });

  When('User can able to verify on Invoice or Order Number', async function () {
    await fixture.page.waitForTimeout(3000)
    console.log( Invoice_Number = await fixture.page.innerText(Journals_Objects.Function.WO_No))
  });

  When('User can able to click on Journalize icon', async function () {
    await fixture.page.hover(Journals_Objects.Function.WO_No)
    await fixture.page.click(Journals_Objects.Function.Edit)
    await fixture.page.waitForTimeout(3000)

    if (await fixture.page.locator(Journals_Objects.Function.Yes_Button).isVisible()) {
      try {
        console.log(await fixture.page.textContent(Journals_Objects.Function.Header))
        console.log(await fixture.page.textContent(Journals_Objects.Function.Details))
        await fixture.page.click(Journals_Objects.Function.Yes_Button)
      } catch (error) {
        console.log('Vendor Popup Not Present')
      }
      
    } else {
      console.log('Vendor Popup Not Present')
    }

  });

  When('User can able to verify on Vendor Details', async function () {
    console.log('')
  });

  When('User can able to verify on Order Details', async function () {
    console.log('')
  });
 When('User can able to verify on Registration Details', async function () {

  console.error('Registration Details');
  /* await fixture.page.evaluate((selector) => {
      const element = document.querySelector(selector);
      if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
  }, Journals_Objects.Function.Balance_Move); 

  const size = (await fixture.page.$$(Journals_Objects.Function.Journals_Details_Payment_Details)).length;

  for (let i = 0; i < size; i++) {
      const headerOrder = await fixture.page.textContent(Journals_Objects.Function.Journals_Details_Payment_Header + `:nth-child(${i + 1})`);
      const detailsOrder = await fixture.page.textContent(Journals_Objects.Function.Journals_Details_Payment_Details + `:nth-child(${i + 1})`);

      console.log(`${headerOrder} --- ${detailsOrder}`);
  }*/


  });

  When('User can able to click on Approval', async function () {
    await fixture.page.click(Journals_Objects.Function.Approve)
  });

  When('User can able to Journals confirmation and scccess alert box handled', async function () {
    try {
      console.log(await fixture.page.textContent(Journals_Objects.Function.Header))
      console.log(await fixture.page.textContent(Journals_Objects.Function.Details))
      await fixture.page.click(Journals_Objects.Function.Yes_Button)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.waitForTimeout(3000)
    try {
      console.log(await fixture.page.textContent(Journals_Objects.Function.Header))
      console.log(await fixture.page.textContent(Journals_Objects.Function.Details))
      await fixture.page.click(Journals_Objects.Function.OK_Button)
    } catch (error) {
      console.log(error)
    }
  });

  When('User can able to verify on Database for Jounals', async function () {

        const query_document = `select TLREG_DS_Code  from eip40fin.acp.fas_t_ledger_register where tlreg_lr_number = '${Invoice_Number}'` ;
        console.log(query_document)
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          const TLREG_DS_Code = data_connection.recordset[0].TLREG_DS_Code;
            console.log('DB EBR Number : ' + TLREG_DS_Code);
        } else {
            console.log('No data found in the result set');
        }
  });

  When('User can able to click on Reject icon for Journal', async function () {
    await fixture.page.click(Journals_Objects.Function.Rejected)
  });

  When('User can able to click on Reject icon for FSI Journal', async function () {
  await fixture.page.click(Journals_Objects.Function.Rejected_FSI)
  });

  When('User can able to Rejection Journals for Reason', async function () {

  await fixture.page.waitForTimeout(1000);

    const headerText = await fixture.page.textContent(Journals_Objects.Function.Header);
    console.error('Alert : ' + headerText);

    const detailsText = await fixture.page.textContent(Journals_Objects.Function.Details);
    console.error('Alert : ' + detailsText);


    await fixture.page.waitForSelector(Journals_Objects.Function.Rejection_Remark_List, { state: 'visible' });
    await fixture.page.click(Journals_Objects.Function.Rejection_Remark_List);
    await fixture.page.waitForTimeout(2000);

    const dropdownElements = await fixture.page.$$(Journals_Objects.Function.Selected_DropDown);
    const randomIndex = Math.floor(Math.random() * dropdownElements.length);
    console.error('Journals Rejection Reason List count : ' + randomIndex);

    const randomBranchName = await dropdownElements[randomIndex].textContent();
    console.error('Journals Rejection Reason Description : ' + randomBranchName);

    for (const element of dropdownElements) {
        const text = await element.textContent();
        if (text === randomBranchName) {
            await element.click();
            console.log('Selected Journals Rejection Reason : ' + randomBranchName);
            break;
        }
    }
    try {
      await fixture.page.waitForTimeout(2000);
      await fixture.page.click(Journals_Objects.Function.Details);
      await fixture.page.waitForTimeout(3000);
      await fixture.page.click(Journals_Objects.Function.Remarks);
      await fixture.page.fill(Journals_Objects.Function.Remarks, testdata.Remarks);  
    } catch (error) {
      console.log(error)
    }

});

When('User can able to select on Subcontractor', async function () {
  await fixture.page.click(Journals_Objects.Function.Advance_Invoice_Reg_Type)
  await fixture.page.fill(Journals_Objects.Function.Advance_Invoice_Reg_Type,'Sub Contractor')
  console.log(await fixture.page.textContent(Journals_Objects.Function.Select_Document_Type));  
  await fixture.page.waitForTimeout(2000)
  await fixture.page.click(Journals_Objects.Function.Select_Document_Type)

  });

When('User can able to passing on latest created order number', async function () {

  await fixture.page.click(Journals_Objects.Function.Advance_Search_Document_Number)
  const query_document = databasequrey.Query.Journals_FSI_Creator ;
  const data_connection = await sql.executeQuery('FAS', query_document);
      
      if (data_connection.recordset.length > 0) {
          
        const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
          console.log('DB EBR Number : ' + TLREG_LR_Number);

          await fixture.page.fill(Journals_Objects.Function.Advance_Search_Document_Number,TLREG_LR_Number)
      } else {
          console.log('No data found in the result set');
      }
  });

  When('User can able to verified on Journals Header for Journal Details', async function () {

    await fixture.page.waitForTimeout(3000)
    const toright = fixture.page.locator(Journals_Objects.Function.Title_Journals_Details)
    await toright.scrollIntoViewIfNeeded();
    console.log( Invoice_Number = await fixture.page.textContent(Journals_Objects.Function.Title_Journals_Details))

  });

  When('User can able to verfiy on Purchase Journal Details', async function () {
    
   /* const vendorDetails = await fixture.page.$$(Journals_Objects.Function.Journals_Details_Payment_Header);
    const vendorDetailsHeader = await fixture.page.$$(Journals_Objects.Function.Details_Journals_Details);
    const size = vendorDetails.length;
    for (let i = 1; i < size; i++) {
        const webElement = vendorDetailsHeader[i];
        const webElement2 = vendorDetails[i];
        const text1 = await webElement.textContent();
        const text2 = await webElement2.textContent();
        console.log(`${text1}      :     ${text2}`);
    } */

        const headers = await fixture.page.$$(Journals_Objects.Function.Header_Journals_Details);
        const details = await fixture.page.$$(Journals_Objects.Function.Details_Journals_Details);
        
        // Ensure that the number of rows in headers and details are aligned
        const numRows = Math.min(headers.length, details.length);
        
        for (let i = 0; i < numRows; i++) {
            const headerElement = headers[i]; 
            const detailElement = details[i]; 
            const headerText = await headerElement.textContent();
            const detailText = await detailElement.textContent();
        
            // Format and print the result for the i-th row
            console.log(`Column ${i + 1}:`);
            console.log(`Header: ${headerText}`);
            console.log(`Details: ${detailText}`);
            console.log('----------------------------------');
        }
        await fixture.page.click(Journals_Objects.Function.Close_Button)  
  });

  When('User can able to verified on Journals Header for Rate Component Detail', async function () {
    await fixture.page.waitForTimeout(3000)
    const toright = fixture.page.locator(Journals_Objects.Function.Title_Rate_Componet_Details)
    await toright.scrollIntoViewIfNeeded()
    console.log( Invoice_Number = await fixture.page.textContent(Journals_Objects.Function.Title_Rate_Componet_Details))
  });

  When('User can able to verify on Rate Component Detail', async function () {
     
    const headers = await fixture.page.$$(Journals_Objects.Function.Header_Rate_Componet_Details); 
    const rows = await fixture.page.$$(Journals_Objects.Function.Details_Rate_Componet_Details); 
    
    const headerNames: string[] = [];
    let headerText;
    for (const headerElement of headers) {
      let headerText = await headerElement.textContent();
    }

    const rowsElement: string[] = [];
    let RowText;
    for (const rowsElement of rows) {
      let RowText = await rowsElement.textContent();
    }    
    console.log(`${headerText}: ${RowText}`);
    await fixture.page.click(Journals_Objects.Function.Close_Button)  
    
   });

   When('User can able to declare LR Number for Journal Approved', async function () {

    await fixture.page.click(Journals_Objects.Function.Advance_Search_Document_Number)
    const query_document = databasequrey.Query.Journal_Approved_Status
    const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {         
            const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
            console.log('DB EBR Number : ' + TLREG_LR_Number);
            await fixture.page.fill(Journals_Objects.Function.Advance_Search_Document_Number,TLREG_LR_Number)
        } else {
            console.log('No data found in the result set');
        }
  });

  When('User can able to declare LR Number FSI for Journal Approved', async function () {

    await fixture.page.click(Journals_Objects.Function.Advance_Search_Document_Number)
    const query_document = databasequrey.Query.Journal_Approved_Status_FSI
    const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {         
            const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
            console.log('DB EBR Number : ' + TLREG_LR_Number);
            await fixture.page.fill(Journals_Objects.Function.Advance_Search_Document_Number,TLREG_LR_Number)
        } else {
            console.log('No data found in the result set');
        }
  });

  When('User can able to click to view on Journalize Number', async function () {
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Journals_Objects.Function.Journalize_No)
  });

  When('User can able to click to view on LR Number for Journal Rejected EBR', async function () {
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Journals_Objects.Function.WO_No)
  });

  When('User can able to close on viewed on LR Number for Journal Rejected EBR', async function () {

    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(5000)
    const Scroll = fixture.page.locator(Journals_Objects.Function.Rejection_Reasons)
    await Scroll.scrollIntoViewIfNeeded()
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(5000)
    await fixture.page.click(Journals_Objects.Function.Close_Button)
});


  When('User can able to close on viewed on Journalize Number', async function () {

        await fixture.page.waitForLoadState()
        await fixture.page.waitForTimeout(5000)
        const Scroll = fixture.page.locator(Journals_Objects.Function.Purchase_Journal_Detail)
        await Scroll.scrollIntoViewIfNeeded()
        await fixture.page.waitForLoadState()
        await fixture.page.waitForTimeout(5000)
        await fixture.page.click(Journals_Objects.Function.Close_Button)
  });

  When('User can able to click on Approved for JV', async function () {

    console.log('Tab : ' + await fixture.page.textContent(Journals_Objects.Function.Approved_Tab))
    await fixture.page.click(Journals_Objects.Function.Approved_Tab)

  });

   When('User can able to Verify on grid in Invoice Registration Number is present JV', async function () {
      
      let TLREG_LR_Number
      const Number = await fixture.page.textContent(Journals_Objects.Function.WO_No)
      const query_document = databasequrey.Query.Journal_Approved_Status
      const data_connection = await sql.executeQuery('FAS', query_document);
    
      if (data_connection.recordset.length > 0) {
        
      TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('Backend Present LR Number : ' + TLREG_LR_Number);
  
      } else {
        console.log('No data found in the result set');
      }
  
      if (Number === TLREG_LR_Number) {
        console.log(`${Number} is equal to ${TLREG_LR_Number}`);
      } else {
          console.log(`${Number} is NOT equal to ${TLREG_LR_Number}`);
      }
    
    });

    When('User can able to Verify on grid in Invoice Registration Number is present JV Rejected', async function () {
      
      let TLREG_LR_Number
      const Number = await fixture.page.textContent(Journals_Objects.Function.WO_No)
      const query_document = databasequrey.Query.Journal_Rejected_Status
      const data_connection = await sql.executeQuery('FAS', query_document);
    
      if (data_connection.recordset.length > 0) {
        
      TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('Backend Present LR Number : ' + TLREG_LR_Number);
  
      } else {
        console.log('No data found in the result set');
      }
  
      if (Number === TLREG_LR_Number) {
        console.log(`${Number} is equal to ${TLREG_LR_Number}`);
      } else {
          console.log(`${Number} is NOT equal to ${TLREG_LR_Number}`);
      }
    
    });

    Given('User can able to Loging Function for Journals Rejected in HQ-IC Accounts - Creator', async function () {
          
        let Login_User_Name
        await fixture.page.goto(testdata.Environment)
        try {
          const query_document = databasequrey.Query.Journal_Rejected_Status ;
          const data_connection = await sql.executeQuery('AWM', query_document);
          Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
          console.log('Create User Login ID from Data Base : ' + Login_User_Name)
        } catch (error) {
          console.log(error)
        }
        console.error('Automation Testing Application : '+ await fixture.page.textContent(Journals_Objects.Function.EIP))
        console.error('User Login On : ' +await fixture.page.textContent(Journals_Objects.LoginPage.Otheruser))
        await fixture.page.click(Journals_Objects.LoginPage.Otheruser);
        await fixture.page.fill(Journals_Objects.LoginPage.Username, Login_User_Name)
        await fixture.page.fill(Journals_Objects.LoginPage.Password, testdata.Password)
        await fixture.page.click(Journals_Objects.LoginPage.Loginbutton);
        await fixture.page.waitForTimeout(5000);
        const user = await fixture.page.textContent(Journals_Objects.LoginPage.User_Name)
        const Login_time = await fixture.page.textContent(Journals_Objects.LoginPage.Time_User_Login)
        console.log(' Logged-In User : ' + user)
        console.log(' Session Start Time : ' + Login_time)

    });

    When('User can able to click on Rejected for JV', async function () {

      console.log('Tab : ' + await fixture.page.textContent(Journals_Objects.Function.Rejected_Tab));    
      await fixture.page.click(Journals_Objects.Function.Rejected_Tab)

    });

    When('User can able to click on All for JV', async function () {

      console.log('Tab : ' + await fixture.page.textContent(Journals_Objects.Function.All_Tab));    
      await fixture.page.click(Journals_Objects.Function.All_Tab)

    });

    When('User can able to declare LR Number for Journal Rejected', async function () {
      
      await fixture.page.click(Journals_Objects.Function.Advance_Search_Document_Number)
      const query_document = databasequrey.Query.Journal_Rejected_Status
      const data_connection = await sql.executeQuery('FAS', query_document);
          
        if (data_connection.recordset.length > 0) {         
            const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
            console.log('EBR Number : ' + TLREG_LR_Number);
            await fixture.page.fill(Journals_Objects.Function.Advance_Search_Document_Number,TLREG_LR_Number)
        } else {
            console.log('No data found in the result set');
        }
    });

    When('User can able to declare LR Number FSI for Journal Rejected', async function () {
      
      await fixture.page.click(Journals_Objects.Function.Advance_Search_Document_Number)
      const query_document = databasequrey.Query.Journal_Rejected_Status_FSI
      const data_connection = await sql.executeQuery('FAS', query_document);
          
        if (data_connection.recordset.length > 0) {         
            const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
            console.log('EBR Number : ' + TLREG_LR_Number);
            await fixture.page.fill(Journals_Objects.Function.Advance_Search_Document_Number,TLREG_LR_Number)
        } else {
            console.log('No data found in the result set');
        }
    });

    Given('User can able to Loging Function for Journals Approved in HQ-IC Accounts - Creator', async function () {
   
      let Login_User_Name
      await fixture.page.goto(testdata.Environment)
      try {
        const query_document = databasequrey.Query.Journal_Approved_Status_FSI ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
        console.log('Create User Login ID from Data Base : ' + Login_User_Name)
      } catch (error) {
        console.log(error)
      }
      console.error('Automation Testing Application : '+ await fixture.page.textContent(Journals_Objects.Function.EIP))
      console.error('User Login On : ' +await fixture.page.textContent(Journals_Objects.LoginPage.Otheruser))
      await fixture.page.click(Journals_Objects.LoginPage.Otheruser);
      await fixture.page.fill(Journals_Objects.LoginPage.Username, Login_User_Name)
      await fixture.page.fill(Journals_Objects.LoginPage.Password, testdata.Password)
      await fixture.page.click(Journals_Objects.LoginPage.Loginbutton);
      await fixture.page.waitForTimeout(5000);
      const user = await fixture.page.textContent(Journals_Objects.LoginPage.User_Name)
      const Login_time = await fixture.page.textContent(Journals_Objects.LoginPage.Time_User_Login)
      console.log(' Logged-In User : ' + user)
      console.log(' Session Start Time : ' + Login_time)
    
    });

    Given('User can able to Loging Function for Journals Rejected FSI in HQ-IC Accounts - Creator', async function () {
          
      let Login_User_Name
      await fixture.page.goto(testdata.Environment)
      try {
        const query_document = databasequrey.Query.Journal_Rejected_Status_FSI ;
        const data_connection = await sql.executeQuery('AWM', query_document);
        Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
        console.log('Create User Login ID from Data Base : ' + Login_User_Name)
      } catch (error) {
        console.log(error)
      }
      console.error('Automation Testing Application : '+ await fixture.page.textContent(Journals_Objects.Function.EIP))
      console.error('User Login On : ' +await fixture.page.textContent(Journals_Objects.LoginPage.Otheruser))
      await fixture.page.click(Journals_Objects.LoginPage.Otheruser);
      await fixture.page.fill(Journals_Objects.LoginPage.Username, Login_User_Name)
      await fixture.page.fill(Journals_Objects.LoginPage.Password, testdata.Password)
      await fixture.page.click(Journals_Objects.LoginPage.Loginbutton);
      await fixture.page.waitForTimeout(5000);
      const user = await fixture.page.textContent(Journals_Objects.LoginPage.User_Name)
      const Login_time = await fixture.page.textContent(Journals_Objects.LoginPage.Time_User_Login)
      console.log(' Logged-In User : ' + user)
      console.log(' Session Start Time : ' + Login_time)

  });

  