import { Given, setDefaultTimeout, Then, When } from "@cucumber/cucumber"; 
import * as testdata from "../../main/testdata/testdata.json";
import VAJ_PageObjects from '../Locater/VAJ_PageObjects';
import { common_methods } from '../base/Baseclass';
import { fixture } from "../hooks/Pagefixture";
import * as sql from "../../main/database/database";
import { databasequrey } from "../../main/database/databasequrey";

setDefaultTimeout(30000)
let Base: common_methods;

Given("Navigate to Test Enviroment", async () => {

  await fixture.page.goto(testdata.Environment) 
  Base = new common_methods(fixture.page)
});

Given(`Check whether the user able Navigate to landing Page`,async function (){
  
  let Login_User_Name;
  try {
  await fixture.page.click(VAJ_PageObjects.LoginPage.Otheruser);
  await fixture.page.fill(VAJ_PageObjects.LoginPage.Username, testdata.HQ_SSC_Scrutinizer)
  await fixture.page.fill(VAJ_PageObjects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VAJ_PageObjects.LoginPage.Login);
  await fixture.page.waitForTimeout(5000);
  console.log(' Logged-In User : ' + await fixture.page.textContent(VAJ_PageObjects.LoginPage.User_Name))
  console.log(' Session Start Time : ' + await fixture.page.textContent(VAJ_PageObjects.LoginPage.Time_User_Login))
  } catch (error) {
    console.log(error)
  } 
});

Then('Verify whether user able to click on Hamburger Icon', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.AccessMenu)
})

Then('User able to Click on Finance menu from the landing page', async () => {
    await fixture.page.click(VAJ_PageObjects.DashBoard.Finance)
})

Then('User able to Click on Accounts Payable sub menu from finance', async () => {
    await fixture.page.click(VAJ_PageObjects.DashBoard.Accounts_Payable)
})

Then('User able to Click on Invoice Process sub menu from accounts payable', async () => {
   await fixture.page.click(VAJ_PageObjects.DashBoard.Invoice_Process)
})

Then('User able to Click on Vendor Adjustment Journal  menu', async () => {
    await fixture.page.click(VAJ_PageObjects.DashBoard.Vendor_Adjustment_Journal)
    await fixture.page.waitForTimeout(3000)
})

Then('User able to Click on Refresh icon from vaj page', async () => {
  await fixture.page.waitForTimeout(3000)
  await fixture.page.click(VAJ_PageObjects.DashBoard.Refresh_icon)
  
})

Then('User able to Click on Create icon from vaj page', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Create_icon)
})

Then('User able to Click on Paid vs Payment icon from selection box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Paid_vs_Payment)
})

