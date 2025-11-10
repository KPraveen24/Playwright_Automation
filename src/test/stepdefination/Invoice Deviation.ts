import { Given, setDefaultTimeout, When, Then } from "@cucumber/cucumber"; 
import * as testdata from "../../main/testdata/testdata.json";
import ID_PageObjects from '../Locater/ID_PageObjects';
import { common_methods } from '../base/Baseclass';
import { fixture } from "../hooks/Pagefixture";
import * as sql from "../../main/database/database";
import Log from "../hooks/until/logger";
import { databasequrey } from "../../main/database/databasequrey";

let Base: common_methods;
let Login_User_Name, tlreg_lr_number: string ;

setDefaultTimeout(30000);
Given("Navigate to Test Environment", async () => {
  
  await fixture.page.goto(testdata.Environment) 
  Base = new common_methods(fixture.page)
});


Given('Check whether the user able Navigate to landing Page of Login Portal',async function (){
   
    try {
      const query_document = databasequrey.Query.Invoice_Deviation_Creation
      const data_connection = await sql.executeQuery('AWM', query_document);
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Data Base : ' + Login_User_Name)
      if (data_connection.recordset.length > 0) {           
          tlreg_lr_number = data_connection.recordset[0].TLREG_LR_Number;
            console.log('DB Invoice Number : ' + tlreg_lr_number);
      }
    await fixture.page.click(ID_PageObjects.LoginPage.Otheruser);
    await fixture.page.fill(ID_PageObjects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(ID_PageObjects.LoginPage.Password, testdata.Password)
    await fixture.page.click(ID_PageObjects.LoginPage.Login);
    await fixture.page.waitForTimeout(5000);
    console.log(' Logged-In User : ' + await fixture.page.textContent(ID_PageObjects.LoginPage.User_Name))
    console.log(' Session Start Time : ' + await fixture.page.textContent(ID_PageObjects.LoginPage.Time_User_Login))
    } catch (error) {
      console.log(error)
    } 

});


When('Verify whether user able to click on Hamburger Icon of the Header Page', async () => {
  await fixture.page.click(ID_PageObjects.DashBoard.AccessMenu)
})

When('User able to click on Finance on Access Based Menu', async () => {
  console.log( await fixture.page.textContent(ID_PageObjects.DashBoard.Finance))
    await fixture.page.click(ID_PageObjects.DashBoard.Finance)
    
})

When('User able to click on Accounts Payable on Finance', async () => {
  console.log( await fixture.page.textContent(ID_PageObjects.DashBoard.Accounts_Payable))
    await fixture.page.click(ID_PageObjects.DashBoard.Accounts_Payable);
})

When('User able to click on Invoice Process on Accounts Payable', async () => {
  console.log( await fixture.page.textContent(ID_PageObjects.DashBoard.Invoice_Process))
   await fixture.page.click(ID_PageObjects.DashBoard.Invoice_Process);
})

When('User able to click on Invoice Deviation on Invoice Process', async () => {
  console.log( await fixture.page.textContent(ID_PageObjects.DashBoard.Invoice_Deviation))
      await fixture.page.click(ID_PageObjects.DashBoard.Invoice_Deviation);
})

//creation for common
When('User able to click on Advance Search Icon on Invoice Deviation Page', async () => {
  await fixture.page.click(ID_PageObjects.ID.Advance_Search);
})

When('User able to click on Number of Days on Details of Invoice Deviation Page', async () => {
  await fixture.page.click(ID_PageObjects.ID.No_of_Days);
})

When('User able to fill on Number of Days on Details of Invoice Deviation Page', async () => {
   await fixture.page.fill(ID_PageObjects.ID.No_of_Days,testdata.NoofDays);
})

When('User able to click on Search Button on Details of Invoice Deviation Page', async () => {
  await fixture.page.click(ID_PageObjects.ID.Search);
  await fixture.page.waitForTimeout(3000);
})

When('User able to click on Create Invoice Deviation Icon on Invoice Deviation Page', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_Deviation_Icon);
})

When('User able to click on Download Excel Icon on Invoice Deviation', async () => {
  // await fixture.page.click(ID_PageObjects.ID.Download_Excel_Icon);
  console.log('')
})

When('User able to click on Go Icon on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Go_Icon);
  await fixture.page.waitForTimeout(4000);
})

When('User able to click on Submit Icon on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.Submit_Icon);
  await fixture.page.waitForTimeout(1000)
})

