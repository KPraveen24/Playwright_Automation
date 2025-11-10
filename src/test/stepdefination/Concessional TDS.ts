import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { fixture } from "../hooks/Pagefixture";
import { common_methods } from "../base/Baseclass";
import * as testdata from "../../main/testdata/testdata.json";
import * as sql from "../../main/database/database";
import { databasequrey } from "../../main/database/databasequrey";
import Concessional_TDSObject from "../Locater/Concessional TDS";

setDefaultTimeout(150000);
const Base = new common_methods(fixture.page)

Given('User can able to Login Function HQ-SSC Scrutinizer -Lower Tax Certificate', async function () {

  let Login_User_Name;
  await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Concessional_User_Login
    const data_connection = await sql.executeQuery('AWM', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Data Base : ' + Login_User_Name)
  await fixture.page.click(Concessional_TDSObject.LoginPage.Otheruser);
  await fixture.page.fill(Concessional_TDSObject.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(Concessional_TDSObject.LoginPage.Password, testdata.Password)
  await fixture.page.click(Concessional_TDSObject.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(5000);
  console.log(' Logged-In User : ' + await fixture.page.textContent(Concessional_TDSObject.LoginPage.User_Name))
  console.log(' Session Start Time : ' + await fixture.page.textContent(Concessional_TDSObject.LoginPage.Time_User_Login))

  });

  When('User can able to click Create button in Concessional TDS', async function () {
    
    await fixture.page.click(Concessional_TDSObject.Function.TDS_Create)

  });

  When('User can able to choose Tan No in Certificate Addressed to in Concessional TDS', async function () {
    
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Concessional_TDSObject.Function.TDS_TonNo)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_TonNo, testdata.Tan_No)
    await fixture.page.keyboard.press('Backspace')
    await fixture.page.waitForTimeout(2000)
    console.log('Tan No : ' + await fixture.page.textContent(Concessional_TDSObject.Function.select))
    await fixture.page.click(Concessional_TDSObject.Function.select)

  });

  When('User can able to choose Treasury Center in Certificate Addressed to in Concessional TDS', async function () {
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Concessional_TDSObject.Function.TDS_TreasureCentre)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_TreasureCentre, testdata.Accounting_center)
    console.log('Treasury Center : ' + await fixture.page.textContent(Concessional_TDSObject.Function.select))
    await fixture.page.click(Concessional_TDSObject.Function.select)
  });

  When('User can able to choose Issuing Authority in Certificate Addressed to in Concessional TDS', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_IssueAuthority)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_IssueAuthority, testdata.Remarks)
  });

  When('User can able to choose Issuing Officer in Certificate Addressed to in Concessional TDS', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_IssueOfficer)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_IssueOfficer, testdata.Remarks)
  });

  When('User can able to choose Issuing Office in Certificate Addressed to in Concessional TDS', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_IssueOfficeInput)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_IssueOfficeInput, testdata.Remarks)
  });

  When('User can able to choose Issuing Address in Certificate Addressed to in Concessional TDS', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_IssuingAddress)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_IssuingAddress, testdata.Remarks)
  });

  When('User can able to input Certificate No in Certificate Details', async function () {
    let DatePartString
    await fixture.page.click(Concessional_TDSObject.Function.TDS_CertificateNo)
    try {
      const query_document = databasequrey.Query.Invoice_Number_Datebase ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      await fixture.page.waitForTimeout(2000)
      DatePartString = await data_connection.recordset[0].DatePartString;
      console.log('Certification Number : ' + DatePartString)
    } catch (error) {
      console.log(error)
    }
  
  await fixture.page.fill(Concessional_TDSObject.Function.TDS_CertificateNo, DatePartString)

  });

  When('User can able to Select Certificate Date in Certificate Details', async function () {
    
    await fixture.page.click(Concessional_TDSObject.Function.TDS_CalendarToggle)
    await fixture.page.click(Concessional_TDSObject.Function.Clandare_Today)

  });

  When('User can able to Select Currency in Certificate Details', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_Currency_Clear)
    await fixture.page.click(Concessional_TDSObject.Function.TDS_Currency)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_Currency,testdata.Currency)
    console.log('Currency : ' + await fixture.page.textContent(Concessional_TDSObject.Function.select))
    await fixture.page.click(Concessional_TDSObject.Function.select)

  });

  When('User can able to choose Value Limit in Certificate Details', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_ValueLimit)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_ValueLimit, testdata.Amount)
  });

  When('User can able to select Category in Certificate Details', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_Category)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_Category, testdata.Category)
    console.log('Category : ' + await fixture.page.textContent(Concessional_TDSObject.Function.select))
    await fixture.page.click(Concessional_TDSObject.Function.select)
  });

  When('User can able to input valid PAN No in Certificate Details', async function () {
   
    const query_document = databasequrey.Query.Concessional_Pan_Number ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      await fixture.page.waitForTimeout(2000)
      const MBA_PAN_Number = await data_connection.recordset[0].MBA_PAN_Number;
      console.log('Pan Number : ' + MBA_PAN_Number)
      await fixture.page.click(Concessional_TDSObject.Function.TDS_PanNo)
      await fixture.page.fill(Concessional_TDSObject.Function.TDS_PanNo, MBA_PAN_Number)
  });

  When('User can able to capture Previous Certificate No in Certificate Details', async function () {
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Concessional_TDSObject.Function.TDS_PrevCertificate)
  });

  When('User can able to capture Issued In Favour Of in Certificate Details', async function () {
    await fixture.page.waitForTimeout(3000)
    console.log(await fixture.page.getAttribute(Concessional_TDSObject.Function.TDS_IssueFavour,'ng-reflect-model'))
  });

  When('User can able to input Remark Details in Certificate Details', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_Remarks)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_Remarks, testdata.Remarks)
  });

  When('User can able to capture Tax Type in Tax Rate Details', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_TaxRateD_TaxType)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_TaxRateD_TaxType, testdata.Tax_Type)
    await fixture.page.hover(Concessional_TDSObject.Function.Selected_DropDown)
    console.log('Tax Type : ' + await fixture.page.textContent(Concessional_TDSObject.Function.Selected_DropDown))
    await fixture.page.click(Concessional_TDSObject.Function.Selected_DropDown)
  });

  When('User can able to input the Tax Percentage in Tax Rate Details', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_Percentage)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_Percentage, testdata.Percentage)
  });

  When('User can able to capture Effective From date in Tax Rate Details', async function () {
    /*const query_document = databasequrey.Query.Common_Date_Previes ;
    const data_connection = await sql.executeQuery('GLM', query_document);
    await fixture.page.waitForTimeout(2000)
    const CurrentDATE = await data_connection.recordset[0].CurrentDATE;
    console.log('Effective From : ' + CurrentDATE)
    await fixture.page.fill(Concessional_TDSObject.Function.Effective_from, CurrentDATE)*/

    await fixture.page.click(Concessional_TDSObject.Function.TDS_CalendarToggle2)
    await fixture.page.click(Concessional_TDSObject.Function.Clandare_Today)
  });

  When('User can able to capture Effective Upto date in Tax Rate Details', async function () {

    /*const query_document = databasequrey.Query.Common_Date_Future ;
    const data_connection = await sql.executeQuery('GLM', query_document);
    await fixture.page.waitForTimeout(2000)
    const CurrentDATE = await data_connection.recordset[0].CurrentDATE;
    console.log('Effective Upto : ' + CurrentDATE)
    await fixture.page.fill(Concessional_TDSObject.Function.Effective_to, CurrentDATE) */

     await fixture.page.click(Concessional_TDSObject.Function.TDS_CalendarToggle3)
    await fixture.page.click(Concessional_TDSObject.Function.TDS_Calendar_DateMar31) 

  });

  When('User can able to Submit the Created Details in Concessional TDS', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_Submit)
  });

  When('User can able to Save As Draft a Created Details in Concessional TDS', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_SaveAsDraft)
  });

  Given('User can able to Login Function on Approval Concessional TDS', async function () {
    let Login_User_Name;
    try {
      await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Concessional_Request_Number ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    const VPH_Number = await data_connection.recordset[0].TVJLD_Request_Number;
    console.log('Lower Tax Number pending to Approve : ' + VPH_Number)
    const query = `
    SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
    INNER JOIN EIP40AWM.ACS.ACS_M_Users
    ON MUSER_USER_ID = TDF_RECEIVER_UID
    WHERE TDF_Document_Reference_No = '${VPH_Number}'
    AND TDF_ISActive = 'Y'  `;
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    await fixture.page.click(Concessional_TDSObject.LoginPage.Otheruser)
    await fixture.page.fill(Concessional_TDSObject.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Concessional_TDSObject.LoginPage.Password, testdata.Password)
    await fixture.page.click(Concessional_TDSObject.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(Concessional_TDSObject.LoginPage.User_Name)
    const user_time = fixture.page.locator(Concessional_TDSObject.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)
    } catch (error) {
      console.log(error)
    }
  });

  When('User can able to click on Filter icon for workbench', async function () {
    await fixture.page.click(Concessional_TDSObject.Function.TDS_Filter)
  });

  When('User can able to click on decleared in Filter in Concessional TDS Number', async function () {
    const query_document = databasequrey.Query.Concessional_Request_Number ;
    const data_connection = await sql.executeQuery('FAS', query_document);

    if (data_connection.recordset.length > 0) {
            
     const TVJLD_Request_Number = data_connection.recordset[0].TVJLD_Request_Number;
        console.log('Lower Tax : ' + TVJLD_Request_Number);
        await fixture.page.click(Concessional_TDSObject.Function.WB_Filter_DocNo)
        await fixture.page.fill(Concessional_TDSObject.Function.WB_Filter_DocNo, TVJLD_Request_Number )
    } else {
        console.log('No data found in the result set');
    }
  });

  When('User can able to Approved on Concessional TDS', async function () {
    await fixture.page.waitForTimeout(1000)
    await fixture.page.hover(Concessional_TDSObject.Function.Mouse_Over)
    await fixture.page.click(Concessional_TDSObject.Function.TDS_WB_Approve)
  });

  When('User can able to Handel on Alert box', async function () {
    console.log(await fixture.page.textContent(Concessional_TDSObject.Function.TDS_WB_ApprovePopup_Head))
    await fixture.page.click(Concessional_TDSObject.Function.TDS_WB_ApprovePopup_Ok)
  });

  When('User can able to Rejected on Concessional TDS', async function () {
    await fixture.page.waitForTimeout(1000)
    await fixture.page.click(Concessional_TDSObject.Function.TDS_WB_Remarks)
    await fixture.page.fill(Concessional_TDSObject.Function.TDS_WB_Remarks, testdata.Remarks)
    await fixture.page.hover(Concessional_TDSObject.Function.Mouse_Over)
    await fixture.page.click(Concessional_TDSObject.Function.TDS_WB_Reject)
  });

  When('User can able to Handel to Alert Popup to creation', async function () {
    await fixture.page.waitForTimeout(3000)
    console.log(await fixture.page.textContent(Concessional_TDSObject.Function.TDS_WarningHead))
    console.log(await fixture.page.textContent(Concessional_TDSObject.Function.TDS_PopText))
    await fixture.page.click(Concessional_TDSObject.Function.TDS_Ok)
    
  });

  /*When('User can able to Handel to Alert Popup to creation', async function () {
    await fixture.page.waitForTimeout(3000)
    console.log(await fixture.page.textContent(Concessional_TDSObject.Function.TDS_WarningHead))
    console.log(await fixture.page.textContent(Concessional_TDSObject.Function.TDS_PopText))
    await fixture.page.click(Concessional_TDSObject.Function.TDS_Ok)
    
  });*/

  When('User can able to Handel on Alert box for Rejected', async function () {
    console.log(await fixture.page.textContent(Concessional_TDSObject.Function.TDS_WB_ApprovePopup_Head))
    await fixture.page.click(Concessional_TDSObject.Function.TDS_WB_RejectPopup_Ok)
  });