Then('User able to Fill on Accounting centre autocomplete box from invoice cart', async () => {
  // await fixture.page.pause()
  await fixture.page.waitForTimeout(7000)
  let TLREG_AC_Code
    const query_document = databasequrey.Query.VAJ_Creation_Paid_VS_Payable
    const data_connection = await sql.executeQuery('FAS', query_document);
    if (await data_connection.recordset.length > 0) {           
      TLREG_AC_Code = await data_connection.recordset[0].TLREG_AC_Code;
        console.log('Accounting Center form DB : ' + TLREG_AC_Code);
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(VAJ_PageObjects.DashBoard.Accounting_centre,TLREG_AC_Code)
  await fixture.page.waitForTimeout(2000)
 
})

Then('User able to  Click on Accounting centre name shown below from the autocomplete box', async () => {
   await fixture.page.click(VAJ_PageObjects.DashBoard.Center_name2)
   await fixture.page.waitForTimeout(1000)
   
})

Then('User able to Click on Vendor autocomplete box from invoce cart', async () => {
  // await fixture.page.pause()
  await fixture.page.click(VAJ_PageObjects.DashBoard.Vendor_box)
})

Then('User able to Fill on Vendor autocomplete box', async () => {
  // await fixture.page.waitForTimeout(3000)
  let TLREG_Vendor_Code
  try {
    const query_document = databasequrey.Query.VAJ_Creation_Paid_VS_Payable
    const data_connection = await sql.executeQuery('FAS', query_document);
    if (data_connection.recordset.length > 0) {           
      TLREG_Vendor_Code = data_connection.recordset[0].TLREG_Vendor_Code;
        console.log('Vendor Code Paid Vs Payable (EBR) : ' + TLREG_Vendor_Code);
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(VAJ_PageObjects.DashBoard.Vendor_box,TLREG_Vendor_Code)

  } catch (error) {
    console.log()
  }
  await fixture.page.waitForTimeout(1000)
  await fixture.page.keyboard.press('ArrowDown')
  
})

Then('User able to  Click on Vendor name shown below', async () => {
  await fixture.page.waitForTimeout(3000)
  await fixture.page.click(VAJ_PageObjects.DashBoard.Vendor_name)
})

Then('User able to Click on Document text box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Document_no)
})

Then('User able to Fill the name on Document text box', async () => {
/*
  let Paid_LR_Number
    const query_document = databasequrey.Query.VAJ_Creation_Paid_VS_Payable
    const data_connection = await sql.executeQuery('FAS', query_document);
    if (data_connection.recordset.length > 3) {           
      Paid_LR_Number = data_connection.recordset[3].Paid_LR_Number;
        console.log('DB Invoice Number (Paid): ' + Paid_LR_Number);
    } 
    await fixture.page.fill(VAJ_PageObjects.DashBoard.Document_no,Paid_LR_Number) */

    let Paid_LR_Number;
    const query_document = databasequrey.Query.VAJ_Creation_Paid_VS_Payable;
    const data_connection = await sql.executeQuery('FAS', query_document);

    if (data_connection.recordset.length > 0) {
        Paid_LR_Number = data_connection.recordset[0].Paid_LR_Number;
        console.log('DB Invoice Number (Paid): ' + Paid_LR_Number);
    } else {
        console.error('Paid_LR_Number is empty or there are not enough records.');
    }

    // Ensure that Paid_LR_Number is not undefined or null before using it
    if (Paid_LR_Number) {
        await fixture.page.fill(VAJ_PageObjects.DashBoard.Document_no, Paid_LR_Number);
    } else {
        console.error('Cannot fill Document number field as Paid_LR_Number is empty.');
    }

})

Then('User able to Click on Search icon in the invoice cart', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Search_icon)
  await fixture.page.waitForTimeout(10000)
})

Then('User able to doubleclick the selected id', async () => {
  await fixture.page.dblclick(VAJ_PageObjects.DashBoard.Paid_id)
  await fixture.page.waitForTimeout(2000)
})

Then('User able to click on Post option button', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Post_button)
  await fixture.page.waitForTimeout(2000)
})

Then('User able to click on Cart button', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Cart_button)
  await fixture.page.waitForTimeout(3000)
})

Then('User able to Fill on Payable Vendor autocomplete box', async () => {

  try {
    const query_document = databasequrey.Query.VAJ_Creation_Paid_VS_Payable
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TLREG_Vendor_Code = await data_connection.recordset[0].TLREG_Vendor_Code;
    console.log('Invoice Number (EBR) : ' + TLREG_Vendor_Code)
    await fixture.page.fill(VAJ_PageObjects.DashBoard.Vendor_box,TLREG_Vendor_Code)

  } catch (error) {
    console.log()
  }
  await fixture.page.waitForTimeout(1000)
  await fixture.page.keyboard.press('ArrowDown')
  
})

Then('User able to  Click on Payable Vendor name shown below', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Vendor_name)
})

Then('User able to Click on Payable Document text box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Document_no)
})

Then('User able to Fill the name on Payable Document text box', async () => {

  let Balance_LR_Number;
  const query_document = databasequrey.Query.VAJ_Creation_Paid_VS_Payable;
  const data_connection = await sql.executeQuery('FAS', query_document);

  if (data_connection.recordset.length > 0) {
    Balance_LR_Number = data_connection.recordset[0].Balance_LR_Number;
    console.log('Balance Amount Invoice Number (Paid): ' + Balance_LR_Number);
} else {
    console.error('Balance_LR_Number is empty or there are not enough records.');
}

if (Balance_LR_Number) {
    await fixture.page.fill(VAJ_PageObjects.DashBoard.Document_no, Balance_LR_Number);
} else {
    console.error('Cannot fill Document number field as Balance_LR_Number is empty.');
}

})

Then('User able to Click on Search icon for payable ID from the cart menu', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Search_icon)
  await fixture.page.waitForTimeout(10000)
})

Then('User able to doubleclick the selected Payable id', async () => {
  await fixture.page.dblclick(VAJ_PageObjects.DashBoard.Payabale_id)
  await fixture.page.waitForTimeout(2000)
})