When('User able to click on Ok Icon on Information Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.Ok_Icon);
})

//cancel for common
When('User able to click on Filter Icon on Inoice Deviation', async () => {
  await fixture.page.waitForTimeout(5000)
  await fixture.page.click(ID_PageObjects.ID.Filter_Icon);
})

When('User able to click on Filtered Row on Inoice Deviation', async () => {
  await fixture.page.waitForTimeout(3000)
  await fixture.page.hover(ID_PageObjects.ID.Filtered_Row);
})

When('User able to click on Cancel Icon on Inoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Cancel_Icon);
})

When('User able to click on Yes Box on Cancel Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.Yes_Box);
})

Then('User able to click on Ok Box on Success Page Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.OK_Box);
  Log.info("Created Invoice Bill cancelled successfully")
})

//signout for common
When('User able to click on Profile DropDown Icon of the Header Page', async () => {
  await fixture.page.waitForTimeout(3000)
  await fixture.page.click(ID_PageObjects.ID.Profile_Dropdown_Icon);
})

When('User able to click on Signout on Profile DropDown Pop Down', async () => {
  await fixture.page.click(ID_PageObjects.ID.SignOut);
  await fixture.page.waitForTimeout(3000)
})

//another login for common
When('User able to login in Login Portal',async function (){
  let Login_User_Name;
  try {
    // await fixture.page.goto(testdata.Environment)
  const query_document = databasequrey.Query.Invoice_Deviation_Approval ;
  const data_connection = await sql.executeQuery('FAS', query_document);
  const HFDD_Reference_Document_Number = await data_connection.recordset[0].HFDD_Reference_Document_Number;
  console.log('Invoice Deviation Number pending to Approve : ' + HFDD_Reference_Document_Number)
  const query = `
  SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
  INNER JOIN EIP40AWM.ACS.ACS_M_Users
  ON MUSER_USER_ID = TDF_RECEIVER_UID
  WHERE TDF_Document_Reference_No = '${HFDD_Reference_Document_Number}'
  AND TDF_ISActive = 'Y'  `;
  const data = await sql.executeQuery('AWM', query);
  Login_User_Name = await data.recordset[0].MUSER_Login_Name;
  console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
  await fixture.page.click(ID_PageObjects.LoginPage.Otheruser)
  await fixture.page.fill(ID_PageObjects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(ID_PageObjects.LoginPage.Password, testdata.Password)
  await fixture.page.click(ID_PageObjects.LoginPage.Login);
  await fixture.page.waitForTimeout(5000);
  console.log('Logged-In User : ' + await fixture.page.textContent(ID_PageObjects.LoginPage.User_Name))
  console.log('Session Start Time : ' + await fixture.page.textContent(ID_PageObjects.LoginPage.Time_User_Login))
  } catch (error) {
    console.log(error)
  }
});

When('User able to login in Login Portal BG Type',async function (){
  await fixture.page.waitForTimeout(3000)
  let Login_User_Name;
    // await fixture.page.goto(testdata.Environment)
  const query_document = databasequrey.Query.Invoice_Deviation_Approval ;
  const data_connection = await sql.executeQuery('FAS', query_document);
  const HFDD_Reference_Document_Number = await data_connection.recordset[0].HFDD_Reference_Document_Number;
  console.log('Invoice Deviation Number pending to Approve : ' + HFDD_Reference_Document_Number)
  const query = `
  SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
  INNER JOIN EIP40AWM.ACS.ACS_M_Users
  ON MUSER_USER_ID = TDF_RECEIVER_UID
  WHERE TDF_Document_Reference_No = '${HFDD_Reference_Document_Number}'
  AND TDF_ISActive = 'Y'  `;
  const data = await sql.executeQuery('AWM', query);
  Login_User_Name = await data.recordset[0].MUSER_Login_Name;
  console.log('Approval User Login Name from Data Base : ' + Login_User_Name)

  if (Login_User_Name !== 'Balaji') {

    await fixture.page.click(ID_PageObjects.LoginPage.Otheruser)
    await fixture.page.fill(ID_PageObjects.LoginPage.Username, 'Balaji')
    await fixture.page.fill(ID_PageObjects.LoginPage.Password, testdata.Password)
    await fixture.page.click(ID_PageObjects.LoginPage.Login);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(ID_PageObjects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(ID_PageObjects.LoginPage.Time_User_Login))

  }else{

  await fixture.page.click(ID_PageObjects.LoginPage.Otheruser)
  await fixture.page.fill(ID_PageObjects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(ID_PageObjects.LoginPage.Password, testdata.Password)
  await fixture.page.click(ID_PageObjects.LoginPage.Login);
  await fixture.page.waitForTimeout(5000);
  console.log('Logged-In User : ' + await fixture.page.textContent(ID_PageObjects.LoginPage.User_Name))
  console.log('Session Start Time : ' + await fixture.page.textContent(ID_PageObjects.LoginPage.Time_User_Login))
  }

});

When('User able to login in Login Portal Gross amount type',async function (){
  let Login_User_Name;
    // await fixture.page.goto(testdata.Environment)
  const query_document = databasequrey.Query.Invoice_Deviation_Approval ;
  const data_connection = await sql.executeQuery('FAS', query_document);
  const HFDD_Reference_Document_Number = await data_connection.recordset[0].HFDD_Reference_Document_Number;
  console.log('Invoice Deviation Number pending to Approve : ' + HFDD_Reference_Document_Number)
  const query = `
  SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
  INNER JOIN EIP40AWM.ACS.ACS_M_Users
  ON MUSER_USER_ID = TDF_RECEIVER_UID
  WHERE TDF_Document_Reference_No = '${HFDD_Reference_Document_Number}'
  AND TDF_ISActive = 'Y'  `;
  const data = await sql.executeQuery('AWM', query);
  Login_User_Name = await data.recordset[0].MUSER_Login_Name;
  console.log('Approval User Login Name from Data Base : ' + Login_User_Name)

  if (Login_User_Name !== 'Balaji') {

    await fixture.page.click(ID_PageObjects.LoginPage.Otheruser)
    await fixture.page.fill(ID_PageObjects.LoginPage.Username, 'Balaji')
    await fixture.page.fill(ID_PageObjects.LoginPage.Password, testdata.Password)
    await fixture.page.click(ID_PageObjects.LoginPage.Login);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(ID_PageObjects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(ID_PageObjects.LoginPage.Time_User_Login))

  }else{

  await fixture.page.click(ID_PageObjects.LoginPage.Otheruser)
  await fixture.page.fill(ID_PageObjects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(ID_PageObjects.LoginPage.Password, testdata.Password)
  await fixture.page.click(ID_PageObjects.LoginPage.Login);
  await fixture.page.waitForTimeout(5000);
  console.log('Logged-In User : ' + await fixture.page.textContent(ID_PageObjects.LoginPage.User_Name))
  console.log('Session Start Time : ' + await fixture.page.textContent(ID_PageObjects.LoginPage.Time_User_Login))
  
}

  
});

//approval for common
When('User able to click on Approve Icon on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Approve);
})

//reject for common
When('User able to click on Reject Icon on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.RejectIcon);
})

When('User able to click on Yes Button on Rejection Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.YesButton);
})

