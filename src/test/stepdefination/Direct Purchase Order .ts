import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { fixture } from "../hooks/Pagefixture";
import { common_methods } from "../base/Baseclass";
import * as testdata from "../../main/testdata/testdata.json";
import * as sql from "../../main/database/database";
import { databasequrey } from "../../main/database/databasequrey";
import Direct_Purchase_Objects from "../Locater/Direct Purchase Objects";

setDefaultTimeout(150000);

const Base = new common_methods(fixture.page)

Given('User can able to Login Function to Direct Purchase Material Receipt Note in Department Job Creator', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    /* const query_document = databasequrey.Query.VGP_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name) */
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Direct_Purchase_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Direct_Purchase_Objects.LoginPage.Otheruser))
    await fixture.page.click(Direct_Purchase_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Direct_Purchase_Objects.LoginPage.Username, testdata.HQ_SSC_Scrutinizer)
    await fixture.page.fill(Direct_Purchase_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Direct_Purchase_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(Direct_Purchase_Objects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(Direct_Purchase_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to click on create and Selected to Direct Purchase', async function () {
    await fixture.page.click(Direct_Purchase_Objects.Function.create)
    console.log(await fixture.page.textContent(Direct_Purchase_Objects.Function.directPurchase))
    await fixture.page.click(Direct_Purchase_Objects.Function.directPurchase)
  });

  When('User can able to declared to Job and Warehouse', async function () {

    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Direct_Purchase_Objects.Function.job)
    await fixture.page.fill(Direct_Purchase_Objects.Function.job,'LE21D032')
    console.log (await fixture.page.textContent(Direct_Purchase_Objects.Function.select))
    await fixture.page.click(Direct_Purchase_Objects.Function.select)

  });

  When('User can able to declared to Required for General or P&M', async function () {
    await fixture.page.click(Direct_Purchase_Objects.Function.required)
    console.log (await fixture.page.textContent(Direct_Purchase_Objects.Function.select))
    await fixture.page.click(Direct_Purchase_Objects.Function.select)
  });

  When('User can able to declared to Consignor Details to Vendor Details', async function () {
    
    await fixture.page.click(Direct_Purchase_Objects.Function.vendorCard)
    await fixture.page.click(Direct_Purchase_Objects.Function.vendorSearchInput)
    await fixture.page.fill(Direct_Purchase_Objects.Function.vendorSearchInput,'SMT00064')
    await fixture.page.click(Direct_Purchase_Objects.Function.cardSearch)
    await fixture.page.waitForTimeout(10000)
    await fixture.page.click(Direct_Purchase_Objects.Function.selectCard)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Direct_Purchase_Objects.Function.ok)

  });

  When('User can able to click on Material card from Material Details', async function () {
    await fixture.page.click(Direct_Purchase_Objects.Function.card)
  });

  When('User can able to declared to Material Category and Group', async function () {
    await fixture.page.click(Direct_Purchase_Objects.Function.category)
    await fixture.page.fill(Direct_Purchase_Objects.Function.category,'stati')
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Direct_Purchase_Objects.Function.select)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Direct_Purchase_Objects.Function.group)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Direct_Purchase_Objects.Function.group)
    await fixture.page.fill(Direct_Purchase_Objects.Function.group,'3o21')
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Direct_Purchase_Objects.Function.select)


  });

  When('User can able to choose to item from material group and category', async function () {
   
    await fixture.page.click(Direct_Purchase_Objects.Function.chooseItem)
    await fixture.page.fill(Direct_Purchase_Objects.Function.chooseItem,'3O21M0004000001')
    await fixture.page.waitForTimeout(3000)
    console.log(await fixture.page.textContent(Direct_Purchase_Objects.Function.selectedItem))
    await fixture.page.dblclick(Direct_Purchase_Objects.Function.selectedItem)
    await fixture.page.waitForTimeout(5000)
    await fixture.page.click(Direct_Purchase_Objects.Function.post)
  });

  When('User can able to declared to MRN Quantiy', async function () {
    await fixture.page.click(Direct_Purchase_Objects.Function.mrnQty)
    await fixture.page.fill(Direct_Purchase_Objects.Function.mrnQty,'1')
  });

  When('User can able to declared to costpackage and WBS', async function () {
    await fixture.page.click(Direct_Purchase_Objects.Function.costPackage)
    await fixture.page.fill(Direct_Purchase_Objects.Function.costPackage,'START')
    console.log(await fixture.page.textContent(Direct_Purchase_Objects.Function.select))
    await fixture.page.click(Direct_Purchase_Objects.Function.select)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Direct_Purchase_Objects.Function.wbs)
    console.log(await fixture.page.textContent(Direct_Purchase_Objects.Function.select))
    await fixture.page.click(Direct_Purchase_Objects.Function.select)

  });

  When('User can able to declared to Rate', async function () {
    await fixture.page.click(Direct_Purchase_Objects.Function.rate)
    await fixture.page.fill(Direct_Purchase_Objects.Function.rate,'10')
  });

  When('User can able to verify on HSN Number', async function () {
    await fixture.page.waitForTimeout(3000)
    const Scroll_Right = fixture.page.locator(Direct_Purchase_Objects.Function.totalValue)
    await Scroll_Right.scrollIntoViewIfNeeded()
    await fixture.page.click(Direct_Purchase_Objects.Function.hsn)
    // await fixture.page.waitForTimeout(3000)
    // console.log(await fixture.page.innerText('HSN : '+ Direct_Purchase_Objects.Function.Select_hSn))
    // await fixture.page.click(Direct_Purchase_Objects.Function.Select_hSn)
    
  });

  When('User can able to Verify on TAX Amount', async function () {
    console.log('')
    // console.log(await fixture.page.getAttribute('Tax Amount : '+Direct_Purchase_Objects.Function.tax, "aria-valuenow"))
  });

  When('User can able to Verify on Total Amount', async function () {
    console.log('')
    // console.log(await fixture.page.getAttribute('Total Amount : '+Direct_Purchase_Objects.Function.totalValue, "aria-valuenow"))
  });

  When('User can able to declared to DC Details Bill Number Bill Date and Batch Number', async function () {
    await fixture.page.click(Direct_Purchase_Objects.Function.billNumber)
    try {
      const query_document = databasequrey.Query.Invoice_Number_Datebase ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      await fixture.page.waitForTimeout(5000)
      const DatePartString = await data_connection.recordset[0].DatePartString;
      console.log('Bill Number : ' + DatePartString)
      await fixture.page.fill(Direct_Purchase_Objects.Function.billNumber, DatePartString)
    } catch (error) {
      console.log(error)
    }
    await fixture.page.click(Direct_Purchase_Objects.Function.billCalendar)
    await fixture.page.click(Direct_Purchase_Objects.Function.billCalendarDate)
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Direct_Purchase_Objects.Function.batchNumber)
    await fixture.page.fill(Direct_Purchase_Objects.Function.batchNumber, 'D1')



  });

  When('User can able to click on submit in Direct Purchase for Material Receipt Note', async function () {
    await fixture.page.click(Direct_Purchase_Objects.Function.submit)
    console.log(await fixture.page.textContent(Direct_Purchase_Objects.Function.header))
    console.log(await fixture.page.textContent(Direct_Purchase_Objects.Function.body))
    await fixture.page.click(Direct_Purchase_Objects.Function.popupOk)
  });

  Given('User can able to Login Function to Direct Purchase Material Receipt Note in Department Job Approver', async function () {
    
    let Login_User_Name;
    try {
      await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Direct_Purchase_Approval;
    const data_connection = await sql.executeQuery('FAS', query_document);
    const HMRN_MRN_Number = await data_connection.recordset[0].HMRN_MRN_Number;
    console.log('Approval Pending Document Number : ' + HMRN_MRN_Number)
    const query = `
    SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
    INNER JOIN EIP40AWM.ACS.ACS_M_Users
    ON MUSER_USER_ID = TDF_RECEIVER_UID
    WHERE TDF_Document_Reference_No = '${HMRN_MRN_Number}'
    AND TDF_ISActive = 'Y'  `;
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Direct_Purchase_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Direct_Purchase_Objects.LoginPage.Otheruser))
    await fixture.page.click(Direct_Purchase_Objects.LoginPage.Otheruser)
    await fixture.page.fill(Direct_Purchase_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Direct_Purchase_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Direct_Purchase_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(Direct_Purchase_Objects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(Direct_Purchase_Objects.LoginPage.Time_User_Login))
    } catch (error) {
      console.log(error)
    }
  });

  When('User can able to click to Filter Icon from Direct Purchase', async function () {
    await fixture.page.click(Direct_Purchase_Objects.Function.filterIconA)
  });

  When('User can able to declared lasted Direct Purchase Number for Filter', async function () {
    await fixture.page.click(Direct_Purchase_Objects.Function.fAdNo)
    try {
      const query_document = databasequrey.Query.Direct_Purchase_Approval ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      const HMRN_MRN_Number = await data_connection.recordset[0].HMRN_MRN_Number;
      console.log('MRN Number : ' + HMRN_MRN_Number)
      await fixture.page.fill(Direct_Purchase_Objects.Function.fAdNo, HMRN_MRN_Number)
    } catch (error) {
      console.log(error)
    }
  });

  When('User can able to click on Direct Purchase Number view', async function () {
    await fixture.page.waitForTimeout(3000)
    await fixture.page.hover(Direct_Purchase_Objects.Function.approveDocumentView)
    await fixture.page.click(Direct_Purchase_Objects.Function.approveDocumentView)
  });

  When('User can able to Direct Purchase Approved', async function () {
    await fixture.page.waitForTimeout(10000)
    await fixture.page.click(Direct_Purchase_Objects.Function.approveDocument)
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Direct_Purchase_Objects.Function.yesButton)
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Direct_Purchase_Objects.Function.workBenchOkButton)
  });