Then('User able to click on post option button below', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Post_button)
  await fixture.page.waitForTimeout(2000)
})

Then('User able to Click the Maximize option for paid text box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Maximise_paid)
})

Then('User able to Click the Adjustable box for paid text box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Adj_val_paid)
})

Then('User able to Fill the Adjustable paid amount from the amount box', async () => {
  await fixture.page.fill(VAJ_PageObjects.DashBoard.Adj_val_paid,testdata.Adjust_paid_value)
})

Then('User able to Click the narration text box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Narration)
})

Then('User able to Fill the narration text box', async () => {
  await fixture.page.fill(VAJ_PageObjects.DashBoard.Narration,testdata.Narration_paid)
})

Then('User able to Click the Minimize button for paid text box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Maximise_paid)
})

Then('User able to Click the Maximize option for payable box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Maximise_payable)
})

Then('User able to Click the Adjustable payable amount', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Adj_val_payable)
})

Then('User able to Fill the Adjustable payable amount', async () => {
  await fixture.page.fill(VAJ_PageObjects.DashBoard.Adj_val_payable,testdata.Adjust_paid_value)
})

Then('User able to Click the narration for payable text box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Narration_payable)
})

Then('User able to Fill the narration for payable text box', async () => {
  await fixture.page.fill(VAJ_PageObjects.DashBoard.Narration_payable,testdata.Narration_payable)
})

Then('User able to Click the Minimize payable button for paid', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Maximise_payable)
})
Then('User able to Click the remark option text box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Remarkbox)
})
Then('User able to Fill the remark option text box', async () => {
  await fixture.page.fill(VAJ_PageObjects.DashBoard.Remarkbox,testdata.Remarks)
})

Then('User able to Click save as OK option', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Okbutton)
})


Then('User able to Click save as draft option button', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Saveas_draft)
})

Then('User able to Click on refresh icon again from the vaj page', async () => {
  await fixture.page.waitForTimeout(3000)
  await fixture.page.click(VAJ_PageObjects.DashBoard.Refresh_icon)
  await fixture.page.waitForTimeout(6000)
})

Then('User able to Click on Filter icon from vaj page', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Filtericon)
})

Then('User able to Click on JV no text box icon', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Jv_box)
})

Then('User able to Fill on JV no text box icon', async () => {
  // await fixture.page.fill(VAJ_PageObjects.DashBoard.Jv_box,testdata.JVreqno)
  await fixture.page.waitForTimeout(1000)
})

Then('User able to Click on tablular input box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Box)
})

Then('User able to Click on Edit icon from input box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Edit)
  await fixture.page.waitForTimeout(6000) 
})

Then('User able to Click on View JV icon', async () => {
  await fixture.page.waitForTimeout(5000)
  await fixture.page.click(VAJ_PageObjects.DashBoard.Viewjv)
})

Then('User able to Click on Download excel icon', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.excel)
})

Then('User able to Click on Close view icon', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Close_view)
})

Then('User able to Click on Submit icon', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Submit)
})

Then('User able to Click on YES icon', async () => {
  await fixture.page.waitForTimeout(3000)
  try {
    await fixture.page.click(VAJ_PageObjects.DashBoard.Ok_submit)
  } catch (error) {
    console.log('Alert Message not present');
    
  }
  await fixture.page.click(VAJ_PageObjects.DashBoard.Yes_submit)
})

Then('User able to Click on Ok icon', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Ok_submit)
})

Then('User able to Click on refresh icon from the vaj page', async () => {
  await fixture.page.waitForTimeout(3000)
  await fixture.page.click(VAJ_PageObjects.DashBoard.Refresh_icon)
})

Then('User able to Click on tab input box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Box_2)
})

Then('User able to Click cancel icon', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Cancel_draft)
})

Then('User able to Click the remark text box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Cancel_remark)
})

Then('User able to Fill the remark text box', async () => {
  await fixture.page.fill(VAJ_PageObjects.DashBoard.Cancel_remark,testdata.Remarks)
})

Then('User able to Click Yes button for cancel option', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Yes_to_cancel)
  await fixture.page.waitForTimeout(2000) 
  // Log.info("Draft cancelled successfully -initiated by SARUMATHI GANESAN(scenerio1 completed)" + testdata.JVreqno)
})

Then('User able to Click on Profile drop Down panel', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Profile_drop)
})

Then('User able to Click sign out button from profile drop down panel', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Sign_out)
  await fixture.page.waitForTimeout(2000) 
})