Then('User able to click on Ok Button on Success Page Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.Ok_Button);
  Log.info("Created Invoice Bill rejected successfully");
})



//creation with duedate
When('User able to click on Invoice Reg No for DD on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNO);
})

When('User able to fill on Invoice Reg No for DD on Invoice Deviation', async () => {

  await fixture.page.waitForTimeout (3000)
    /*try {
        const query_document = databasequrey.Query.Invoice_Deviation_Creation;
        const data_connection = await sql.executeQuery('FAS', query_document);       
        if (data_connection.recordset.length > 0) {           
          tlreg_lr_number = data_connection.recordset[0].TLREG_LR_Number;
            
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }*/
   console.log('DB Invoice Number : ' + tlreg_lr_number);
  await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNO,tlreg_lr_number);
})

When('User able to click on Drop Down for DD on Deviation Details', async () => {
  await fixture.page.waitForTimeout(4000)
  await fixture.page.click(ID_PageObjects.ID.Drop_Down);
})

When('User able to click on Due Date on Deviation Details', async () => {
  const a = await fixture.page.click(ID_PageObjects.ID.Due_Date);
})

When('User able to click on Toggle Calendar Icon on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.Toggle_Calendar_Icon);
})

When('User able to click on Today on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.Today);
})

When('User able to click on Remarks for DD on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.Remarks);
})

When('User able to fill on Remarks for DD on Deviation Details', async () => {
  await fixture.page.fill(ID_PageObjects.ID.Remarks,testdata.Remarks);
})

