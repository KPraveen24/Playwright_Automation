import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { fixture } from "../hooks/Pagefixture";
import { common_methods } from "../base/Baseclass";
import * as testdata from "../../main/testdata/testdata.json";
import * as sql from "../../main/database/database";
import { databasequrey } from "../../main/database/databasequrey";
import VFS_Objects from "../Locater/VFS_Objects";
import VGP_Objects from "../Locater/VGP_Object";

setDefaultTimeout(150000);

const Base = new common_methods(fixture.page)
let newPage: {
  bringToFront(): unknown;
  fill(Remark: string, Remarks: string): unknown;
  hover(MouseOver: string): unknown;
  click(All_link: string): unknown; textContent: (arg0: string) => void; waitForLoadState: () => any; url: () => any; 
}
Given('User can able to Login Treasury Creator on Vendor Finance System', async function () {
      
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VFS_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(VFS_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VFS_Objects.LoginPage.Otheruser))
    await fixture.page.click(VFS_Objects.LoginPage.Otheruser);
    await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to Click on Toggle button for Order', async function () {
    console.log ('Action On : ' + await fixture.page.textContent(VFS_Objects.Function.Order_Button))
    await fixture.page.click(VFS_Objects.Function.Order_Button)
  });

  When('User can able to Click on Advance search icon', async function () {
    await fixture.page.click(VFS_Objects.Advance_Search.Advance_search_icon)
  });

  When('User can able to Select on Order Type for Advance search', async function () {
    await fixture.page.click(VFS_Objects.Advance_Search.Advance_search_order_type)
    await fixture.page.fill(VFS_Objects.Advance_Search.Advance_search_order_type, 'PO')
    await fixture.page.click(VFS_Objects.Advance_Search.Drop_Down_select)
  });

  When('User can able to declared on Order Number for Advance search', async function () {

        let DPOPT_PO_Number
        await fixture.page.click(VFS_Objects.Advance_Search.Advance_search_order_number)
        const query_document = databasequrey.Query.VFS_Creation ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          DPOPT_PO_Number = data_connection.recordset[0].DPOPT_PO_Number;
          console.log('DB PO Number : ' + DPOPT_PO_Number);
        
        } else {
            console.log('No data found in the result set');
        }
        await fixture.page.fill(VFS_Objects.Advance_Search.Advance_search_order_number, DPOPT_PO_Number)

  });


  When('User can able to declared on VFS Number for Advance search for Link', async function () {

        let HVF_VFS_Number
        await fixture.page.click(VFS_Objects.Advance_Search.Advance_search_order_number)
        const query_document = databasequrey.Query.VFS_All_Tab_Linked ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          HVF_VFS_Number = data_connection.recordset[0].HVF_VFS_Number;
          console.log('VFS Number : ' + HVF_VFS_Number);
        
        } else {
            console.log('No data found in the result set');
        }
        await fixture.page.fill(VFS_Objects.Advance_Search.Advance_search_order_number, HVF_VFS_Number)

  });

  When('User can able to declared on VFS Number for Advance search for Export to Bank', async function () {

        let HVF_VFS_Number
        await fixture.page.click(VFS_Objects.Advance_Search.Advance_search_order_number)
        const query_document = databasequrey.Query.VFS_ALL_Tab_Export_Bank ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          HVF_VFS_Number = data_connection.recordset[0].HVF_VFS_Number;
          console.log('VFS Number : ' + HVF_VFS_Number);
        
        } else {
            console.log('No data found in the result set');
        }
        await fixture.page.fill(VFS_Objects.Advance_Search.Advance_search_order_number, HVF_VFS_Number)

  });

  When('User can able to declared on VFS Number for Advance search for Acceptance by Bank', async function () {

        let HVF_VFS_Number
        await fixture.page.click(VFS_Objects.Advance_Search.Advance_search_order_number)
        const query_document = databasequrey.Query.VFS_All_Tab_Acceptance_Bank ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          HVF_VFS_Number = data_connection.recordset[0].HVF_VFS_Number;
          console.log('VFS Number : ' + HVF_VFS_Number);
        
        } else {
            console.log('No data found in the result set');
        }
        await fixture.page.fill(VFS_Objects.Advance_Search.Advance_search_order_number, HVF_VFS_Number)

  });

  When('User can able to Click on Advance search to search Icon', async function () {
    // await fixture.page.fill(VFS_Objects.Function.List_Record,'360')
    await fixture.page.click(VFS_Objects.Advance_Search.search_icon)
  });

  When('User can able to Click on Filter Icon for Vendor Finance System', async function () {
    await fixture.page.click(VFS_Objects.Function.Filter)
  });

  When('User can able to List out to Purchase Order and check on Hold or UnHold', async function () {
    await fixture.page.click(VFS_Objects.Function.Filter_Hold)
    await fixture.page.fill(VFS_Objects.Function.Filter_Hold, 'Unhold')
  });

  When('User can able to List out to Purchase Order to Link Order', async function () {

    await fixture.page.waitForTimeout(3000)
    await fixture.page.hover(VFS_Objects.Function.MouseOver)
    await fixture.page.click(VFS_Objects.Function.LinkOrder)
  });

  When('User can able to Select on VFS Bank to Linked in Order Number', async function () {
    await fixture.page.click(VFS_Objects.Function.SelectBank)
    console.log (await fixture.page.textContent(VFS_Objects.Function.Bank_Name))
    await fixture.page.click(VFS_Objects.Function.submit)
  });

  When('User can able to Handel to Alert Box', async function () {

    await fixture.page.click(VFS_Objects.Function.Yes)
    console.log(await fixture.page.textContent(VFS_Objects.Function.Header))
    await fixture.page.click(VFS_Objects.Function.Popup_Ok)
  });

  When('User can able to Validated on DS Code and DS Code Description for Vendor Finance System', async function () {
    
    const query_document = databasequrey.Query.VFS_DS_Code ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const HVF_DS_Code = data_connection.recordset[0].HVF_DS_Code;
      console.log('DS Code Validated : ' + HVF_DS_Code);
    
    } else {
        console.log('No data found in the result set');
    }

  });

  When('User can able to Validated on Data Insert on Data Base for Vendor Finance System', async function () {
        
    const query = `select MDOCS_DS_Code,MDOCS_Description  from EIP40FIN.COM.GEN_M_Document_Status where MDOCS_DT_Code ='30160'`;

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

  Given('User can able to Login IC Treasury Manager On Vendor Finance System', async function () {
        
    let Login_User_Name;
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VFS_Link_Approval ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    const VPH_Number = await data_connection.recordset[0].HVF_VFS_Number;
    console.log('VFS Number pending to Approve : ' + VPH_Number)
    const query = `
    SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
    INNER JOIN EIP40AWM.ACS.ACS_M_Users
    ON MUSER_USER_ID = TDF_RECEIVER_UID
    WHERE TDF_Document_Reference_No = '${VPH_Number}'
    AND TDF_ISActive = 'Y'  `;
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    await fixture.page.click(VFS_Objects.LoginPage.Otheruser)
    await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Loging User Name : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
    console.log('User Login Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to VFS Link to Toggle button to click on VFS Link', async function () {
    await fixture.page.waitForTimeout(3000)
    try {
    console.log(await fixture.page.textContent(VFS_Objects.Function.All_link))
    await fixture.page.click(VFS_Objects.Function.All_link)
    } catch (error) {
      newPage.textContent(VFS_Objects.Function.All_link)
      newPage.click(VFS_Objects.Function.All_link)
    }
  });

  When('User can able to select to VFS Reference no', async function () {
    await fixture.page.waitForTimeout(3000)
    try {
      await fixture.page.click(VFS_Objects.Function.Select_VFS_Link)
    } catch (error) {
      newPage.click(VFS_Objects.Function.Select_VFS_Link)
    }
  });

  When('User can able to Approve for Link Order to Bank based on Level IC Treasury Manager', async function () {

    await fixture.page.waitForTimeout(3000)
    await fixture.page.hover(VFS_Objects.Function.VFS_MouseOver)
    await fixture.page.click(VFS_Objects.Function.Approve)
  });

  When('User can able to Handel on Alert Box For Vendor Finance Finance', async function () {
    
    await fixture.page.waitForTimeout(3000)
    console.log (await fixture.page.textContent(VFS_Objects.Function.Header))
    await fixture.page.click(VFS_Objects.Function.Yes)
    await fixture.page.waitForTimeout(3000)
    console.log (await fixture.page.textContent(VFS_Objects.Function.PopUp_Header))
    console.log (await fixture.page.textContent(VFS_Objects.Function.Popup_Details))
    await fixture.page.click(VFS_Objects.Function.Popup_Close)

  });

  Given('User can able to Login HQ - Treasury Approver on Vendor Finance System', async function () {
        
    let Login_User_Name;
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VFS_Link_Approval ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    const VPH_Number = await data_connection.recordset[0].HVF_VFS_Number;
    console.log('VFS Number pending to Approve : ' + VPH_Number)
    const query = `
    SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
    INNER JOIN EIP40AWM.ACS.ACS_M_Users
    ON MUSER_USER_ID = TDF_RECEIVER_UID
    WHERE TDF_Document_Reference_No = '${VPH_Number}'
    AND TDF_ISActive = 'Y'  `;
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    await fixture.page.click(VFS_Objects.LoginPage.Otheruser)
    await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Loging User Name : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
    console.log('User Login Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to VSF Link Order Number Get', async function () {
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(VFS_Objects.Function.A_Filter)

    const query_document = databasequrey.Query.VFS_Link_Approval ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const HVF_DS_Code = data_connection.recordset[0].HVF_VFS_Number;
      console.log('VFS Link Number : ' + HVF_DS_Code);

      await fixture.page.fill(VFS_Objects.Function.A_F_No, HVF_DS_Code )      
      

    
    } else {
        console.log('No data found in the result set');
    }

      [newPage] = await Promise.all([
      fixture.page.context().waitForEvent("page"), 
      await fixture.page.click(VFS_Objects.Function.A_F_No_Mouseover)
    ]);   
    await newPage.waitForLoadState();   
    console.log("Window URL: ", newPage.url());     
    await newPage.bringToFront();  
    
  });

  When('User can able to Approve for Link Order to Bank based on Level HQ - Treasury Approver', async function () {
    await fixture.page.waitForTimeout(3000)
    try {
      await fixture.page.hover(VFS_Objects.Function.VFS_MouseOver)
      await fixture.page.click(VFS_Objects.Function.Approve)
    } catch (error) {
      await newPage.hover(VFS_Objects.Function.VFS_MouseOver)
      await newPage.click(VFS_Objects.Function.Approve)
    }
  });

  When('User can able to Reject for Link Order to Bank based on Level HQ - Treasury Approver', async function () {
    await fixture.page.waitForTimeout(3000)
    try {
      await fixture.page.fill(VFS_Objects.Function.Remark , testdata.Remarks)
      await fixture.page.hover(VFS_Objects.Function.VFS_MouseOver)
      await fixture.page.click(VFS_Objects.Function.Rejected)
    } catch (error) {
      
      await newPage.fill(VFS_Objects.Function.Remark , testdata.Remarks)
      await newPage.hover(VFS_Objects.Function.VFS_MouseOver)
      await newPage.click(VFS_Objects.Function.Rejected)
    }
  });

  Given('User can able to Login Treasury for Rejected VFS Number to Resubmit', async function () {
     
    let Login_User_Name;
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VFS_Rejected_Edit ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    const VPH_Number = await data_connection.recordset[0].HVF_Inserted_By;
    console.log('VFS Number pending to Approve : ' + VPH_Number)
    const query = `select MUSER_Login_Name from EIP40AWM. ACS.ACS_M_Users  
    where MUSER_User_ID = '${VPH_Number}'
    and muser_company_code = 1 and Muser_isactive = 'Y' `;
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    await fixture.page.click(VFS_Objects.LoginPage.Otheruser)
    await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Loging User Name : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
    console.log('User Login Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))
  
  });

  When('User can able to Verify on Filter Status for Vendor Finance System', async function () {
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(VFS_Objects.Function.status_fIlter)
    await fixture.page.fill(VFS_Objects.Function.status_fIlter , 'Reject')
    
  });

  When('User can able to Edit the Link Order', async function () {

    await fixture.page.hover(VFS_Objects.Function.VFS_MouseOver)
    await fixture.page.click(VFS_Objects.Function.Edit)
  });

  When('User can able to Click on Submit on Vendor Finance System', async function () {

    await fixture.page.click(VFS_Objects.Function.submit)
  });

  When('User can able to declared on Filter in Document Number for Vendor Finance System', async function () {

    await fixture.page.click(VFS_Objects.Function.A_F_No)
    const query_document = databasequrey.Query.VFS_Rejected_Edit ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const HVF_DS_Code = data_connection.recordset[0].HVF_VFS_Number;
      console.log('VFS Number : ' + HVF_DS_Code);
      await fixture.page.fill(VFS_Objects.Function.A_F_No, HVF_DS_Code)
    
    } else {
        console.log('No data found in the result set');
    }

  });

  When('User can able to Verify on Filter Status Cancel for Vendor Finance System', async function () {
    await fixture.page.click(VFS_Objects.Function.status_fIlter)
    await fixture.page.fill(VFS_Objects.Function.status_fIlter , 'creat')  
  });

  When('User can able to cancel the Link Order', async function () {
    await fixture.page.hover(VFS_Objects.Function.MouseOver)
    await fixture.page.click(VFS_Objects.Function.cancel)
  });

  Given('User can able to Login Treasury for cancel for Vendor Finance System', async function () {
     
    let Login_User_Name;
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VFS_Cancel ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    const VPH_Number = await data_connection.recordset[0].HVF_Inserted_By;
    console.log('VFS Number pending to Approve : ' + VPH_Number)
    const query = `select MUSER_Login_Name from EIP40AWM. ACS.ACS_M_Users  
    where MUSER_User_ID = '${VPH_Number}'
    and muser_company_code = 1 and Muser_isactive = 'Y' `;
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    await fixture.page.click(VFS_Objects.LoginPage.Otheruser)
    await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Loging User Name : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
    console.log('User Login Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))
  
  });

  When('User can able click to Add to VFS Bank Account', async function () {
    await fixture.page.click(VFS_Objects.Function.Bank)
  });

  When('User can able clik on Bank Name or IFSC Code', async function () {
    await fixture.page.click(VFS_Objects.Function.Requesttag)
  });

  When('User can able to Decleare Bank Name and Branch Name', async function () {

    let bankNameCreated = "Random", bankNameDetails = " "

    await fixture.page.click(VFS_Objects.Function.Bank_Name_Create)
    await fixture.page.waitForTimeout(2000); 

    if (bankNameCreated === "Manual") {
      const dropdownResult = await fixture.page.locator(VFS_Objects.Function.Selected_DropDown).allTextContents()
      
      for (let text of dropdownResult) {
        if (text === bankNameDetails) {
          await fixture.page.locator(`text=${text}`).click();
          console.log(`Bank Name selected: ${bankNameDetails}`);
          break;
        }
      }
    } else if (bankNameCreated === "Random") {
      const dropdownResultCustomer = await fixture.page.locator(VFS_Objects.Function.Selected_DropDown).allTextContents();
      const randomIndex = Math.floor(Math.random() * dropdownResultCustomer.length);
      const randomBank = dropdownResultCustomer[randomIndex];

      console.error(`VFS Bank List: ${randomIndex}`);
      console.error(`VFS Bank Description: ${randomBank}`);

      await fixture.page.locator(`text=${randomBank}`).click();
      console.log(`Selected VFS Bank: ${randomBank}`);
    }


    await fixture.page.waitForTimeout(2000); 
    await fixture.page.click(VFS_Objects.Function.Branch_Name)

    const dropdownResultCustomer = await fixture.page.locator(VFS_Objects.Function.Selected_DropDown).allTextContents();
    const randomIndex = Math.floor(Math.random() * dropdownResultCustomer.length);
    const randomBranch = dropdownResultCustomer[randomIndex];

    console.error(`Branch Name: ${randomIndex}`);
    console.error(`Branch Description: ${randomBranch}`);

    await fixture.page.locator(`text=${randomBranch}`).click();
    console.log(`Selected Branch Name: ${randomBranch}`);
  
  });

  When('User can able to Add to Bank Details for Payee Name', async function () {
    await fixture.page.click(VFS_Objects.Function.Payee_Name)
    await fixture.page.fill(VFS_Objects.Function.Payee_Name, testdata.Payee)
  });

  When('User can able to Add to Bank Details for Currency', async function () {

    await fixture.page.click(VFS_Objects.Function.currency)
    let bankNameCreated = "Random", bankNameDetails = "INR"

    await fixture.page.click(VFS_Objects.Function.Bank_Name_Create)
    await fixture.page.waitForTimeout(2000); 

    if (bankNameCreated === "Manual") {
      const dropdownResult = await fixture.page.locator(VFS_Objects.Function.Selected_DropDown).allTextContents()
      
      for (let text of dropdownResult) {
        if (text === bankNameDetails) {
          await fixture.page.locator(`text=${text}`).click();
          console.log(`Bank Name selected: ${bankNameDetails}`);
          break;
        }
      }
    } else if (bankNameCreated === "Random") {
      const dropdownResultCustomer = await fixture.page.locator(VFS_Objects.Function.Selected_DropDown).allTextContents();
      const randomIndex = Math.floor(Math.random() * dropdownResultCustomer.length);
      const randomBank = dropdownResultCustomer[randomIndex];

      console.error(`VFS Bank List: ${randomIndex}`);
      console.error(`VFS Bank Description: ${randomBank}`);

      await fixture.page.locator(`text=${randomBank}`).click();
      console.log(`Selected VFS Bank: ${randomBank}`);
    }


  });

  When('User can able to Add to Bank Details for Account Number', async function () {
    await fixture.page.click(VFS_Objects.Function.AC_No)
    await fixture.page.fill (VFS_Objects.Function.AC_No, testdata.Account_No)
  });

  When('User can able to Add to Bank Details for Original Limit', async function () {
    await fixture.page.click(VFS_Objects.Function.orignial_Amount)
    await fixture.page.fill(VFS_Objects.Function.orignial_Amount, testdata.Orginal_Amount)
  });

  When('User can able to click on ADD Icon', async function () {
    await fixture.page.click(VFS_Objects.Function.Add)
  });

  When('User can able to click on submit to VFS Bank Created', async function () {
    await fixture.page.click(VFS_Objects.Function.submit)
  });
  When('User can able to Handel to Alert Box for Bank Creation', async function () {

    await fixture.page.click(VFS_Objects.Function.Yes)
    console.log(await fixture.page.textContent(VFS_Objects.Function.PopUp_Header))
    console.log(await fixture.page.textContent(VFS_Objects.Function.Popup_Details))
    await fixture.page.click(VFS_Objects.Function.Popup_Close)

  });

  Given('User can able to Login Treasury Creator for Export to Bank', async function () {
          
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VFS_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(VFS_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VFS_Objects.LoginPage.Otheruser))
    await fixture.page.click(VFS_Objects.LoginPage.Otheruser);
    await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))

  });

  Given('User able to Login Treasury Creator for Vendor Finance System Acceptance', async function () {
          
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VFS_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(VFS_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VFS_Objects.LoginPage.Otheruser))
    await fixture.page.click(VFS_Objects.LoginPage.Otheruser);
    await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to click on Export to Bank', async function () {
    await fixture.page.click(VFS_Objects.Function.Export_to_Bank)
  });

  When('User can able to Decleare to Due Date', async function () {
    console.log('Due Date Selected')
  });

  When('User can able to click to Export to Bank', async function () {
    await fixture.page.hover(VFS_Objects.Function.MouseOver)
    await fixture.page.click(VFS_Objects.Function.Export)
  });

  When('User can able to Validate to Alert Box for Export to Bank', async function () {
    
    await fixture.page.click(VFS_Objects.Function.Yes)
    console.log(await fixture.page.textContent(VFS_Objects.Function.PopUp_Header))
    console.log(await fixture.page.textContent(VFS_Objects.Function.Popup_Details))
    await fixture.page.click(VFS_Objects.Function.Popup_Close)
  });

  When('User can able to Validated on DS Code and DS Code Description for Vendor Finance System Export to Bank', async function () {
    
    const query_document = databasequrey.Query.VFS_Export_Bank_DS_Code ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const HVF_DS_Code = data_connection.recordset[0].DVF_DS_Code;
      console.log('DS Code Validated : ' + HVF_DS_Code);
    
    } else {
        console.log('No data found in the result set');
    }
  });

  Given('User can able to Login Treasury Ic Manager for Export to Bank Approval', async function () {
         
    let Login_User_Name;
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VFS_Export_Bank_Approval ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    const VPH_Number = await data_connection.recordset[0].DVF_VFS_Link_Number;
    console.log('VFS Number pending to Approve : ' + VPH_Number)
    const query = `
    SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
    INNER JOIN EIP40AWM.ACS.ACS_M_Users
    ON MUSER_USER_ID = TDF_RECEIVER_UID
    WHERE TDF_Document_Reference_No = '${VPH_Number}'
    AND TDF_ISActive = 'Y'  `;
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    await fixture.page.click(VFS_Objects.LoginPage.Otheruser)
    await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Loging User Name : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
    console.log('User Login Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to select to VFS Reference Mouse over to Approve', async function () {
    await fixture.page.hover(VFS_Objects.Function.MouseOver)
    
  });

  When('User can able to select to VFS Export to Bank Approve', async function () {
    await fixture.page.click(VFS_Objects.Function.Approve)
    
  });

  When('User can able to click on Accetance by Bank', async function () {
    await fixture.page.click(VFS_Objects.Function.Acceptance)
    
  });

  When('User can able to select to Acceptance Reference Number Check Box', async function () {
    await fixture.page.click(VFS_Objects.Function.Select_VFS_Link)
    
  });

  When('User can able to Decleare to Due Date  for Acceptance', async function () {
    const toright = fixture.page.locator(VFS_Objects.Function.Accep_DueDate)
    await toright.scrollIntoViewIfNeeded()
    await toright.click()
    await fixture.page.click(VFS_Objects.Function.Today)
    
  });

  When('User can able to Approve to Acceptance by bank', async function () {
    await fixture.page.hover(VFS_Objects.Function.MouseOver)
    await fixture.page.click(VFS_Objects.Function.Approve)
    
  });

  When('User can able to Reject to Acceptance by bank', async function () {
    await fixture.page.hover(VFS_Objects.Function.MouseOver)
    await fixture.page.click(VFS_Objects.Function.Rejected)
    
  });

  When('User can able to select to VFS Export to Bank Reject', async function () {
    await fixture.page.hover(VFS_Objects.Function.MouseOver)
    await fixture.page.click(VFS_Objects.Function.Rejected)    
  });

  When('User can able to Validated on DS Code and DS Code Description for Vendor Finance System Acceptance', async function () {
    
    const query_document = databasequrey.Query.VFS_Acceptance_Bank_DS_Code ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const HVF_DS_Code = data_connection.recordset[0].DVF_DS_Code;
      console.log('DS Code Validated : ' + HVF_DS_Code);
    
    } else {
        console.log('No data found in the result set');
    }
  });

  Given('User can able to Login Treasury Creator on Vendor Finance System Work Order', async function () {
      
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VFS_WO ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(VFS_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VFS_Objects.LoginPage.Otheruser))
    await fixture.page.click(VFS_Objects.LoginPage.Otheruser);
    await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to declared on Order Number for Advance search Work Order', async function () {

    let DWOPT_WO_Number
    await fixture.page.click(VFS_Objects.Advance_Search.Advance_search_order_number)
    const query_document = databasequrey.Query.VFS_WO ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      DWOPT_WO_Number = data_connection.recordset[0].DWOPT_WO_Number;
      console.log('DB PO Number : ' + DWOPT_WO_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(VFS_Objects.Advance_Search.Advance_search_order_number, DWOPT_WO_Number)

});

When('User can able to Select on Order Type for Advance search on Work Order', async function () {

  await fixture.page.click(VFS_Objects.Advance_Search.Advance_search_order_type)
  await fixture.page.fill(VFS_Objects.Advance_Search.Advance_search_order_type, 'WO')
  await fixture.page.click(VFS_Objects.Advance_Search.Drop_Down_select)

});

When('User can able to click on All tab', async function () {

  await fixture.page.waitForTimeout(4000)
  console.log(await fixture.page.textContent(VFS_Objects.Function.All))
  await fixture.page.click(VFS_Objects.Function.All)
});

When('User can able to Check on link', async function () {

  await fixture.page.waitForTimeout(4000)
  console.log(await fixture.page.textContent(VFS_Objects.Function.All_link))
  await fixture.page.click(VFS_Objects.Function.All_link)
});

When('User can verfied to Document Attachment view', async function () {
  
  await fixture.page.waitForTimeout(5000);
  const noRecord = fixture.page.locator(VFS_Objects.Function.No_records_available);
  const okButton = fixture.page.locator(VFS_Objects.Function.Popup_Ok);
  const attachmentLink = fixture.page.locator(VFS_Objects.Function.All_Document_Attachment);
  const popupClose = fixture.page.locator(VFS_Objects.Function.Close);

  if (await noRecord.count() === 0) {
    
    await fixture.page.hover(VFS_Objects.Function.MouseOver);
    await attachmentLink.click();

    await fixture.page.waitForTimeout(2000);
    if (await okButton.isVisible() && await okButton.isEnabled()) {
      await okButton.click();
    } else {
      console.log('No document available for this record');
    }

    if (await popupClose.isVisible()) {
      await popupClose.click();
    }else{
      console.log('No document available for this record');
    }

  } else {
    console.log('No_records_available element is present — skipping document interaction');
  }


});

When('User can able check on work flow trace', async function () {
  
  
  await fixture.page.waitForTimeout(4000)
  try {

    const isNoRecordsAvailable = await fixture.page.locator(VFS_Objects.Function.No_records_available).isVisible();
    
    if (isNoRecordsAvailable) {
        try {

          await fixture.page.hover(VFS_Objects.Function.MouseOver)
          await fixture.page.click(VFS_Objects.Function.All_Work_Trace) 

        } catch (error) {
            console.log("No");
        }

        const workflowElements = await fixture.page.$$(VFS_Objects.Function.WorkFlow_Trace)
        for (const element of workflowElements) {
            console.error("Work Flow Level: " + await element.innerText());
        }

        await fixture.page.click(VFS_Objects.Function.All)
    } else {
        console.log("Present in Page: No records available.");
    }
} catch (error) {
    console.log("Present in Page: No records available.");
}
});

When('User can able to Check on Export to Bank', async function () {

  await fixture.page.waitForTimeout(4000)
  console.log(await fixture.page.textContent(VFS_Objects.Function.All_export_Bank))
  await fixture.page.click(VFS_Objects.Function.All_export_Bank)
});

When('User can able to Check on Acceptance by', async function () {

  await fixture.page.waitForTimeout(4000)
  console.log(await fixture.page.textContent(VFS_Objects.Function.All_Acceptance))
  await fixture.page.click(VFS_Objects.Function.All_Acceptance)
});

When('User can able to Click on Report', async function () {
  await fixture.page.waitForTimeout(4000)
  console.log(await fixture.page.textContent(VFS_Objects.Function.Report))
  await fixture.page.click(VFS_Objects.Function.Report)
});

When('User can able to decleared on Bank', async function () {

  try {
  await fixture.page.waitForTimeout(5000)
  await fixture.page.hover(VFS_Objects.Function.Report_Bank)
  await fixture.page.click(VFS_Objects.Function.Report_Bank)
  await fixture.page.waitForTimeout(3000)
  let bankNameCreated = "Random", bankNameDetails = "INR"
  if (bankNameCreated === "Manual") {
    const dropdownResult = await fixture.page.locator(VFS_Objects.Function.Selected_DropDown).allTextContents()
    
    for (let text of dropdownResult) {
      if (text === bankNameDetails) {
        await fixture.page.locator(`text=${text}`).click();
        console.log(`Bank Name selected: ${bankNameDetails}`);
        break;
      }
    }
  } else if (bankNameCreated === "Random") {
    const dropdownResultCustomer = await fixture.page.locator(VFS_Objects.Function.Selected_DropDown).allTextContents();
    const randomIndex = Math.floor(Math.random() * dropdownResultCustomer.length);
    const randomBank = dropdownResultCustomer[randomIndex];

    console.error(`VFS Bank List: ${randomIndex}`);
    console.error(`VFS Bank Description: ${randomBank}`);

    await fixture.page.locator(`text=${randomBank}`).click();
    console.log(`Selected VFS Bank: ${randomBank}`);
  }
  } catch (error) {
    console.log('');
    
  }
  
});

When('User can able to decleared on Date', async function () {
  await fixture.page.click(VFS_Objects.Function.Report_Date)
});

When('User can able click on Go icon', async function () {
  await fixture.page.click(VFS_Objects.Function.go)
});

When('User can able to View on VFS Report', async function () { 

  let reportHeader,reportViewDetails

  await fixture.page.waitForTimeout(3000)
  const reportViewHeaders = await fixture.page.$$(VFS_Objects.Function.Repor_View_Header);
  const number = reportViewHeaders.length;
  console.error(number);

  try {
    const reportViews = await fixture.page.$$(VFS_Objects.Function.Repor_View);
    const viewNumber = reportViews.length;
    console.error(viewNumber);
  } catch (e) {
    console.log('Not Present in any details');
  }

  try {
    const reportViewHeaders = await fixture.page.$$(VFS_Objects.Function.Repor_View_Header);

    for (const header of reportViewHeaders) {
      reportHeader = await header.textContent();
      console.error(reportHeader);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  } catch (e) {
    console.log('No Record Available');
  }

  try {
    const reportViews = await fixture.page.$$(VFS_Objects.Function.Repor_View);

    for (const view of reportViews) {
      reportViewDetails = await view.textContent();
      console.error(reportViewDetails);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    console.error(`${reportHeader} : ${reportViewDetails}`);
    await new Promise(resolve => setTimeout(resolve, 3000));
  } catch (e) {
    console.log('No record available');
  }
});

When('User can able to Selected on Bank', async function () {
  await fixture.page.click(VFS_Objects.Function.SelectBank_ExporttoBank)

  await fixture.page.waitForTimeout(3000)
  let bankNameCreated = "Random", bankNameDetails = "INR"
  if (bankNameCreated === "Manual") {
    const dropdownResult = await fixture.page.locator(VFS_Objects.Function.Selected_DropDown).allTextContents()
    
    for (let text of dropdownResult) {
      if (text === bankNameDetails) {
        await fixture.page.locator(`text=${text}`).click();
        console.log(`Bank Name selected: ${bankNameDetails}`);
        break;
      }
    }
  } else if (bankNameCreated === "Random") {
    const dropdownResultCustomer = await fixture.page.locator(VFS_Objects.Function.Selected_DropDown).allTextContents();
    const randomIndex = Math.floor(Math.random() * dropdownResultCustomer.length);
    const randomBank = dropdownResultCustomer[randomIndex];

    console.error(`VFS Bank List: ${randomIndex}`);
    console.error(`VFS Bank Description: ${randomBank}`);

    await fixture.page.locator(`text=${randomBank}`).click();
    console.log(`Selected VFS Bank: ${randomBank}`);
  }
});

When('User can able to click on General or Bank', async function () {
  console.log(await fixture.page.textContent(VFS_Objects.Function.GenaralorBank))
  await fixture.page.click(VFS_Objects.Function.GenaralorBank)

});

When('User can able to Selected Bank Format to Excel', async function () {
  await fixture.page.waitForTimeout(2000)
  const bankFormats = await fixture.page.$$(VFS_Objects.Function.Bank_Format);

  console.error("Bank Format for Selected Bank Size  :  " + bankFormats.length);

  for (let i = 0; i < bankFormats.length; i++) {
    const text = await bankFormats[i].textContent();
    console.error("Bank Format for Selected Bank :  " + text);
  }
});

Given('User can able to Login Treasury Creator on Vendor Finance System for Approval', async function () {
       
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
  const query_document = databasequrey.Query.VFS_Approval ;
  const data_connection = await sql.executeQuery('FAS', query_document);
  Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
  console.log('Create User Login Name from Data Base : ' + Login_User_Name)
  console.error('Automation Testing Application : '+ await fixture.page.textContent(VFS_Objects.LoginPage.EIP))
  console.error('User Login On : ' +await fixture.page.textContent(VFS_Objects.LoginPage.Otheruser))
  await fixture.page.click(VFS_Objects.LoginPage.Otheruser);
  await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
  await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(5000);
  console.log('Logged-In User : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
  console.log('Session Start Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))

});

Given('User can able to Login Treasury Creator on Vendor Finance System Linked', async function () {
      
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VFS_All_Tab_Linked ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(VFS_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VFS_Objects.LoginPage.Otheruser))
    await fixture.page.click(VFS_Objects.LoginPage.Otheruser);
    await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))

  });

  Given('User can able to Login Treasury Creator on Vendor Finance System Export to Bank', async function () {
      
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VFS_ALL_Tab_Export_Bank ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(VFS_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VFS_Objects.LoginPage.Otheruser))
    await fixture.page.click(VFS_Objects.LoginPage.Otheruser);
    await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))

  });

  Given('User can able to Login Treasury Creator on Vendor Finance System Acceptance by Bank', async function () {
      
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.VFS_All_Tab_Acceptance_Bank ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(VFS_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(VFS_Objects.LoginPage.Otheruser))
    await fixture.page.click(VFS_Objects.LoginPage.Otheruser);
    await fixture.page.fill(VFS_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(VFS_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(VFS_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(VFS_Objects.LoginPage.User_Name))
    console.log('Session Start Time : ' + await fixture.page.textContent(VFS_Objects.LoginPage.Time_User_Login))

  });