Given(`Check whether the user able Navigate to landing Page and sign in`,async function (){
  
  let Login_User_Name;
  try {
    await fixture.page.goto(testdata.Environment)
  const query_document = databasequrey.Query.VAJ_Approval ;
  const data_connection = await sql.executeQuery('FAS', query_document);
  const HJR_JR_Number = await data_connection.recordset[0].HJR_JR_Number;
  console.log('VAJ pending to Approve : ' + HJR_JR_Number)
  const query = `
  SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
  INNER JOIN EIP40AWM.ACS.ACS_M_Users
  ON MUSER_USER_ID = TDF_RECEIVER_UID
  WHERE TDF_Document_Reference_No = '${HJR_JR_Number}'
  AND TDF_ISActive = 'Y'  `;
  const data = await sql.executeQuery('AWM', query);
  Login_User_Name = await data.recordset[0].MUSER_Login_Name;
  console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
  await fixture.page.click(VAJ_PageObjects.LoginPage.Otheruser)
  await fixture.page.fill(VAJ_PageObjects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(VAJ_PageObjects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VAJ_PageObjects.LoginPage.Login);
  await fixture.page.waitForTimeout(5000);
  console.log('Logged-In User : ' + await fixture.page.textContent(VAJ_PageObjects.LoginPage.User_Name))
  console.log('Session Start Time : ' + await fixture.page.textContent(VAJ_PageObjects.LoginPage.Time_User_Login))
  } catch (error) {
    console.log(error)
  }

});

Then('User able to Click the ID input box', async () => {
  await fixture.page.hover(VAJ_PageObjects.DashBoard.Box3)
})

Then('User able to Click Approve from the input ID box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Approve1)
  await fixture.page.waitForTimeout(3000)
})

Then('User able to Click the close tab from the workbench page for hvs user', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Close_tab)
})

Then('User able to Click on Profile drop Down panel for hvs user', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Profile_drop)
})

Then('User able to Click sign out button for hvs for hvs user', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Sign_out)
  await fixture.page.waitForTimeout(2000) 
})

Given(`Check whether the user able Navigate to landing Page and sign in for the next account`,async function (){
  
  let Login_User_Name;
  try {
    await fixture.page.goto(testdata.Environment)
  const query_document = databasequrey.Query.VAJ_Approval ;
  const data_connection = await sql.executeQuery('FAS', query_document);
  const HJR_JR_Number = await data_connection.recordset[0].HJR_JR_Number;
  console.log('VAJ pending to Approve : ' + HJR_JR_Number)
  const query = `
  SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
  INNER JOIN EIP40AWM.ACS.ACS_M_Users
  ON MUSER_USER_ID = TDF_RECEIVER_UID
  WHERE TDF_Document_Reference_No = '${HJR_JR_Number}'
  AND TDF_ISActive = 'Y'  `;
  const data = await sql.executeQuery('AWM', query);
  Login_User_Name = await data.recordset[0].MUSER_Login_Name;
  console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
  await fixture.page.click(VAJ_PageObjects.LoginPage.Otheruser)
  await fixture.page.fill(VAJ_PageObjects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(VAJ_PageObjects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VAJ_PageObjects.LoginPage.Login);
  await fixture.page.waitForTimeout(5000);
  console.log('Logged-In User : ' + await fixture.page.textContent(VAJ_PageObjects.LoginPage.User_Name))
  console.log('Session Start Time : ' + await fixture.page.textContent(VAJ_PageObjects.LoginPage.Time_User_Login))
  } catch (error) {
    console.log(error)
  }

});

Then('User able to Click the ID input box again', async () => {
  await fixture.page.hover(VAJ_PageObjects.DashBoard.Box4)
})
Then('User able to Click remark text box from the workbench page for user balaji', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Remark_reject)
})

Then('User able to Fill remark text box from the workbench page for user balaji', async () => {
  await fixture.page.fill(VAJ_PageObjects.DashBoard.Remark_reject,testdata.Remarks)
})

Then('User able to Click Reject option in the input ID box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Reject_icon)
  await fixture.page.waitForTimeout(3000)
  // Log.info("Draft is REJECTED successfully -initiated by BALAJI R(LEVEL2)" + testdata.JVreqno)
})

Then('User able to click Ok Button', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Close_tab2)
})

Then('User able to Click action taken button form the workbench page', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Action_taken)
  await fixture.page.waitForTimeout(2000)
})