//cancel for duedate
When('User able to click on Invoice RegNo Filter for DD on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNo_Filter);
})

When('User able to fill on Invoice RegNo Filter for DD on Invoice Deviation', async () => {
  
    const query_document = databasequrey.Query.Invoice_Deviation_Approval
    const data_connection = await sql.executeQuery('FAS', query_document);
    const HFDD_Reference_Document_Number = await data_connection.recordset[0].HFDD_Reference_Document_Number;
    console.log('Invoice Deviaton Created Number : ' + HFDD_Reference_Document_Number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNo_Filter,HFDD_Reference_Document_Number);
})

When('User able to click on Remarks Box for DD on Cancel Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.Remarks_Box);
})

When('User able to fill on Remarks Box for DD on Cancel Pop Up', async () => {
  await fixture.page.fill(ID_PageObjects.ID.Remarks_Box,testdata.Remarks);
})

//approval for duedate
When('User able to click on Invoice Reg No for DD1 on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNO);
})

When('User able to fill on Invoice Reg No for DD1 on Invoice Deviation', async () => {

    /*const query_document = databasequrey.Query.Invoice_Deviation_Creation
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TLREG_LR_Number = await data_connection.recordset[0].TLREG_LR_Number;*/
    console.log('Invoice Number (EBR) : ' + tlreg_lr_number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNO,tlreg_lr_number);

})

When('User able to click on Checkbox for DD on Invoice Deviation', async () => {
  await fixture.page.waitForTimeout(3000)
  await fixture.page.click(ID_PageObjects.ID.CheckboxforDD);
})

When('User able to click on Yes Button for DD on Approval Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.Yes_ButtonforDD);
})

Then('User able to click on Ok for DD on Success Page Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.OkforDD);
  Log.info("Created Invoice Bill approved successfully");
  await fixture.page.waitForTimeout(3000)
})

//rejection for duedate
When('User able to click on Invoice Reg No for DD2 on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNO);
})

When('User able to fill on Invoice Reg No for DD2 on Invoice Deviation', async () => {

    /*const query_document = databasequrey.Query.Invoice_Deviation_Creation
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TLREG_LR_Number = await data_connection.recordset[0].TLREG_LR_Number;*/
    console.log('Invoice Number (EBR) : ' + tlreg_lr_number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNO,tlreg_lr_number);


})

When('User able to click on Remarks Icon for DD on Filtered Row', async () => {
  await fixture.page.click(ID_PageObjects.ID.Remarks_Icon_DD);
})

When('User able to fill on Remarks Icon for DD on Filtered Row', async () => {
  await fixture.page.fill(ID_PageObjects.ID.Remarks_Icon_DD,testdata.Remarks);
})



//creation with bgdeviation
When('User able to click on Invoice Reg No for BGD on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNO);
})

When('User able to fill on Invoice Reg No for BGD on Invoice Deviation', async () => {

  try {
    /*const query_document = databasequrey.Query.Invoice_Deviation_Creation
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TLREG_LR_Number = await data_connection.recordset[0].TLREG_LR_Number;*/
    console.log('Invoice Number (EBR) : ' + tlreg_lr_number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNO,tlreg_lr_number);

  } catch (error) {
    console.log()
  }

  
})

When('User able to click on Drop Down for BGD on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.Drop_down4);
})

When('User able to click on BG Deviation on Deviation Details', async () => {
    await fixture.page.click(ID_PageObjects.ID.BG_Deviation);
})

When('User able to click on New Value1 on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.New_Value1);
})

When('User able to fill on New Value1 on Deviation Details', async () => {
    await fixture.page.fill(ID_PageObjects.ID.New_Value1,testdata.NewValue);
  })

When('User able to click on Remarks for BGD on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.Remarks);
})

When('User able to fill on Remarks for BGD on Deviation Details', async () => {
  await fixture.page.fill(ID_PageObjects.ID.Remarks,testdata.Remarks);
})

//cancel for bgdeviation
When('User able to click on Invoice RegNo Filter for BGD on Inoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNo_Filter);
})

When('User able to fill on Invoice RegNo Filter for BGD on Inoice Deviation', async () => {
  try {
    const query_document = databasequrey.Query.Invoice_Deviation_Approval
    const data_connection = await sql.executeQuery('FAS', query_document);
    const HFDD_Reference_Document_Number = await data_connection.recordset[0].HFDD_Reference_Document_Number;
    console.log('Invoice Deviaton Created Number : ' + HFDD_Reference_Document_Number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNo_Filter, HFDD_Reference_Document_Number);

  } catch (error) {
    console.log()
  }

})

