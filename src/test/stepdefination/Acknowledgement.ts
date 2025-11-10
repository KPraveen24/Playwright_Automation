import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { fixture } from "../hooks/Pagefixture";
import { common_methods } from "../base/Baseclass";
import * as testdata from "../../main/testdata/testdata.json";
import PageObjects from "../Locater/AcknowledgementObjects";
import * as sql from "../../main/database/database";
import { expect } from "@playwright/test";
import AcknowledgementObjects from "../Locater/AcknowledgementObjects";
import { databasequrey } from "../../main/database/databasequrey";

setDefaultTimeout(150000);
let Invoice_View_Number: string, Login_User_Name: string;

const Base = new common_methods(fixture.page)

  Given('User can able to Login Function on HQ-SSC Scrutinizer', async function () {

    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Acknowledgement ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(PageObjects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(PageObjects.LoginPage.Otheruser))
    await fixture.page.click(PageObjects.LoginPage.Otheruser);
    await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
    await fixture.page.click(PageObjects.LoginPage.Loginbutton)
    await fixture.page.waitForTimeout(3000);
    const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
    const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log('Logged-In User  : ' + user_text)
    console.log('Session Start Time : ' + user_time_text)

  });

  Given('User can able to Login Function on HQ-SSC Scrutinizer to Verified', async function () {

    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Acknowledgement_Verified ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(PageObjects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(PageObjects.LoginPage.Otheruser))
    await fixture.page.click(PageObjects.LoginPage.Otheruser);
    await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
    await fixture.page.click(PageObjects.LoginPage.Loginbutton)
    await fixture.page.waitForTimeout(3000);
    const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
    const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log('Logged-In User  : ' + user_text)
    console.log('Session Start Time : ' + user_time_text)

  });

  Given('User can able to Login Function on HQ-SSC Scrutinizer to Verified Subcontractor', async function () {

    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Acknowledgement_Verified_SubContractor ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(PageObjects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(PageObjects.LoginPage.Otheruser))
    await fixture.page.click(PageObjects.LoginPage.Otheruser);
    await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
    await fixture.page.click(PageObjects.LoginPage.Loginbutton)
    await fixture.page.waitForTimeout(3000);
    const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
    const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log('Logged-In User  : ' + user_text)
    console.log('Session Start Time : ' + user_time_text)

  });

  Given('User can able to Login Function on HQ-SSC Scrutinizer for Subcontractor', async function () {

    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Acknowledgement_SubContractor ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(PageObjects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(PageObjects.LoginPage.Otheruser))
    await fixture.page.click(PageObjects.LoginPage.Otheruser);
    await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
    await fixture.page.click(PageObjects.LoginPage.Loginbutton)
    await fixture.page.waitForTimeout(3000);
    const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
    const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log('Logged-In User  : ' + user_text)
    console.log('Session Start Time : ' + user_time_text)

  });

  When('User can able to navigated on Menu to Finance', async function () {

    await fixture.page.waitForTimeout(2000);   
    fixture.page.click(PageObjects.Navigation.ClickMenu);
    const Employee = fixture.page.locator(PageObjects.Navigation.finance);
    const Employee_App_Text = await Employee.innerText()
    console.log(' Menu to navigated : ' + Employee_App_Text)
    await Employee.click();

  });



  When('User can able to navigated on Finance to Accounts Payable', async function () {

    const Travels_Adm = fixture.page.locator(PageObjects.Navigation.Accounts_Payable);
    const Travels_Adm_text = await Travels_Adm.innerText()
    console.log('Finance to navigated : ' +Travels_Adm_text)
    await Travels_Adm.click();

  });



  When('User can able to navigated on Accounts Payable to Invoice Process', async function () {
    
    const Travels_Adm = fixture.page.locator(PageObjects.Navigation.Invoice_process);
    const Travels_Adm_text = await Travels_Adm.innerText()
    console.log('Accounts Payable to navigated : ' +Travels_Adm_text)
    await Travels_Adm.click();

  });



  When('User can able to navigated on Invoice Process to Acknowledgement', async function () {

    const Travels_Adm = fixture.page.locator(PageObjects.Navigation.Acknowledgement);
    const Travels_Adm_text = await Travels_Adm.innerText()
    console.log('Invoice Process to navigated : ' +Travels_Adm_text)
    await Travels_Adm.click();

  });



  When('User can able to Verify on navigated Details', async function () {
    
    const flow = await fixture.page.$$(PageObjects.Navigation.Navigated);
    for (let i = 1; i < flow.length; i++) {
        const element = flow[i];
        const innerText = await element.textContent()
        console.log(innerText); 
    }
    
  });



  When('User can able to select on Documnet Type on Advance Search', async function () {
    
    await fixture.page.waitForLoadState();
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click(PageObjects.Advance_Search.Document_clear)
    await fixture.page.click(PageObjects.Advance_Search.Document)
    await fixture.page.fill(PageObjects.Advance_Search.Document, testdata.Document)
    const Document_Type = fixture.page.locator(PageObjects.Advance_Search.Drop_down_select);
    const selected = await Document_Type.innerText()
    console.log('Selected Type : ' +selected)
    await Document_Type.click();

  });



  When('User can able to declared on Dcoument Number on Advance Search', async function () {
    
    await fixture.page.click(PageObjects.Advance_Search.Document_No);
    try {
        const query_document = databasequrey.Query.Acknowledgement;
        const data_connection = await sql.executeQuery('FAS', query_document);
        if (data_connection.recordset.length > 0) {            
            const Invoice_Number = data_connection.recordset[0].TLREG_LR_Number;
            console.log('DB Invoice Number : ' + Invoice_Number);
            await fixture.page.fill(PageObjects.Advance_Search.Document_No, Invoice_Number);
        } else {
            console.log('No data found in the result set');
        }
        
    } catch (error) {
        console.log('Database connection error: ', error);
    }
    
  });

  When('User can able to select on Invoice Registration Type on Acknowledgement Supplier', async function () {
    
    await fixture.page.click(PageObjects.Advance_Search.INvoice_Reg_Type)
    await fixture.page.waitForTimeout(1000)
    await fixture.page.fill(AcknowledgementObjects.Advance_Search.INvoice_Reg_Type,testdata.Supplier)
    console.log(await fixture.page.textContent(AcknowledgementObjects.Advance_Search.select))
    await fixture.page.click(AcknowledgementObjects.Advance_Search.select)

  });

  When('User can able to select on Invoice Registration Type on Acknowledgement Subcontractor', async function () {
    
    await fixture.page.click(PageObjects.Advance_Search.INvoice_Reg_Type)
    await fixture.page.waitForTimeout(1000)
    await fixture.page.fill(AcknowledgementObjects.Advance_Search.INvoice_Reg_Type,testdata.Subcontractor)
    console.log(await fixture.page.textContent(AcknowledgementObjects.Advance_Search.select))
    await fixture.page.click(AcknowledgementObjects.Advance_Search.select)
    
  });


  When('User can able to click on search icon Advance Search', async function () {
    
    await fixture.page.click(PageObjects.Advance_Search.search)

    await fixture.page.waitForTimeout(5000)
    await fixture.page.waitForLoadState()

  });


  When('User can able to verify on Invoice Reg Number', async function () {
    
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(5000)

    let Invoice_Number;

    try {
      const query_document = databasequrey.Query.Acknowledgement;
      const data_connection = await sql.executeQuery('FAS', query_document);

      if (data_connection.recordset.length > 0) {
            
            Invoice_Number = data_connection.recordset[0].TLREG_LR_Number;
            console.log('DB Invoice Number : ' + Invoice_Number);
        } else {
            console.log('No data found in the result set');
        }
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Function.Invoice_Number);
    const selected = await Document_Type.innerText()
    console.log('Selected Type : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }

  });



  When('User can able to verify on Order Number', async function () {
   
    let Order_Number;
    try {
        const query_document = databasequrey.Query.Acknowledgement;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
            Order_Number = data_connection.recordset[0].hlrv_po_number;
            console.log('DB Order Number : ' + Order_Number);
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }
    
    const Document_Type = fixture.page.locator(PageObjects.Function.Order_Number);
    const selected = await Document_Type.innerText();
    console.log('Selected Type : ' + selected);
    
    if (Order_Number === selected) {
        console.log('Database and UI Present Order Number Correct');
    } else {
        console.log('Database and UI Present Order Number Incorrect');
    }
    
  });


  When('User can able to verify on Vendor Invoice Number', async function () {

    let Vendor_Invoice_no;
    try {
        const query_document = databasequrey.Query.Acknowledgement;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          Vendor_Invoice_no = data_connection.recordset[0].dlrvb_invoice_number;
            console.log('DB Invoice Number : ' + Vendor_Invoice_no);
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }
    
    const Document_Type = fixture.page.locator(PageObjects.Function.Vendor_Invoice_no);
    const selected = await Document_Type.innerText();
    console.log('Selected Type : ' + selected);
    
    if (Vendor_Invoice_no === selected) {
        console.log('Database and UI Present Vendor Invoice Number Correct');
    } else {
        console.log('Database and UI Present Vendor Invoice Number Incorrect');
    }

  });

  When('User can able to verify on Vendor Invoice Date', async function () {

    let vendor_Invoice_date;
    try {
        const query_document = databasequrey.Query.Acknowledgement;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          vendor_Invoice_date = data_connection.recordset[0].dlrvb_invoice_date;
            console.log('DB Invoice Number : ' + vendor_Invoice_date);
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }
    
    const Document_Type = fixture.page.locator(PageObjects.Function.vendor_Invoice_date);
    const selected = await Document_Type.innerText();
    console.log('Selected Type : ' + selected);
    
    if (vendor_Invoice_date === selected) {
        console.log('Database and UI Present Vendor Invoice Date Correct');
    } else {
        console.log('Database and UI Present Vendor Invoice Date Incorrect');
    }

  });

  When('User can able to declared on Inward Number', async function () {
    
    await fixture.page.click(PageObjects.Function.Inward_no)
    await fixture.page.fill(PageObjects.Function.Inward_no , testdata.Invoice_Inward)

  });


  When('User can able to Attached on Document Attachment', async function () {
    
    await fixture.page.waitForTimeout(2000)
    const Attachment =  fixture.page.locator('//*[@class="fa fa-paperclip"]')
    await Attachment.hover()
    await Attachment.click()
    await fixture.page.waitForTimeout(2000);
    await fixture.page.locator('(//input[@name="files" or dir="ltr"])[2]').setInputFiles("src/main/attachement/EIP_Logo.png");
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click('(//*[starts-with(@class,"mat-select-value")])[1]')
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click('(//*[@class="mat-option-text"])[2]');
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click('//button[text()="Upload Documents"]');
    await fixture.page.waitForTimeout(3000);
    const attachment_header = fixture.page.locator(PageObjects.Function.Header)
    const attachment_Header_text = await attachment_header.innerText()
    console.log(attachment_Header_text)
    const attacment_details = fixture.page.locator(PageObjects.Function.Details)
    const attachment_details_text = await attacment_details.innerText()
    console.log(attachment_details_text)
    await fixture.page.click(PageObjects.Function.ok);

    const present = await fixture.page.$('(//*[@class="fa fa-times-circle pull-right close-icon"])')

    try {
      if (present) {
      
        fixture.page.click(PageObjects.Function.close)
  
      } else {
        console.log('Not present in Alert Box')
      }
    } catch (error) {
      console.log('Not present in Alert Box')
    }

  });


  When('User can able to Acknowledge', async function () {
    
   /* try {
      await fixture.page.waitForTimeout(5000)
      const Acknow = fixture.page.locator('(//*[@class="fa fa-thumbs-o-up"])[1]')
      await Acknow.waitFor({ state: 'visible' })
      await Acknow.hover();
      await Acknow.click();
      await fixture.page.click(PageObjects.Function.Yes)
  } catch (error) {
      console.error('Error:', error);
  }*/

  await fixture.page.waitForTimeout(5000)
  await fixture.page.click(PageObjects.Function.selectcheckbox)
  await fixture.page.click(PageObjects.Function.Acknowledge)
  const attachment_header = fixture.page.locator(PageObjects.Function.Header)
  const attachment_Header_text = await attachment_header.innerText()
  console.log(attachment_Header_text)
  const attacment_details = fixture.page.locator(PageObjects.Function.Details)
  const attachment_details_text = await attacment_details.innerText()
  console.log(attachment_details_text)
  await fixture.page.click(PageObjects.Function.Yes)
    
  });

  When('User can able to Handel on Acknowledged alert box', async function () {
    
    await fixture.page.waitForTimeout(3000);   
    const a = fixture.page.locator(PageObjects.Function.Header)
    expect(a).toBeVisible({ timeout: 10000 });
    const b = fixture.page.locator(PageObjects.Function.Details)
    const text = await a.innerText()
    const text2 = await b.innerText()
    console.log( text)
    console.log( text2)
    await fixture.page.click(PageObjects.Function.ok)
    
  });

  When('User can able to validated on Data Base on Acknowledged Number Details', async function () {
    
    try {
      const query = databasequrey.Query.EBR_Status;     
      const data_connection = await sql.executeQuery('FAS', query);
      const rsmd = data_connection.recordset.columns;
      const columnNumber = rsmd.length;
      console.log(' Number of Columns : ', columnNumber);
      data_connection.recordset.forEach(async (row: { [x: string]: any; }) => {
          for (let i = 0; i < columnNumber; i++) {
              const columnName = rsmd[i].Name;
              const columnValue = row[columnName];
              console.log(columnName + " : " + columnValue);
          }
      });
  } catch (error) {
      console.error(error);
  }
  

  });


  Then('User can able to Sign Out on HQ_SSC Scrutinizer', async function () {

    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(PageObjects.signout.Home)
    await fixture.page.click(PageObjects.signout.signout_dropdown)
    await fixture.page.click(PageObjects.signout.signout)
    console.log('Signout')

  });

  When('User can able to click on Acknowledgement icon', async function () {
    
    await fixture.page.click(PageObjects.Function.Acknowledge_icon)
  });

  When('User can able to click on Advance Search', async function () {
    await fixture.page.click(PageObjects.Advance_Search.Advance_Searc_icon)
    await fixture.page.waitForTimeout(5000)
    await fixture.page.waitForLoadState()
  });

  When('User can able to declared on Acknowledged Number on Advance Search', async function () {
    
    await fixture.page.click(PageObjects.Advance_Search.Document_No);
    try {
        const query_document = databasequrey.Query.Acknowledgement_Verified;
        const data_connection = await sql.executeQuery('FAS', query_document);
        if (data_connection.recordset.length > 0) {           
          const Invoice_Number = data_connection.recordset[0].TLREG_LR_Number;          
           console.log('DB EBR Number : ' + Invoice_Number);
           await fixture.page.fill(PageObjects.Advance_Search.Document_No, Invoice_Number);
        }
        
    } catch (error) {
        console.log('Database connection error: ', error);
    }

  });

  When('User can able to click on Document View', async function () {
    
    const document_view = await fixture.page.hover('(//td)[8]');
    await fixture.page.click(PageObjects.Function.Document_View)
    // document_view.hover()
    // document_view.click()

    // await document_view.scrollIntoViewIfNeeded();
    // await document_view.click();

  });

  When('User can able to verify on Attached Document is present are Not', async function () {

    
    await fixture.page.waitForTimeout(10000)
    await fixture.page.waitForLoadState()
    const present = await fixture.page.$('//*[text()="Ok"]')
    
    if (present) {
      
      await fixture.page.waitForTimeout(5000)
      const attachment_header = fixture.page.locator(PageObjects.Function.Header)
      const attachment_Header_text = await attachment_header.innerText()
      console.log(attachment_Header_text)
      const attacment_details = fixture.page.locator(PageObjects.Function.Details)
      const attachment_details_text = await attacment_details.innerText()
      console.log(attachment_details_text)
      await fixture.page.click(PageObjects.Function.ok)

    } else {
      
      console.log('Attachment is Present')
    }

  });

  When('User can able to close the Attachment view alert box', async function () {
    
    await fixture.page.click(PageObjects.Function.close_Document_view)

  });

  When('User can able to verify on Invoice Reg Number Acknowledged', async function () {
    
    await fixture.page.waitForTimeout(5000)

    let Invoice_Number;

    try {
      const query_document = databasequrey.Query.Acknowledgement_Verified;
      const data_connection = await sql.executeQuery('FAS', query_document);
       if (data_connection.recordset.length > 0) {           
           Invoice_Number = data_connection.recordset[0].TLREG_LR_Number;          
           console.log('DB EBR Number : ' + Invoice_Number);
        }
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Function.Invoice_Number);
    const selected = await Document_Type.innerText()
    console.log('Selected Type : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }
  });

  When('User can able to declared on Dcoument Number on Advance Search in Subcontractor', async function () {        
    await fixture.page.click(PageObjects.Advance_Search.Document_No);
    try {
        const query_document = databasequrey.Query.Acknowledgement_SubContractor
        const data_connection = await sql.executeQuery('FAS', query_document);
        if (data_connection.recordset.length > 0) {           
          const Invoice_Number = data_connection.recordset[0].TLREG_LR_Number;          
           console.log('DB EBR Number : ' + Invoice_Number);
           await fixture.page.fill(PageObjects.Advance_Search.Document_No, Invoice_Number);
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }
  });

  When('User can able to verify on Invoice Reg Number in Subcontractor', async function () {
    
    await fixture.page.waitForTimeout(5000)
    let Invoice_Number;
    try {
      const query_document = databasequrey.Query.Acknowledgement_SubContractor;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Function.Invoice_Number);
    const selected = await Document_Type.innerText()
    console.log('Selected Type : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }
  });

  When('User can able to verify on Order Number in Subcontractor', async function () {
    let Order_Number;
    try {
        const query_document = databasequrey.Query.Acknowledgement_SubContractor;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
            Order_Number = data_connection.recordset[0].HLRV_WO_Number;
            console.log('DB Invoice Number : ' + Order_Number);
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }
    
    const Document_Type = fixture.page.locator(PageObjects.Function.Order_Number);
    const selected = await Document_Type.innerText();
    console.log('Selected Type : ' + selected);
    
    if (Order_Number === selected) {
        console.log('Database and UI Present Order Number Correct');
    } else {
        console.log('Database and UI Present Order Number Incorrect');
    }
  });

  When('User can able to verify on Vendor Invoice Number in Subcontractor', async function () {
    let Vendor_Invoice_no;
    try {
        const query_document = databasequrey.Query.Acknowledgement_SubContractor;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          Vendor_Invoice_no = data_connection.recordset[0].dlrvb_invoice_number;
            console.log('DB Invoice Number : ' + Vendor_Invoice_no);
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }
    
    const Document_Type = fixture.page.locator(PageObjects.Function.Vendor_Invoice_no);
    const selected = await Document_Type.innerText();
    console.log('Selected Type : ' + selected);
    
    if (Vendor_Invoice_no === selected) {
        console.log('Database and UI Present Vendor Invoice Number Correct');
    } else {
        console.log('Database and UI Present Vendor Invoice Number Incorrect');
    }
  });


  When('User can able to verify on Vendor Invoice Date in Subcontractor', async function () {
    let vendor_Invoice_date;
    try {
        const query_document = databasequrey.Query.Acknowledgement;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          vendor_Invoice_date = data_connection.recordset[0].dlrvb_invoice_date;
            console.log('DB Invoice Number : ' + vendor_Invoice_date);
        } else {
            console.log('No data found in the result set');
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }
    
    const Document_Type = fixture.page.locator(PageObjects.Function.vendor_Invoice_date);
    const selected = await Document_Type.innerText();
    console.log('Selected Type : ' + selected);
    
    if (vendor_Invoice_date === selected) {
        console.log('Database and UI Present Vendor Invoice Date Correct');
    } else {
        console.log('Database and UI Present Vendor Invoice Date Incorrect');
    }
  });

  When('User can able to declared on Acknowledged Number on Advance Search in Subcontractor', async function () {

    await fixture.page.click(PageObjects.Advance_Search.Document_No);
    try {
        const query_document = databasequrey.Query.Acknowledgement_Verified_SubContractor;
        const data_connection = await sql.executeQuery('FAS', query_document);
        if (data_connection.recordset.length > 0) {           
          const Invoice_Number = data_connection.recordset[0].TLREG_LR_Number;          
           console.log('DB EBR Number : ' + Invoice_Number);
           await fixture.page.fill(PageObjects.Advance_Search.Document_No, Invoice_Number);
        }
    } catch (error) {
        console.log('Database connection error: ', error);
    }
  });

  When('User can able to verify on Invoice Reg Number Acknowledged in Subcontractor', async function () {
    await fixture.page.waitForTimeout(5000)

    let Invoice_Number;

    try {
      const query_document = databasequrey.Query.Acknowledgement_Verified_SubContractor;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Function.Invoice_Number);
    const selected = await Document_Type.innerText()
    console.log('Selected Type : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }
  });

  /* 
  Invoice View 
  */

  When('User can able to click on Invoice Register Number', async function () {

    await fixture.page.waitForTimeout(5000)
    await fixture.page.waitForLoadState()
    const present = await fixture.page.$('//*[text()="Ok"]')
    
    if (present) {
      
      await fixture.page.waitForTimeout(2000)
      const attachment_header = fixture.page.locator(PageObjects.Function.Header)
      const attachment_Header_text = await attachment_header.innerText()
      console.log(attachment_Header_text)
      const attacment_details = fixture.page.locator(PageObjects.Function.Details)
      const attachment_details_text = await attacment_details.innerText()
      console.log(attachment_details_text)
      await fixture.page.click(PageObjects.Function.ok)

    } else {
      
      console.log('Attachment is Present')
    }

    const document_No =  fixture.page.locator(PageObjects.Invoice_View.Invoice_No_click)
    Invoice_View_Number =await document_No.innerHTML()
    console.log(Invoice_View_Number)
    await fixture.page.click(PageObjects.Invoice_View.Invoice_No_click)
  });

  When('User can able to Order Details field to Verify', async function () {
   
    await fixture.page.waitForTimeout(6000)
    await fixture.page.waitForLoadState()
    const present = await fixture.page.$('//*[text()="Ok"]')
    
    if (present) {
      
      await fixture.page.waitForTimeout(2000)
      const attachment_header = fixture.page.locator(PageObjects.Function.Header)
      const attachment_Header_text = await attachment_header.innerText()
      console.log(attachment_Header_text)
      const attacment_details = fixture.page.locator(PageObjects.Function.Details)
      const attachment_details_text = await attacment_details.innerText()
      console.log(attachment_details_text)
      await fixture.page.click(PageObjects.Function.ok)

    } else {
      
      console.log('Attachment is Present')
    }

    const document_No =  fixture.page.locator(PageObjects.Invoice_View.Order_details)
    console.log(await document_No.innerText());

  });

  When('User can able to Verify the Vendor Details', async function () {
    let Invoice_Number;

    try {
      const query_document = `
      select TLREG_Vendor_Code from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'" ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].TLREG_Vendor_Code;
      console.log('DB Vendor Details : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.vendor_details);
    const selected = await Document_Type.innerText()
    console.log('Selected Type : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Vendor Details Correct')
    } else {
      console.log('Data base and UI Present Vendor Details Incorrect')
    }
  });

  When('User can able to Verify the Accounting center', async function () {
    let Invoice_Number;

    try {
      const query_document = `
      select TLREG_AC_Code from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].TLREG_AC_Code;
      console.log('DB Accounting_center : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Accounting_center);
    const selected = await Document_Type.innerText()
    console.log('Selected Type : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Accounting_center Correct')
    } else {
      console.log('Data base and UI Present Accounting_center Incorrect')
    }
  });

  When('User can able to Verify the Job Code', async function () {
    let Invoice_Number;

    try {
      const query_document = `
      select TLREG_Job_Code from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].TLREG_Job_Code;
      console.log('DB Job_Details : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Job_Details);
    const selected = await Document_Type.innerText()
    console.log('Selected Type : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Job_Details Correct')
    } else {
      console.log('Data base and UI Present Job_Details Incorrect')
    }
  });

  When('User can able to Verify the Order Number', async function () {
    let Invoice_Number;

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Order_Number);
    const selected = await Document_Type.innerText()
    console.log('Selected Type : ' +selected)

    try {
      const query_document = `
      select HLRV_PO_Number from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].HLRV_PO_Number;
      console.log('DB Order_Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Order_Number Correct')
    } else {
      console.log('Data base and UI Present Order_Number Incorrect')
    }
  });

  When('User can able to Verify the Order Date', async function () {
    
    /*let Invoice_Number;

    try {
      const query_document = `
          select top 1 tlreg_lr_number  
          from EIP40FIN.acp.fas_t_ledger_register 
          inner join eip40fin.acp.fas_h_ledger_register_vendor on hlrv_lr_number = tlreg_lr_number 
          where tlreg_ds_code = 12 and hlrv_lr_number like '%FSI%' and hlrv_company_code = 1  
          order by tlreg_inserted_on desc`;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }*/

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Order_Date);
    const selected = await Document_Type.innerText()
    console.log('Order_Date : ' +selected)
    
    /*if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }*/
  });

  When('User can able to Verify the Currency', async function () {
    /*let Invoice_Number;

    try {
      const query_document = `
          select top 1 tlreg_lr_number  
          from EIP40FIN.acp.fas_t_ledger_register 
          inner join eip40fin.acp.fas_h_ledger_register_vendor on hlrv_lr_number = tlreg_lr_number 
          where tlreg_ds_code = 12 and hlrv_lr_number like '%FSI%' and hlrv_company_code = 1  
          order by tlreg_inserted_on desc`;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    } */

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Currency);
    const selected = await Document_Type.innerText()
    console.log('Currency : ' +selected)
    
   /* if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }*/
  });

  When('User can able to Verify the Order Amount', async function () {
    /* let Invoice_Number;
 
     try {
       const query_document = `
           select top 1 tlreg_lr_number  
           from EIP40FIN.acp.fas_t_ledger_register 
           inner join eip40fin.acp.fas_h_ledger_register_vendor on hlrv_lr_number = tlreg_lr_number 
           where tlreg_ds_code = 12 and hlrv_lr_number like '%FSI%' and hlrv_company_code = 1  
           order by tlreg_inserted_on desc`;
       const data_connection = await sql.executeQuery('FAS', query_document);
       Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
       console.log('DB Invoice Number : ' + Invoice_Number);
       
     } catch (error) {
       console.log('Database connection error: ', error);
     }*/
 
     const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Order_Amount);
     const selected = await Document_Type.innerText()
     console.log('Order_Amount : ' +selected)
     
    /* if (Invoice_Number === selected) {
       console.log('Data base and UI Present Invoice Number Correct')
     } else {
       console.log('Data base and UI Present Invoice Number Incorrect')
     } */
   });
 
   When('User can able to verify the Delivery End Date', async function () {
     /* let Invoice_Number;
 
     try {
       const query_document = `
           select top 1 tlreg_lr_number  
           from EIP40FIN.acp.fas_t_ledger_register 
           inner join eip40fin.acp.fas_h_ledger_register_vendor on hlrv_lr_number = tlreg_lr_number 
           where tlreg_ds_code = 12 and hlrv_lr_number like '%FSI%' and hlrv_company_code = 1  
           order by tlreg_inserted_on desc`;
       const data_connection = await sql.executeQuery('FAS', query_document);
       Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
       console.log('DB Invoice Number : ' + Invoice_Number);
       
     } catch (error) {
       console.log('Database connection error: ', error);
     }*/
 
     const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Delivery_End_Date);
     const selected = await Document_Type.innerText()
     console.log('Delivery End Date : ' +selected)
     
    /* if (Invoice_Number === selected) {
       console.log('Data base and UI Present Invoice Number Correct')
     } else {
       console.log('Data base and UI Present Invoice Number Incorrect')
     } */
  });

  When('User can able to Registration Details feild to Verify', async function () {
    /*let Invoice_Number;

    try {
      const query_document = `
          select top 1 tlreg_lr_number  
          from EIP40FIN.acp.fas_t_ledger_register 
          inner join eip40fin.acp.fas_h_ledger_register_vendor on hlrv_lr_number = tlreg_lr_number 
          where tlreg_ds_code = 12 and hlrv_lr_number like '%FSI%' and hlrv_company_code = 1  
          order by tlreg_inserted_on desc`;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }*/

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Registration_details);
    const selected = await Document_Type.innerText()
    console.log(selected)
    
   /* if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }*/
  });

  When('User can able to Verify the Invoice Registration Number', async function () {
    let Invoice_Number;

    try {
      const query_document = `
      select tlreg_lr_number from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Invoice_Reg_No);
    const selected = await Document_Type.innerText()
    console.log(selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }
  });

  When('User can able to Verify the Passed Invoice Amount', async function () {
    /*let Invoice_Number;

    try {
      const query_document = `
          select top 1 tlreg_lr_number  
          from EIP40FIN.acp.fas_t_ledger_register 
          inner join eip40fin.acp.fas_h_ledger_register_vendor on hlrv_lr_number = tlreg_lr_number 
          where tlreg_ds_code = 12 and hlrv_lr_number like '%FSI%' and hlrv_company_code = 1  
          order by tlreg_inserted_on desc`;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }*/

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Passed_Invoice_Amount);
    const selected = await Document_Type.innerText()
    console.log('Passed_Invoice_Amount : ' +selected)
    
  /*  if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }*/
  });

  When('User can able to Verify the Eligible Amount', async function () {
    /*let Invoice_Number;

    try {
      const query_document = `
          select top 1 tlreg_lr_number  
          from EIP40FIN.acp.fas_t_ledger_register 
          inner join eip40fin.acp.fas_h_ledger_register_vendor on hlrv_lr_number = tlreg_lr_number 
          where tlreg_ds_code = 12 and hlrv_lr_number like '%FSI%' and hlrv_company_code = 1  
          order by tlreg_inserted_on desc`;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    } */

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Eligible_Amount);
    const selected = await Document_Type.innerText()
    console.log('Eligible_Amount : ' +selected)
    
    /* if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    } */
  });

  When('User can able to Verify the Invoice Amount', async function () {
    let Invoice_Number;

    try {
      const query_document = `
      select HLRV_Invoice_Amount from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].HLRV_Invoice_Amount;
      console.log('DB Invoice_Amount : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Invoice_Amount);
    const selected = await Document_Type.innerText()
    console.log('Invoice_Amount : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice_Amount Correct')
    } else {
      console.log('Data base and UI Present Invoice_Amount Incorrect')
    }
  });

  When('User can able to Verify the Advance Adjusted', async function () {
    /*let Invoice_Number;

    try {
      const query_document = `
          select top 1 tlreg_lr_number  
          from EIP40FIN.acp.fas_t_ledger_register 
          inner join eip40fin.acp.fas_h_ledger_register_vendor on hlrv_lr_number = tlreg_lr_number 
          where tlreg_ds_code = 12 and hlrv_lr_number like '%FSI%' and hlrv_company_code = 1  
          order by tlreg_inserted_on desc`;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    } */

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Advance_Adjusted);
    const selected = await Document_Type.innerText()
    console.log('Advance_Adjusted : ' +selected)
    
    /* if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    } */
  });

  When('User can able to Verify the Deduction Amount', async function () {
    
     let Invoice_Number;

    try {
      const query_document = `
      select TLREG_Deduction_Amount from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].TLREG_Deduction_Amount;
      console.log('DB Deduction_Amount : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Deduction_Amount);
    const selected = await Document_Type.innerText()
    console.log('Deduction_Amount : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Deduction_Amount Correct')
    } else {
      console.log('Data base and UI Present Deduction_Amount Incorrect')
    }
  });

  When('User can able to Verify the Paid Amount', async function () {
    
     let Invoice_Number;

    try {
      const query_document = `
      select TLREG_Paid_Amount from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].TLREG_Paid_Amount;
      console.log('DB Paid_Amount : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Paid_Amount);
    const selected = await Document_Type.innerText()
    console.log('Paid_Amount : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Paid_Amount Correct')
    } else {
      console.log('Data base and UI Present Paid_Amount Incorrect')
    }
  });

  When('User can able to Verify the Balance Amount', async function () {
    
     let Invoice_Number;

    try {
      const query_document = `
      select TLREG_Balance_Amount from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].TLREG_Balance_Amount;
      console.log('DB Balance_Amount : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Balance_Amount);
    const selected = await Document_Type.innerText()
    console.log('Balance_Amount : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Balance_Amount Correct')
    } else {
      console.log('Data base and UI Present Balance_Amount Incorrect')
    }
  });

  When('User can able to Verify the Unadjusted General Payment', async function () {
    
     /*let Invoice_Number;

    try {
      const query_document = `
          select top 1 tlreg_lr_number  
          from EIP40FIN.acp.fas_t_ledger_register 
          inner join eip40fin.acp.fas_h_ledger_register_vendor on hlrv_lr_number = tlreg_lr_number 
          where tlreg_ds_code = 12 and hlrv_lr_number like '%FSI%' and hlrv_company_code = 1  
          order by tlreg_inserted_on desc`;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }
*/
    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Unadjusted_General_Payment);
    const selected = await Document_Type.innerText()
    console.log('Unadjusted_General_Payment : ' +selected)
    
    /* if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }*/
  });

  When('User can able to Verify the Adjusted General Payment', async function () {
    
     /*let Invoice_Number;

    try {
      const query_document = `
          select top 1 tlreg_lr_number  
          from EIP40FIN.acp.fas_t_ledger_register 
          inner join eip40fin.acp.fas_h_ledger_register_vendor on hlrv_lr_number = tlreg_lr_number 
          where tlreg_ds_code = 12 and hlrv_lr_number like '%FSI%' and hlrv_company_code = 1  
          order by tlreg_inserted_on desc`;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }*/

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Adjusted_General_Payment);
    const selected = await Document_Type.innerText()
    console.log('Adjusted_General_Payment : ' +selected)
    
    /*if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }*/
  });

  When('User can able to Verify the Received Amount', async function () {
    
     let Invoice_Number;

    try {
      const query_document = `
      select TLREG_Received_Amount from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].TLREG_Received_Amount;
      console.log('DB Received_Amount : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Received_Amount);
    const selected = await Document_Type.innerText()
    console.log('Received_Amount : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Received_Amount Correct')
    } else {
      console.log('Data base and UI Present Received_Amount Incorrect')
    }
  });

  When('User can able to Verify the Hold Amount', async function () {
    
     /*let Invoice_Number;

    try {
      const query_document = `
      select TLREG_Deduction_Amount from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }*/

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Hold_Amount);
    const selected = await Document_Type.innerText()
    console.log('Hold_Amount : ' +selected)
    
   /* if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }*/
  });

  When('User can able to Verify the Registration Amount', async function () {
    
     let Invoice_Number;

    try {
      const query_document = `
      select TLREG_Gross_Amount from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].TLREG_Gross_Amount;
      console.log('DB Registration_Amount : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Registration_Amount);
    const selected = await Document_Type.innerText()
    console.log('Registration_Amount : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Registration_Amount  Correct')
    } else {
      console.log('Data base and UI Present Registration_Amount Incorrect')
    }
  });

  When('User can able to Verify the Registration Date', async function () {
    
    /* let Invoice_Number;

    try {
      const query_document = `
          select top 1 tlreg_lr_number  
          from EIP40FIN.acp.fas_t_ledger_register 
          inner join eip40fin.acp.fas_h_ledger_register_vendor on hlrv_lr_number = tlreg_lr_number 
          where tlreg_ds_code = 12 and hlrv_lr_number like '%FSI%' and hlrv_company_code = 1  
          order by tlreg_inserted_on desc`;
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].tlreg_lr_number;
      console.log('DB Invoice Number : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    */

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Registration_Date);
    const selected = await Document_Type.innerText()
    console.log('Registration_Date : ' +selected)
    
    /*if (Invoice_Number === selected) {
      console.log('Data base and UI Present Invoice Number Correct')
    } else {
      console.log('Data base and UI Present Invoice Number Incorrect')
    }*/
  });

  When('User can able to Verify the Due Date', async function () {
    
     let Invoice_Number;

    try {
      const query_document = `
      select HLRV_Due_Date from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].HLRV_Due_Date;
      console.log('DB Due_Date : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Due_Date);
    const selected = await Document_Type.innerText()
    console.log('Due_Date : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Due_Date Correct')
    } else {
      console.log('Data base and UI Present Due_Date Incorrect')
    }
  });


  When('User can able to Verify the Is Hold', async function () {
    
     let Invoice_Number;

    try {
      const query_document = `
      select TLREG_Is_Hold from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].TLREG_Is_Hold;
      console.log('DB Is_Hold : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Is_Hold);
    const selected = await Document_Type.innerText()
    console.log('Is_Hold : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Is_Hold Correct')
    } else {
      console.log('Data base and UI Present Is_Hold Incorrect')
    }
  });


  When('User can able to Verify the VAJ Inprogress', async function () {
    
     let Invoice_Number;

    try {
      const query_document = `
      select TLREG_VAJ_InProgress from eip40fin.acp.FAS_H_Ledger_Register_Vendor
      inner join eip40fin.acp.FAS_T_Ledger_Register on HLRV_LR_Number = TLREG_LR_Number
      where HLRV_LR_Number = ` + "'" + Invoice_View_Number + "'";
      const data_connection = await sql.executeQuery('FAS', query_document);
      Invoice_Number = data_connection.recordset[0].TLREG_VAJ_InProgress;
      console.log('DB VAJ_InProgress : ' + Invoice_Number);
      
    } catch (error) {
      console.log('Database connection error: ', error);
    }

    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Is_VAJ_Inprogress);
    const selected = await Document_Type.innerText()
    console.log('Is_VAJ_Inprogress : ' +selected)
    
    if (Invoice_Number === selected) {
      console.log('Data base and UI Present Is_VAJ_Inprogress Correct')
    } else {
      console.log('Data base and UI Present Is_VAJ_Inprogress Incorrect')
    }
  });

  /*
  Payment Details

  */

  When('User can able to click on Payment teams info icon', async function () {

    await fixture.page.waitForTimeout(5000)
    await fixture.page.waitForLoadState()
    const present = await fixture.page.$('//*[text()="Ok"]')
    
    if (present) {
      
      await fixture.page.waitForTimeout(2000)
      const attachment_header = fixture.page.locator(PageObjects.Function.Header)
      const attachment_Header_text = await attachment_header.innerText()
      console.log(attachment_Header_text)
      const attacment_details = fixture.page.locator(PageObjects.Function.Details)
      const attachment_details_text = await attacment_details.innerText()
      console.log(attachment_details_text)
      await fixture.page.click(PageObjects.Function.ok)

    } else {
      
      console.log('Attachment is Present')
    }
    await fixture.page.click(PageObjects.Invoice_View.Payment_Info_icon)   
  });


  When('User can able to Verify the Payment terms details', async function () {
    
    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Payment_details);
    const selected = await Document_Type.innerText()
    console.log('Payment Details : ' +selected)
    
    await fixture.page.click(PageObjects.Invoice_View.payment_page_close)
  });


  When('User can able to Verify the Invoice Detail', async function () {
    
    
    const Invoice_No_Header = fixture.page.locator(PageObjects.Invoice_View.Invoice_No_Header);
    const selected_Invoice_No_Header = await Invoice_No_Header.innerText()
    const Invoice_No = fixture.page.locator(PageObjects.Invoice_View.Invoice_No);
    const selected_Invoice_No = await Invoice_No.innerText()
    console.log(selected_Invoice_No_Header + ' = '+selected_Invoice_No)
    const Invoice_Details_Amount_Header = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_Amount_Header);
    const selected_Invoice_Details_Amount_Header = await Invoice_Details_Amount_Header.innerText()
    const Invoice_Details_Amount = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_Amount);
    const selected_Invoice_Details_Amount = await Invoice_Details_Amount.innerText()
    console.log(selected_Invoice_Details_Amount_Header + ' = '+selected_Invoice_Details_Amount)
    const Invoice_Details_Date_Header = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_Date_Header);
    const selectedInvoice_Details_Date_Header = await Invoice_Details_Date_Header.innerText()
    const Invoice_Details_Date = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_Date);
    const selectedInvoice_Details_Date = await Invoice_Details_Date.innerText()
    console.log(selectedInvoice_Details_Date_Header + ' = '+selectedInvoice_Details_Date)
    const Invoice_Details_Source_Tax_Reg_Header = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_Source_Tax_Reg_Header);
    const selectedInvoice_Details_Source_Tax_Reg_Header = await Invoice_Details_Source_Tax_Reg_Header.innerText()
    const Invoice_Details_Source = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_Source);
    const selectedInvoice_Details_Source = await Invoice_Details_Source.innerText()
    console.log(selectedInvoice_Details_Source_Tax_Reg_Header + ' = '+selectedInvoice_Details_Source)
    const Invoice_Details_Destination_Header = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_Destination_Header);
    const selectedInvoice_Details_Destination_Header = await Invoice_Details_Destination_Header.innerText()
    const Invoice_Details_Destnation = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_Destnation);
    const selectedInvoice_Details_Destnation = await Invoice_Details_Destnation.innerText()
    console.log(selectedInvoice_Details_Destination_Header + ' = '+selectedInvoice_Details_Destnation)
    const Invoice_Details_Pan_Header = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_Pan_Header);
    const selectedInvoice_Details_Pan_Header = await Invoice_Details_Pan_Header.innerText()
    const Invoice_Details_Pan = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_Pan);
    const selectedInvoice_Details_Pan = await Invoice_Details_Pan.innerText()
    console.log(selectedInvoice_Details_Pan_Header + ' = '+selectedInvoice_Details_Pan)
    const Invoice_Details_IT_File = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_IT_File);
    const selectedInvoice_Details_IT_File = await Invoice_Details_IT_File.innerText()
    console.log('IT Filing Defaulter = ' +selectedInvoice_Details_IT_File)
    const Invoice_Details_E_Invoice = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_E_Invoice);
    const selectedInvoice_Details_E_Invoice = await Invoice_Details_E_Invoice.innerText()
    console.log('E-Invoice = ' + selectedInvoice_Details_E_Invoice)
    const Invoice_Details_Digitally = fixture.page.locator(PageObjects.Invoice_View.Invoice_Details_Digitally);
    const selectedInvoice_Details_Digitally = await Invoice_Details_Digitally.innerText()
    console.log('Digitally Signed Invoice = ' +selectedInvoice_Details_Digitally)
  
     
  });

  When('User can able to Verify the Bill Detail', async function () {
    
    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Bill_Details);
    const selected = await Document_Type.innerText()
    console.log(selected + ' Details is Present')
    
  });

  When('User can able to Verify the Rate Component Detail', async function () {
    
    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Rate_component_Details);
    const selected = await Document_Type.innerText()
    console.log(selected + ' Details is Present')

  });

  When('User can able to Verify the Deductions Detail', async function () {
    
    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Deducation_Details);
    const selected = await Document_Type.innerText()
    console.log(selected + ' Details is Present')
  });

  When('User can able to Verify the Action Trace', async function () {
    
    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Action_Trance);
    const selected = await Document_Type.innerText()
    console.log(selected + ' Details is Present')
  });

  When('User can able to Verify the TAG Detail', async function () {
    
    const Document_Type = fixture.page.locator(PageObjects.Invoice_View.Tag_Details);
    const selected = await Document_Type.innerText()
    console.log(selected + ' Details is Present')
  });

  /* Work Order View */

  When('User can able to click on Order Number', async function () {
    await fixture.page.click(PageObjects.Order_view.Order_No)
    await fixture.page.waitForTimeout(5000)
    await fixture.page.waitForLoadState();
  });

  When('User can able to click on Expaned all collapse', async function () {
    
    await fixture.page.click(PageObjects.Order_view.Expand_All)

  });


  When('User can able to verify the workflow', async function () {
    
    const Workflow = await fixture.page.textContent(PageObjects.Order_view.Workflow)
    console.log(Workflow);

  });

  When('User can able to verify the Work Order Process Flow', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Work_Order_Flow)
    console.log(Work_Order_Flow);

  });


  When('User can able to verify the Work Order Essentials', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Work_Order_Essentials)
    console.log(Work_Order_Flow);
  });


  When('User can able to verify the Item Details', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Item_details)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Payment Terms', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Payment_details)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the BG Details', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.BG_Details)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Stages', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.stages)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Other Terms', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Other_Terms)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Special terms & Qualification', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Special_terms_Qualification)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Standard Deduction Details', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Standard_Deduction_Details)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the TAX Details', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.TAX_Details)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Additional Details', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Additional_Details)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Material Link', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Material_Link)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Asset Link', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Asset_Link)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Tax Registration Details', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Tax_Registration_Details)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Request Essentials Deductions', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Request_Essentials_Deductions)
    console.log(Work_Order_Flow);
  });


  When('User can able to Order page closed', async function () {
   
    await fixture.page.click(PageObjects.Order_view.Order_page_close)
  });

  When('User can able to verify the Process Flow', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Process_Flow)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the PO Details', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.PO_Details)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Material List', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Material_List)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Payment Details', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Payment_Terms)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Liquidity Damage', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Liquidity_Damage)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Other Cost', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Other_Cost)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Defect Liability Period', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Defect_Liability_Period)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Additional Terms Conditions', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Additional_Terms_Conditions)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Tax Details', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Tax_Details)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Shipment Details', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Shipment_Details)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Trade Details', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Trade_Details)
    console.log(Work_Order_Flow);
  });

  When('User can able to verify the Essential Details', async function () {
    const Work_Order_Flow = await fixture.page.textContent(PageObjects.Order_view.Essential_Details)
    console.log(Work_Order_Flow);
  });