Then('User able to Click the rejected tab input box', async () => {
  await fixture.page.waitForTimeout(3000)
  await fixture.page.hover(VAJ_PageObjects.DashBoard.Box4)
})

Then('User able to Click trace icon', async () => {  
  await fixture.page.click(VAJ_PageObjects.DashBoard.Trace_path)
})

Then('User able to Close trace tab', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Close_trace)
})

Then('User able to Click on the input ID tab for the rejected draft', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.box_4)
})

Then('User able to Click on the Edit icon for the rejected draft', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.edit_op)
  await fixture.page.waitForTimeout(6000)
})

Then('User able to Click Approve option in the input ID box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Level_2_approve)
})

Then('User able to click Ok Button for Approval', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Close_tab3)
})

Then('User able to Click the Approved tab input box', async () => {
  await fixture.page.hover(VAJ_PageObjects.DashBoard.Box4)
})
//payable feature
Then('User able to Click on Payable Adjustment icon from selection box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Payable_Adjustment)
})

Then('User able to Fill the name on Document text box for payable adjustment', async () => {

  let TLREG_LR_Number
  try {
    const query_document = databasequrey.Query.VAJ_Creation_Payable
    const data_connection = await sql.executeQuery('FAS', query_document);

    if (data_connection.recordset.length > 0) {           
      TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('Invoice Number (EBR) : ' + TLREG_LR_Number)
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(VAJ_PageObjects.DashBoard.Document_no,TLREG_LR_Number)

  } catch (error) {
    console.log()
  }
})

Then('User able to doubleclick the selected payable id', async () => {
  await fixture.page.dblclick(VAJ_PageObjects.DashBoard.Payabale_id)
  await fixture.page.waitForTimeout(2000)
})
Then('User able to Click the Drop down selection box from vendor details tabular box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Dropdown_1)
  await fixture.page.waitForTimeout(2000)
  await fixture.page.keyboard.press('ArrowDown')
  await fixture.page.keyboard.press('Enter')

})
Then('User able to Click the Gross amount from the drop down box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Gross_amount)
})

Then('User able to Click the narration text box for payable adjustment box', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.Narration1)
})

Then('User able to Fill the narration text box for payable adjustment  box', async () => {
  await fixture.page.fill(VAJ_PageObjects.DashBoard.Narration1,testdata.Narration_payable)
})

Then('User able to Click on tablular input box from the desired jv no', async () => {
  await fixture.page.click(VAJ_PageObjects.DashBoard.box_5)
})

Given('User able to Fill on Accounting centre on Payable from invoice cart', async function () {
    
  const query_document = databasequrey.Query.VAJ_Creation_Payable
  const data_connection = await sql.executeQuery('FAS', query_document);
  if (data_connection.recordset.length > 0) {           
    const TLREG_AC_Code = await data_connection.recordset[0].TLREG_AC_Code;
    console.log('Accounting Center (EBR) : ' + TLREG_AC_Code)
    await fixture.page.fill(VAJ_PageObjects.DashBoard.Accounting_centre,TLREG_AC_Code)
  } else {
      console.log('No data found in the result set');
  }
});

Given('User able to Fill on Vendor on Payable', async function () {
  
  const query_document = databasequrey.Query.VAJ_Creation_Payable
  const data_connection = await sql.executeQuery('FAS', query_document);
  if (data_connection.recordset.length > 0) {           
    const TLREG_Vendor_Code = await data_connection.recordset[0].TLREG_Vendor_Code;
    console.log('Vendor Code Payable (EBR) : ' + TLREG_Vendor_Code)
    await fixture.page.fill(VAJ_PageObjects.DashBoard.Vendor_box,TLREG_Vendor_Code)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.keyboard.press('Space')
      
  } else {
      console.log('No data found in the result set');
  }
});

Given('User able to Fill the name on Document Number for payable adjustment', async function () {

    const query_document = databasequrey.Query.VAJ_Creation_Payable
    const data_connection = await sql.executeQuery('FAS', query_document);
    if (data_connection.recordset.length > 0) {           
      const TLREG_LR_Number = await data_connection.recordset[0].TLREG_LR_Number;
      console.log('Invoice Number (EBR) : ' + TLREG_LR_Number)
      await fixture.page.fill(VAJ_PageObjects.DashBoard.Document_no,TLREG_LR_Number)
    } else {
        console.log('No data found in the result set');
    }
});