When('User able to click on Remarks Box for BGD on Cancel Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.Remarks_Box);
})

When('User able to fill on Remarks Box for BGD on Cancel Pop Up', async () => {
  await fixture.page.fill(ID_PageObjects.ID.Remarks_Box,testdata.Remarks);
})

//approval for bgdeviation
When('User able to click on Invoice Reg No for BGD1 on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNO);
})

When('User able to fill on Invoice Reg No for BGD1 on Invoice Deviation', async () => {

  try {
    /*const query_document = databasequrey.Query.Invoice_Deviation_Creation
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TLREG_LR_Number = await data_connection.recordset[0].TLREG_LR_Number;*/
    console.log('Invoice Number (EBR) : ' + tlreg_lr_number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNO,tlreg_lr_number);

  } catch (error) {
    console.log()
  }
})

When('User able to click on Checkbox for BGD on Invoice Deviation', async () => {
  await fixture.page.waitForTimeout(1000)
  await fixture.page.click(ID_PageObjects.ID.CheckboxforBGD);
})

When('User able to click on Yes Button for BGD on Approval Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.Yes_ButtonforBGD);
})

When('User able to click on Ok for BGD on Success Page Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.OkforBGD);
  Log.info("Created Invoice Bill approved successfully");
})

//rejection for bgdeviation
When('User able to click on Invoice Reg No for BGD2 on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNO);
})

When('User able to fill on Invoice Reg No for BGD2 on Invoice Deviation', async () => {
  try {
    /*const query_document = databasequrey.Query.Invoice_Deviation_Creation
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TLREG_LR_Number = await data_connection.recordset[0].TLREG_LR_Number; */
    console.log('Invoice Number (EBR) : ' + tlreg_lr_number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNO,tlreg_lr_number);

  } catch (error) {
    console.log()
  }
})

When('User able to click on Remarks Icon for BGD on Filtered Row', async () => {
  await fixture.page.click(ID_PageObjects.ID.Remarks_Icon);
})

When('User able to fill on Remarks Icon for BGD on Filtered Row', async () => {
  await fixture.page.fill(ID_PageObjects.ID.Remarks_Icon, testdata.Remarks);
})



//creation with grossvalue
When('User able to click on Invoice Reg No for GV on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNO);
})

When('User able to fill on Invoice Reg No for GV on Invoice Deviation', async () => {

    /*const query_document = databasequrey.Query.Invoice_Deviation_Creation
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TLREG_LR_Number = await data_connection.recordset[0].TLREG_LR_Number;*/
    console.log('Invoice Number (EBR) : ' + tlreg_lr_number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNO,tlreg_lr_number);


})

When('User able to click on Drop Down for GV on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.Drop_down3);
})

When('User able to click on Gross Value on Deviation Details', async () => {
    await fixture.page.click(ID_PageObjects.ID.Gross_Value);
})

When('User able to click on New Value on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.New_Value);
})

When('User able to fill on New Value on Deviation Details', async () => {
    await fixture.page.fill(ID_PageObjects.ID.New_Value,testdata.NewValue);
  })

When('User able to click on Remarks for GV on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.Remarks);
})

When('User able to fill on Remarks for GV on Deviation Details', async () => {
  await fixture.page.fill(ID_PageObjects.ID.Remarks,testdata.Remarks);
})

//cancel for grossvalue
When('User able to click on Invoice RegNo Filter for GV on Inoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNo_Filter);
})

When('User able to fill on Invoice RegNo Filter for GV on Inoice Deviation', async () => {
  try {
    const query_document = databasequrey.Query.Invoice_Deviation_Approval
    const data_connection = await sql.executeQuery('FAS', query_document);
    const HFDD_Reference_Document_Number = await data_connection.recordset[0].HFDD_Reference_Document_Number;
    console.log('Invoice Deviaton Created Number : ' + HFDD_Reference_Document_Number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNo_Filter,HFDD_Reference_Document_Number);

  } catch (error) {
    console.log()
  }
})

When('User able to click on Remarks Box for GV on Cancel Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.Remarks_Box);
})

When('User able to fill on Remarks Box for GV on Cancel Pop Up', async () => {
  await fixture.page.fill(ID_PageObjects.ID.Remarks_Box,testdata.Remarks);
})

//approval for grossvalue
When('User able to click on Invoice Reg No for GV1 on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNO);
})

When('User able to fill on Invoice Reg No for GV1 on Invoice Deviation', async () => {

  /*const query_document = databasequrey.Query.Invoice_Deviation_Creation
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TLREG_LR_Number = await data_connection.recordset[0].TLREG_LR_Number;*/
    console.log('Invoice Number (EBR) : ' + tlreg_lr_number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNO,tlreg_lr_number);

})

When('User able to click on Checkbox for GV on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.CheckboxforGV);
})

When('User able to click on Yes Button for GV on Approval Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.Yes_ButtonforGV);
})

When('User able to click on Ok for GV on Success Page Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.OkforGV);
  Log.info("Created Invoice Bill approved successfully");
})

//rejection with grossvalue
When('User able to click on Invoice Reg No for GV2 on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNO);
})

When('User able to fill on Invoice Reg No for GV2 on Invoice Deviation', async () => {

    /*const query_document = databasequrey.Query.Invoice_Deviation_Creation
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TLREG_LR_Number = await data_connection.recordset[0].TLREG_LR_Number;*/
    console.log('Invoice Number (EBR) : ' + tlreg_lr_number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNO,tlreg_lr_number);
})

When('User able to click on Remarks Icon for GV on Filtered Row', async () => {
  await fixture.page.click(ID_PageObjects.ID.Remarks_Icon);
})

When('User able to fill on Remarks Icon for GV on Filtered Row', async () => {
  await fixture.page.fill(ID_PageObjects.ID.Remarks_Icon, testdata.Remarks);
})



//creation for paymentmode
When('User able to click on Invoice Reg No for PM on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNO);
})

When('User able to fill on Invoice Reg No for PM on Invoice Deviation', async () => {
    /*const query_document = databasequrey.Query.Invoice_Deviation_Creation
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TLREG_LR_Number = await data_connection.recordset[0].TLREG_LR_Number;*/
    console.log('Invoice Number (EBR) : ' + tlreg_lr_number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNO,tlreg_lr_number);
})


When('User able to click on Approval Filter Icon', async () => {
    await fixture.page.waitForTimeout(3000)
    try {
      await fixture.page.hover(ID_PageObjects.ID.Filter_Icon)
      await fixture.page.click(ID_PageObjects.ID.Filter_Icon)
      
    } catch (error) {
      await fixture.page.click(ID_PageObjects.ID.Filter_Icon);
      
    }
})

When('User able to click on Approval Filter Icon BG or Gross Amount', async () => {
  await fixture.page.waitForTimeout(3000)
  try {
    await fixture.page.hover(ID_PageObjects.ID.Filter_Icon)
    await fixture.page.click(ID_PageObjects.ID.Filter_Icon)

    if (await fixture.page.locator(ID_PageObjects.ID.Invoice_RegNo_Filter).isDisabled) {
      await fixture.page.click(ID_PageObjects.ID.Filter_Icon)   
    }
  
  } catch (error) {
    await fixture.page.click(ID_PageObjects.ID.Filter_Icon);
    
  }
})

When('User able to fill on Approal Filter Invoice Number', async () => {
  try {
    const query_document = databasequrey.Query.Invoice_Deviation_Approval
    const data_connection = await sql.executeQuery('FAS', query_document);
    const HFDD_Reference_Document_Number = await data_connection.recordset[0].HFDD_Reference_Document_Number;
    console.log('Invoice Number (EBR) : ' + HFDD_Reference_Document_Number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNo_Filter,HFDD_Reference_Document_Number);

  } catch (error) {
    console.log()
  }
})


When('User able to click on Advance search Request Number', async () => {
  await fixture.page.waitForTimeout(2000)
  await fixture.page.click(ID_PageObjects.ID.Request_No)
})

When('User able to fill on Advance search Request Number', async () => {
  try {
    const query_document = databasequrey.Query.Invoice_Deviation_Approval
    const data_connection = await sql.executeQuery('FAS', query_document);
    const HFDD_Reference_Document_Number = await data_connection.recordset[0].HFDD_Reference_Document_Number;
    console.log('Invoice Number (EBR) : ' + HFDD_Reference_Document_Number)
    await fixture.page.fill(ID_PageObjects.ID.Request_No,HFDD_Reference_Document_Number);
    await fixture.page.waitForTimeout(1000)
    await fixture.page.click(ID_PageObjects.ID.select)

  } catch (error) {
    console.log()
  }
})

When('User able to click on Drop Down for PM on Deviation Details', async () => {
  await fixture.page.waitForTimeout(5000)
  await fixture.page.click(ID_PageObjects.ID.Drop_down2);
})

When('User able to click on Payment Mode on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.Payment_Mode);
})

When('User able to click on Select Payment Mode Drop Down on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.Select_Payment_DropDown);
  await fixture.page.keyboard.press('ArrowDown')
  await fixture.page.keyboard.press('ArrowDown')
  await fixture.page.keyboard.press('ArrowDown')
  await fixture.page.keyboard.press('ArrowDown')
  await fixture.page.keyboard.press('ArrowDown')
  await fixture.page.keyboard.press('Enter')
})

When('User able to click on Remarks for PM on Deviation Details', async () => {
  await fixture.page.click(ID_PageObjects.ID.Remarks);
})

When('User able to fill on Remarks for PM on Deviation Details', async () => {
  await fixture.page.fill(ID_PageObjects.ID.Remarks,testdata.Remarks);
})

//cancel for paymentmode
When('User able to click on Invoice RegNo Filter for PM on Inoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNo_Filter);
})

When('User able to fill on Invoice RegNo Filter for PM on Inoice Deviation', async () => {
  try {
    const query_document = databasequrey.Query.Invoice_Deviation_Approval
    const data_connection = await sql.executeQuery('FAS', query_document);
    const HFDD_Reference_Document_Number = await data_connection.recordset[0].HFDD_Reference_Document_Number;
    console.log('Invoice Deviaton Created Number : ' + HFDD_Reference_Document_Number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNo_Filter,HFDD_Reference_Document_Number);

  } catch (error) {
    console.log()
  }
})

When('User able to click on Remarks Box for PM on Cancel Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.Remarks_Box);
})

When('User able to fill on Remarks Box for PM on Cancel Pop Up', async () => {
  await fixture.page.fill(ID_PageObjects.ID.Remarks_Box,testdata.Remarks);
})

//approval for paymentmode
When('User able to click on Invoice Reg No for PM1 on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNO);
})

When('User able to fill on Invoice Reg No for PM1 on Invoice Deviation', async () => {
    /*const query_document = databasequrey.Query.Invoice_Deviation_Creation
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TLREG_LR_Number = await data_connection.recordset[0].TLREG_LR_Number;*/
    console.log('Invoice Number (EBR) : ' + tlreg_lr_number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNO,tlreg_lr_number);
})

When('User able to click on Checkbox for PM on Invoice Deviation', async () => {
  await fixture.page.waitForTimeout(3000)
  await fixture.page.click(ID_PageObjects.ID.CheckboxforPM);
})

When('User able to click on Yes Button for PM on Approval Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.Yes_ButtonforPM);
})

When('User able to click on Ok for PM on Success Page Pop Up', async () => {
  await fixture.page.click(ID_PageObjects.ID.OkforPM);
  Log.info("Created Invoice Bill approved successfully");
})

//rejection for paymentmode
When('User able to click on Invoice Reg No for PM2 on Invoice Deviation', async () => {
  await fixture.page.click(ID_PageObjects.ID.Invoice_RegNO);
})

When('User able to fill on Invoice Reg No for PM2 on Invoice Deviation', async () => {
    /*const query_document = databasequrey.Query.Invoice_Deviation_Creation
    const data_connection = await sql.executeQuery('FAS', query_document);
    const TLREG_LR_Number = await data_connection.recordset[0].TLREG_LR_Number;*/
    console.log('Invoice Number (EBR) : ' + tlreg_lr_number)
    await fixture.page.fill(ID_PageObjects.ID.Invoice_RegNO,tlreg_lr_number);
})

When('User able to click on Checkbox for PM1 on Invoice Deviation', async () => {
  await fixture.page.waitForTimeout(3000)
  await fixture.page.click(ID_PageObjects.ID.CheckboxforPM1);
})

When('User able to click on Remarks Icon for PM on Filtered Row', async () => {
  await fixture.page.click(ID_PageObjects.ID.Remarks_Icon_DD);
})

When('User able to fill on Remarks Icon for PM on Filtered Row', async () => {
  await fixture.page.fill(ID_PageObjects.ID.Remarks_Icon_DD, testdata.Remarks);
})