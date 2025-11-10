import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { fixture } from "../hooks/Pagefixture";
import { common_methods } from "../base/Baseclass";
import * as testdata from "../../main/testdata/testdata.json";
import PageObjects from "../Locater/Invoice Registration Objects";
import * as sql from "../../main/database/database";
import * as sql1 from "../../main/database/Control_Excetion_databse";
import { databasequrey } from "../../main/database/databasequrey";
import Invoice_Registration_Objects from "../Locater/Invoice Registration Objects";


setDefaultTimeout(150000);
const Base = new common_methods(fixture.page)
let Document_NA_Avaliable: string
let LR_Number: string
let documentType: string

Given('user can able to Login Function on Site Accountant', async function () {

    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(PageObjects.LoginPage.Otheruser);
    try {
        const query_document = databasequrey.Query.Invoice_Registration ;
        const data_connection = await sql.executeQuery('SCM', query_document);
        await fixture.page.waitForTimeout(5000)
        Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
        console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)
      } catch (error) {
        console.log(error)
      }
    
    await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
    await fixture.page.click(PageObjects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(3000);
    await fixture.page.waitForTimeout(3000);
    const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
    const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)

  });

  Given('user can able to Login Function on Site Accountant for Edit and Cancel', async function () {

    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(PageObjects.LoginPage.Otheruser);
    try {
        const query_document = databasequrey.Query.Invoice_Registration_Edit_Cancel;
        const data_connection = await sql.executeQuery('FAS', query_document);
        await fixture.page.waitForTimeout(5000)
        Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
        console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)
      } catch (error) {
        console.log(error)
      }
    
    await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
    await fixture.page.click(PageObjects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(6000);
    const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
    const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)

  });

  /* When('User can able to Navigated on Menu to Finance', async function () {
    
    await fixture.page.waitForTimeout(2000);   
    fixture.page.click(PageObjects.Navigation.ClickMenu);
    const finance = fixture.page.locator(PageObjects.Navigation.finance);
    const finance_text = await finance.innerText()
    console.log(' Menu to Navigated : ' + finance_text)
    await finance.click();

  });

  When('User can able to Navigated on Finance to Accounts Payable', async function () {
   
    const Accounts_Payable = fixture.page.locator(PageObjects.Navigation.Accounts_Payable);
    const Accounts_Payable_text = await Accounts_Payable.innerText()
    console.log('Finance to Navigated : ' +Accounts_Payable_text)
    await Accounts_Payable.click();

  });

  When('User can able to Navigated on Accounts Payable to Invoice Registration', async function () {
       
    const Invoice_Registration = fixture.page.locator(PageObjects.Navigation.Invoice_Registration);
    const Invoice_Registration_Text = await Invoice_Registration.innerText()
    console.log('Accounts Payable to Navigated : ' +Invoice_Registration_Text)
    await Invoice_Registration.click();

  }); */

  When('User can able to Handed on Skip Dashboard Tips', async function () {
    
    await fixture.page.waitForLoadState()
    console.log(await fixture.page.textContent(PageObjects.Alert.Header));
    const Dashboard  = await fixture.page.$$('//*[@class="introjs-tooltiptext"]//ul/li')
    for (const option of Dashboard) {
        const optionText = await option.textContent();
        console.log(optionText)
      }
    await fixture.page.click (PageObjects.Skip.Next)
    console.log(await fixture.page.textContent(PageObjects.Alert.Header));
    const document   = await fixture.page.$$('//*[@class="introjs-tooltiptext"]//ul/li')
    for (const option of document ) {
        const optionText = await option.textContent();
        console.log(optionText)
      }
    await fixture.page.click(PageObjects.Skip.Done)
    await fixture.page.click(PageObjects.Skip.Yes)

  });

  When('User can able to select on Advance search in Document Type', async function () {
    
    await fixture.page.click(PageObjects.Advance_Search.Document_clear)
    await fixture.page.click(PageObjects.Advance_Search.Document)
    await fixture.page.fill(PageObjects.Advance_Search.Document,testdata.Documents)
    await fixture.page.click(PageObjects.Advance_Search.Drop_down_select)

  });

  When('User can able to declared on Advance search in Document number', async function () {

    try {
        const query_document = databasequrey.Query.Invoice_Registration ;
        const data_connection = await sql.executeQuery('SCM', query_document);
        const HMRN_PO_Number = await data_connection.recordset[0].HMRN_PO_Number;
        
        await fixture.page.click(PageObjects.Advance_Search.Document_No)
        await fixture.page.fill(PageObjects.Advance_Search.Document_No, HMRN_PO_Number)
        console.log('Purchase Order Number : ' + HMRN_PO_Number)

      } catch (error) {
        console.log(error)
      }
    
  });

  When('User can able to declared on Advance search in Document number for Edit and Cancel', async function () {

    try {
        const query_document = databasequrey.Query.Invoice_Registration_Edit_Cancel ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        const HLRV_PO_Number = await data_connection.recordset[0].HLRV_PO_Number;
        
        await fixture.page.click(PageObjects.Advance_Search.Document_No)
        await fixture.page.fill(PageObjects.Advance_Search.Document_No, HLRV_PO_Number)
        console.log('Purchase Order Number : ' + HLRV_PO_Number)

      } catch (error) {
        console.log(error)
      }
    
  });

  When('User can able to declared on Advance search in Job code', async function () {

    
   /* await fixture.page.click(PageObjects.Advance_Search.Job)
    const Job = await fixture.page.locator(PageObjects.Advance_Search.Drop_down_select).isEnabled()
    if (Job) {
      
      try {
        const query_document = databasequrey.Query.Invoice_Registration ;
        const data_connection = await sql.executeQuery('SCM', query_document);
        const HMRN_Job_Code = await data_connection.recordset[0].HMRN_Job_Code;
  
        await fixture.page.click(PageObjects.Advance_Search.Job)
        await fixture.page.fill(PageObjects.Advance_Search.Job, HMRN_Job_Code)
        await fixture.page.click(PageObjects.Advance_Search.Drop_down_select)
  
      } catch (error) {
        console.log(error)
      }

    } else {
      console.log('')
    }*/
    
    
  });

  When('User can able to declared on Advance search in Vendor code', async function () {

   /* const vendor = await fixture.page.locator(PageObjects.Advance_Search.Vendor).isEnabled()
    if (vendor) {

      try {
        const query_document = databasequrey.Query.Invoice_Registration ;
        const data_connection = await sql.executeQuery('SCM', query_document);
        const HMRN_BA_Code = await data_connection.recordset[0].HMRN_BA_Code;
  
        await fixture.page.click(PageObjects.Advance_Search.Vendor)
        await fixture.page.fill(PageObjects.Advance_Search.Vendor, HMRN_BA_Code)
        await fixture.page.click(PageObjects.Advance_Search.Drop_down_select)
  
      } catch (error) {
        console.log(error)
      }
      
    } else {
      console.log('')
    }*/
    
    
  });

  When('User can able to declared on Advance search in Job code for All Tab Approved', async function () {
    
       /* await fixture.page.click(PageObjects.Advance_Search.Job)
        const query_document = databasequrey.Query.Invoice_Registration_Inprogress_View ;
        const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {          
            const TLREG_Job_Code = await data_connection.recordset[0].TLREG_Job_Code;
            console.log('Job Code : ' + TLREG_Job_Code);
            await fixture.page.fill(PageObjects.Advance_Search.Job,TLREG_Job_Code)
        } else {
            console.log('No data found in the result set');
        }  */  
   });
 
   When('User can able to declared on Advance search in Job code for All Tab Disbursed', async function () {
 
      /*  await fixture.page.click(PageObjects.Advance_Search.Job)
        const query_document = databasequrey.Query.Invoice_Registration_Disbursed_View ;
        const data_connection = await sql.executeQuery('FAS', query_document);     
        if (data_connection.recordset.length > 0) {          
          const TLREG_Job_Code = await data_connection.recordset[0].TLREG_Job_Code;
          console.log('Job Code : ' + TLREG_Job_Code);
          await fixture.page.fill(PageObjects.Advance_Search.Job,TLREG_Job_Code)
      } else {
          console.log('No data found in the result set');
      }    */

   });

  When('User can able to select on Advance search in Invoice Registration Type', async function () {

    await fixture.page.click(PageObjects.Advance_Search.Document_Type)
    await fixture.page.fill(PageObjects.Advance_Search.Document_Type, testdata.Supplier)
    await fixture.page.click(PageObjects.Advance_Search.Drop_down_select)

  });

  When('User can able to click on Advance search in search icon', async function () {
    await fixture.page.click(PageObjects.Advance_Search.search)
  });

  When('User can able to verify on Order Number for listed', async function () {

    let HMRN_PO_Number
    await fixture.page.waitForLoadState()
    const Order_Number = await fixture.page.textContent(PageObjects.listing.Order_No)
    console.log(Order_Number)
    try {
        const query_document = databasequrey.Query.Invoice_Registration ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        HMRN_PO_Number = await data_connection.recordset[0].HMRN_PO_Number;       

      } catch (error) {
        console.log(error)
      }

      if (Order_Number === HMRN_PO_Number) {
        console.log ('Both Order Number Matched')
      } else {
        console.log ('Both Order Number Not Matched')
      }

  });

  When('User can able to verify on MRN_Bill Number count for listed', async function () {
    console.log('Bill/MRN Present Count : ' + await fixture.page.textContent(PageObjects.listing.MRN_Bill_Count))
  });

  When('User can able to verify on Invoice Registration count for listed', async function () {
    console.log('Invoice Reg Present Count : ' + await fixture.page.textContent(PageObjects.listing.Invoice_Reg_count))
  });

  When('User can able to click on Invoice Registration Number', async function () {
    await fixture.page.click(PageObjects.listing.Invoice_Reg_count)
  });

  When('User can able to click on MRN_Invoice Number', async function () {

   const MRN_Bill = await fixture.page.textContent(PageObjects.listing.MRN_Bill_Count)
   if (MRN_Bill !== '0') {
    await fixture.page.click(PageObjects.listing.MRN_Bill_Count)
   } else {
    console.log('Not available MRN/Bill Number')
   }

  });

  When('User can able to select on Invoice Registration Check Box', async function () {
    await fixture.page.click(PageObjects.Function.Check_box)
  });

  When('User can able to select on Payment Term to create', async function () {
    await fixture.page.click(PageObjects.Function.Payment_Terms)
  });

  When('User can able to click on Invoice Registration creation icon', async function () {
    await fixture.page.hover(PageObjects.Function.Mouse_Over)
    await fixture.page.click(PageObjects.Function.Create)
  });

  When('User can able to clcik on Invoice Details Action on Edit icon', async function () {

    try {
      await fixture.page.locator(PageObjects.Function.Edit).scrollIntoViewIfNeeded()
      await fixture.page.click(PageObjects.Function.Edit)
        
    } catch (error) {
      await fixture.page.hover(PageObjects.Function.Mouse_Over_Invoice_Number)
      await fixture.page.click(PageObjects.Function.Edit)
    }
  });

   When('User can able to clcik on Invoice Details Edit icon in View', async function () {

      await fixture.page.locator(PageObjects.Function.Edit_View).scrollIntoViewIfNeeded()
      await fixture.page.click(PageObjects.Function.Edit_View)

  });

  When('User can able to verify on Passed Invoice Amount', async function () {
    const text = await fixture.page.$('(//*[@class="eip-ml-10"])[1]')
    const Passed = await fixture.page.$('(//*[@class="eip-ml-10"])[2]')
    console.log(await text?.textContent() + ':' + await Passed?.textContent())
  });

  When('User can able to verify on Source Tax Regn No', async function () {
    const text = await fixture.page.$(PageObjects.Function.Source_tax)
    console.log('Source Tax Regn No : '+ await text?.getAttribute('ng-reflect-model'))
  });

  When('User can able to verify on Destination Tax Regn No', async function () {
    const text = await fixture.page.$(PageObjects.Function.Destination_Tax)
    console.log('Destination Tax Regn No : '+ await text?.getAttribute('ng-reflect-model'))
  });

  When('User can able to verify on Type', async function () {
    const text = await fixture.page.$(PageObjects.Function.Type)
    console.log('Type : '+ await text?.getAttribute('ng-reflect-model'))
  });

  When('User can able to verify on Vendor Invoice Number in Invoice Details', async function () {
    await fixture.page.waitForTimeout(2000)
    const text = await fixture.page.$(PageObjects.Function.Vendor_Invoice_No)
    console.log('Vendor Invoice Number : '+await text?.getAttribute('ng-reflect-model'))
  });

  When('User can able to verify on Vendor Invoice Date in Invoice Details', async function () {
    await fixture.page.waitForTimeout(2000)
    const text = await fixture.page.$(PageObjects.Function.Vendor_Invoice_Date)
    console.log('Vendor Invoice date : '+ await text?.getAttribute('ng-reflect-value'))
  });

  When('User can able to verify on Invoice Amount', async function () {
    await fixture.page.waitForTimeout(2000)
    const text = await fixture.page.$(PageObjects.Function.Invoice_Amount)
    console.log('Invoice Amount : '+await text?.getAttribute('ng-reflect-model'))
  });

  When('User can able to verify on Invoice Total Amount', async function () {
    const text = await fixture.page.$(PageObjects.Function.Invoice_Total_Amount)
    console.log('Invoice Total Amount : '+ await text?.getAttribute('ng-reflect-model'))
  });

  When('User can able to click on Attachments icon for Invoice Registration', async function () {
    await fixture.page.click(PageObjects.Function.Attachments_Icon)

  });

  When('User can able to Document Attachment for Invoice Registration', async function () {

    await fixture.page.waitForTimeout(2000)
    const Attachment =  fixture.page.locator('//*[@class="fa fa-paperclip"]')
    await Attachment.hover()
    await Attachment.click()
    await fixture.page.waitForTimeout(2000);
    await fixture.page.locator('(//input[@name="files" or dir="ltr"])[2]').setInputFiles("src/main/attachement/EIP_Logo.png");
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click('(//*[starts-with(@class,"mat-select-value")])[1]')
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click('//*[text()=" Invoice Copy "]');
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click('//button[text()="Upload Documents"]');
    await fixture.page.waitForTimeout(3000);
    console.log(await fixture.page.textContent(PageObjects.Alert.Header))
    console.log(await fixture.page.textContent(PageObjects.Alert.Details))   
    await fixture.page.click(PageObjects.Alert.ok);
  });


  When('User can able to Document Attachment for Invoice Registration on Rejected', async function () {

    await fixture.page.waitForTimeout(2000)
    const Attachment =  fixture.page.locator('//*[@class="fa fa-paperclip"]')
    await Attachment.hover()
    await Attachment.click()
    await fixture.page.waitForTimeout(2000);
    await fixture.page.locator('(//input[@name="files" or dir="ltr"])[2]').setInputFiles("src/main/attachement/Details.xlsx");
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click('(//*[starts-with(@class,"mat-select-value")])[1]')
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click('//*[text()=" Invoice Copy "]');
    await fixture.page.waitForTimeout(3000);
    await fixture.page.click('//button[text()="Upload Documents"]');
    await fixture.page.waitForTimeout(3000);
    console.log(await fixture.page.textContent(PageObjects.Alert.Header))
    console.log(await fixture.page.textContent(PageObjects.Alert.Details))   
    await fixture.page.click(PageObjects.Alert.ok);
  });

  When('User can able to verify on Attachment Document Number', async function () {
    const text = await fixture.page.$(PageObjects.Function.Document_No)
    console.log('Attachment Vendor Invoice Number : '+await text?.getAttribute('ng-reflect-model'))
  });

  When('User can able to verify on Attachment Document Date', async function () {
    const text = await fixture.page.$(PageObjects.Function.Vendor_Invoice_Date)
    console.log('Attachment Vendor Invoice date : '+await text?.getAttribute('ng-reflect-value'))
  });

  When('User can able to Document Attachment for Invoice Registration for Installation type against', async function () {


    const Document_Avaliable = fixture.page.locator(Invoice_Registration_Objects.Function.Attachment_Details);
    const documentText = await Document_Avaliable.textContent();
    console.log (await documentText)

    if (documentText) {
      Document_NA_Avaliable = documentText.split('Document :')[1]?.split(',')[0].trim();
        // Document_NA_Avaliable = await documentText.split(' ')[19]; 
        console.log('Document Type : ' + Document_NA_Avaliable);
    } else {
        console.log('No text content available');
    }
    if (!['NA', 'Invoice Copy'].includes(Document_NA_Avaliable)) {

      /*const query_document = databasequrey.Query.Invoice_Registration_Installation_Creation ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      const MTD_Trans_Type_Desc = await data_connection.recordset[0].MTD_Trans_Type_Desc;
      const attachmentType = MTD_Trans_Type_Desc.split(' ')[0]; */
      console.log('Attachment Type : '+ await documentType)
      await fixture.page.waitForTimeout(2000)
      const Attachment =  fixture.page.locator('//*[@class="fa fa-paperclip"]')
      await Attachment.hover()
      await Attachment.click()
      await fixture.page.waitForTimeout(2000);
      await fixture.page.locator('(//input[@name="files" or dir="ltr"])[2]').setInputFiles("src/main/attachement/Hello.txt");
      await fixture.page.waitForTimeout(3000);
      await fixture.page.click('(//*[starts-with(@class,"mat-select-value")])[1]')
      await fixture.page.waitForTimeout(3000);
      const xpath = await fixture.page.click('(//*[contains(text()," '+documentType+' ")])//parent::mat-option');
      console.log (xpath)
      await fixture.page.waitForTimeout(3000);
      await fixture.page.click('//button[text()="Upload Documents"]');
      await fixture.page.waitForTimeout(3000);
      console.log(await fixture.page.textContent(PageObjects.Alert.Header))
      console.log(await fixture.page.textContent(PageObjects.Alert.Details))   
      await fixture.page.click(PageObjects.Alert.ok);
      
    } else {    
      console.log('Attachment Document : NA')
    }
    
  });

  When('User can able to Document Attachment for Invoice Registration for Advance type against', async function () {

    const Document_Avaliable = fixture.page.locator(Invoice_Registration_Objects.Function.Attachment_Details);
    const documentText = await Document_Avaliable.textContent();
    console.log (await documentText)

    if (documentText) {
        
       Document_NA_Avaliable = documentText.split('Document :')[1]?.split(',')[0].trim();
        // Document_NA_Avaliable = await documentText.split(' ')[15]; 
      console.log('Document Type : ' + Document_NA_Avaliable);
    } else {
        console.log('No text content available');
    }
    
    if (!['NA', 'Invoice Copy'].includes(Document_NA_Avaliable)) {

    /*  const query_document = databasequrey.Query.Invoice_Registration_Advance_Creation ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      const MTD_Trans_Type_Desc = await data_connection.recordset[0].MTD_Trans_Type_Desc;
      const attachmentType = MTD_Trans_Type_Desc.split(' ')[0]; */
      console.log('Attachment Type : '+ await documentType)
      await fixture.page.waitForTimeout(2000)
      const Attachment =  fixture.page.locator('//*[@class="fa fa-paperclip"]')
      await Attachment.hover()
      await Attachment.click()
      await fixture.page.waitForTimeout(2000);
      await fixture.page.locator('(//input[@name="files" or dir="ltr"])[2]').setInputFiles("src/main/attachement/Hello.txt");
      await fixture.page.waitForTimeout(3000);
      await fixture.page.click('(//*[starts-with(@class,"mat-select-value")])[1]')
      await fixture.page.waitForTimeout(3000);
      const xpath = await fixture.page.click('(//*[contains(text()," '+documentType+' ")])//parent::mat-option');
      console.log (xpath)
      await fixture.page.waitForTimeout(3000);
      await fixture.page.click('//button[text()="Upload Documents"]');
      await fixture.page.waitForTimeout(3000);
      console.log(await fixture.page.textContent(PageObjects.Alert.Header))
      console.log(await fixture.page.textContent(PageObjects.Alert.Details))   
      await fixture.page.click(PageObjects.Alert.ok);
      
    } else {    
      console.log('Attachment Document : NA')
    }
    
  });

  When('User can able to declared on Attachment Document Number', async function () {
    
    const text = await fixture.page.$(PageObjects.Function.Attachment_Doc_no)
    if (text?.isEnabled()) {
      text?.click()
      text?.fill(testdata.Invoice_Inward)
      await fixture.page.waitForTimeout(2000)
      console.log('Attachment Vendor Invoice Number : '+await text?.getAttribute('ng-reflect-model'))
      
    } else {
      console.log('Not Present')
    }
    
  });

  When('User can able to declared on Attachment Document Date', async function () {

    const Date = await fixture.page.$(Invoice_Registration_Objects.Function.Attachment_Date)
    if (Date?.isEnabled()) {
      await fixture.page.click(Invoice_Registration_Objects.Function.Attachment_Date)
      await fixture.page.click(Invoice_Registration_Objects.Function.Calendar_today)
      const text = await fixture.page.$(PageObjects.Function.Attachment_Date_selected)
      await fixture.page.waitForTimeout(2000)
      console.log('Attachment Vendor Invoice date : '+await text?.getAttribute('ng-reflect-value'))
    } else {
      console.log('Not Present')
    }
    
  });

  When('User can able to click on submit icon for Invoice Registration', async function () {

    const Submit_Button_Enable = fixture.page.locator(PageObjects.Function.Submit)
    if (await Submit_Button_Enable.isEnabled()) {
      await fixture.page.click(PageObjects.Function.Submit)
    } else {
      console.log('Submit Button Not Enabled, Already Invoice Registration Created');     
    }
    
  });

  When('User can able to click on submit icon for Invoice Registration - Advance', async function () {

    const Document_Avaliable = fixture.page.locator(Invoice_Registration_Objects.Function.Attachment_Details);
    const documentText = await Document_Avaliable.textContent();
    console.log (await documentText)

    if (documentText) {
        Document_NA_Avaliable = documentText.split('Document :')[1]?.split(',')[0].trim();
        // Document_NA_Avaliable = await documentText.split(' ')[19]; 
        console.log('Document Type : ' + Document_NA_Avaliable);
    } else {
        console.log('No text content available');
    }

    if (Document_NA_Avaliable !== 'NA') { 
      await fixture.page.click(PageObjects.Function.Submit)
    } else {
        console.log('Attachment Document Not Avaliable');
    }
   
  });


  When('User can able to click on submit icon for Invoice Registration - Installation', async function () {

    const Document_Avaliable = fixture.page.locator(Invoice_Registration_Objects.Function.Attachment_Details);
    const documentText = await Document_Avaliable.textContent();
    console.log (await documentText)

    if (documentText) {
        Document_NA_Avaliable = documentText.split('Document :')[1]?.split(',')[0].trim();
        // Document_NA_Avaliable = await documentText.split(' ')[19]; 
        console.log('Document Type : ' + Document_NA_Avaliable);
    } else {
        console.log('No text content available');
    }

    if (Document_NA_Avaliable !== 'NA') { 
      await fixture.page.click(PageObjects.Function.Submit)
    } else {
        console.log('Attachment Document Not Avaliable');
    }
   
  });


  When('User can able to Handel on alert box for Invoice Registration', async function () {

    await fixture.page.waitForTimeout(1000)
      try {
        const yes = fixture.page.locator(PageObjects.Alert.Yes).isVisible()

        if (await yes) {
          // console.log(await fixture.page.textContent(PageObjects.Function.Header))
          // console.log(await fixture.page.textContent(PageObjects.Function.Details))
          await fixture.page.click(PageObjects.Alert.Yes)
        } else {
          console.log('Not Present in Alert Message Box')
        }
      } catch (error) {
        console.log('Not Present in Passing Amount Mismatch Validation : ' + error);
        
      }
    
  try {
    console.log(await fixture.page.textContent(PageObjects.Function.Header))
    console.log(await fixture.page.innerText(PageObjects.Function.Details))
  } catch (error) {
    console.log('Not Handel for Alert Box')
  }

  try {
    const Inv_Reg_no = await fixture.page.textContent(Invoice_Registration_Objects.Function.Invoice_Reg_Number);
    if (Inv_Reg_no && Inv_Reg_no.includes(':')) {
        const afterColon = Inv_Reg_no.split(':')[1].trim();
        const lastSlashIndex = afterColon.lastIndexOf('/');
        LR_Number = lastSlashIndex !== -1 ? afterColon.substring(0, lastSlashIndex) : afterColon; 
        console.log("(EBR) Reference No :", LR_Number);
    } else {
        console.log("Invoice Registration Number not in expected format or not found.");
    }
  } catch (error) {
    console.log("Invoice Registration Number not in expected format or not found.");
  }

    try {
      await fixture.page.click(PageObjects.Function.Ok)
    } catch (error) {
      await fixture.page.click(PageObjects.Alert.ok)
    }
  });

  When('User can able to verify latest Document DS Code for Invoice Registration', async function () {
    try {
      const query_document = databasequrey.Query.Invoice_Registration_DS_Code ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      const Tlreg_Ds_Code = await data_connection.recordset[0].TLREG_DS_Code;
      console.log('Latest Document DS Code : ' + Tlreg_Ds_Code)
    } catch (error) {
      console.log(error)
    }
  });

  Then('User can able to sign out on Site Accountant', async function () {
    
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(PageObjects.signout.Home)
    await fixture.page.click(PageObjects.signout.signout_dropdown)
    await fixture.page.click(PageObjects.signout.signout)
    console.log('Signout')

  });

  Given('user can able to Login Function on Site Accountant PO Against EBR - Advance', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(PageObjects.LoginPage.Otheruser);
    const query_document = databasequrey.Query.Invoice_Registration_Advance_Creation ;
    const data_connection = await sql1.executeQuery('FAS', query_document);
    await fixture.page.waitForTimeout(2000)
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)
    await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
    await fixture.page.click(PageObjects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(3000);
    await fixture.page.waitForTimeout(3000);
    const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
    const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)

  });

  When('User can able to click on added to po Against', async function () {
    
    await fixture.page.hover(Invoice_Registration_Objects.Function.Grid_Roll)
    await fixture.page.click(Invoice_Registration_Objects.Function.creation)

  });

  When('User can able to select on Invoice Type', async function () {
    
    await fixture.page.click(Invoice_Registration_Objects.Function.Type)
    console.log ('Type : ' + await fixture.page.textContent(Invoice_Registration_Objects.Advance_Search.Drop_down_select))
    await fixture.page.click(Invoice_Registration_Objects.Advance_Search.Drop_down_select)

  });

  When('User can able to declared on Vendor Invoice Number in Invoice Details', async function () {
    let DatePartString
    await fixture.page.click(Invoice_Registration_Objects.Function.Vendor_Invoice_No)
    try {
      const query_document = databasequrey.Query.Invoice_Number_Datebase ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      await fixture.page.waitForTimeout(5000)
      DatePartString = await data_connection.recordset[0].DatePartString;
      console.log('Invoice Registration Number : ' + DatePartString)
    } catch (error) {
      console.log(error)
    }
  
  await fixture.page.fill(Invoice_Registration_Objects.Function.Vendor_Invoice_No, DatePartString)

  });

  When('User can able to declared on Vendor Invoice Date in Invoice Details', async function () {
    await fixture.page.click(Invoice_Registration_Objects.Function.Vendor_Invoice_Date_Calendar)
    await fixture.page.click(Invoice_Registration_Objects.Function.Calendar_today)
  });

  When('User can able to declared on Basic Amount', async function () {
    
    await fixture.page.waitForTimeout(2000)
    const deleteIcon = fixture.page.locator(Invoice_Registration_Objects.Function.Delete);
    const count = await deleteIcon.count();

    if (count > 0) {
      for (let i = 0; i < count; i++) {
        await deleteIcon.first().click();  // always clicks the current first icon
        await fixture.page.waitForTimeout(1000);
      }
      console.log('All Delete icons clicked successfully');
    } else {
      console.log('Not Present Other Components');
    }

    await fixture.page.click(Invoice_Registration_Objects.Function.Base_Amount)
    await fixture.page.fill(Invoice_Registration_Objects.Function.Base_Amount,'500')

  });

  When('User can able to declared on Advance search in Document number for Advance Purchase Order', async function () {

    try {
        const query_document = databasequrey.Query.Invoice_Registration_Advance_Creation ;
        const data_connection = await sql.executeQuery('SCM', query_document);
        const HPO_PO_Number = await data_connection.recordset[0].HPO_PO_Number;
        
        await fixture.page.click(PageObjects.Advance_Search.Document_No)
        await fixture.page.fill(PageObjects.Advance_Search.Document_No, HPO_PO_Number)
        console.log('Purchase Order Number : ' + HPO_PO_Number)

      } catch (error) {
        console.log(error)
      }
    
  });

  When('User can able to Handel on Confirmation on Invoice amount and passing amount not match', async function () {

    await fixture.page.waitForTimeout(2000)
    const Confirmation = await fixture.page.locator(Invoice_Registration_Objects.Alert.Yes).isVisible()
    if (Confirmation) {
      try {
        console.log (await fixture.page.textContent(Invoice_Registration_Objects.Alert.Header))
        console.log(await fixture.page.textContent(Invoice_Registration_Objects.Alert.Details))
        await fixture.page.click(Invoice_Registration_Objects.Alert.Yes)
      } catch (error) {
        console.log(error)
      }
    } else {
      console.log()
    }
    
});

Given('user can able to Login Function on Site Accountant PO Against EBR - Installation', async function () {
  
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    await fixture.page.click(PageObjects.LoginPage.Otheruser);  
    const query_document = databasequrey.Query.Invoice_Registration_Installation_Creation ;
    const data_connection = await sql1.executeQuery('FAS', query_document);
    await fixture.page.waitForTimeout(2000)
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)   
    await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
    await fixture.page.click(PageObjects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
    const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
    const user_text = await user.innerText();
    const user_time_text = await user_time.innerText();
    console.log(' Logged-In User : ' + user_text)
    console.log(' Session Start Time : ' + user_time_text)

});

When('User can able to declared on Advance search in Document number for Installation Purchase Order', async function () {
     
    let HPO_PO_Number
    const query_document = databasequrey.Query.Invoice_Registration_Installation_Creation ;
    const data_connection = await sql1.executeQuery('FAS', query_document);
      if (data_connection.recordset.length > 0) {           
          HPO_PO_Number = data_connection.recordset[0].HPO_PO_Number;
      }  
    await fixture.page.click(PageObjects.Advance_Search.Document_No)
    await fixture.page.fill(PageObjects.Advance_Search.Document_No, HPO_PO_Number)
    console.log('Purchase Order Number : ' + HPO_PO_Number)
  
});

When('User can able to click on Save Draft icon for Invoice Registration', async function () {
  await fixture.page.click(PageObjects.Function.Save_Draft)
});

When('User can able to click on Save Draft icon for Invoice Registration - Advance', async function () {

  const Document_Avaliable = fixture.page.locator(Invoice_Registration_Objects.Function.Attachment_Details);
  const documentText = await Document_Avaliable.textContent();
  console.log (await documentText)

  if (documentText) {
    Document_NA_Avaliable = documentText.split('Document :')[1]?.split(',')[0].trim();
      // Document_NA_Avaliable = await documentText.split(' ')[15]; 
      console.log('Document Type : ' + Document_NA_Avaliable);
  } else {
      console.log('No text content available');
  }

  if (Document_NA_Avaliable !== 'NA') { 
    await fixture.page.click(PageObjects.Function.Save_Draft)
  } else {
    console.log('Attachment Document Not Avaliable');
}
 
});

When('User can able to click on Save Draft for Invoice Registration - Installation', async function () {

  const Document_Avaliable = fixture.page.locator(Invoice_Registration_Objects.Function.Attachment_Details);
  const documentText = await Document_Avaliable.textContent();
  console.log (await documentText)

  if (documentText) {
    Document_NA_Avaliable = documentText.split('Document :')[1]?.split(',')[0].trim();
      // Document_NA_Avaliable = await documentText.split(' ')[15]; 
      console.log('Document Type : ' + Document_NA_Avaliable);
  } else {
      console.log('No text content available');
  }

  if (Document_NA_Avaliable !== 'NA') { 
    await fixture.page.click(PageObjects.Function.Save_Draft)
  } else {
    console.log('Attachment Document Not Avaliable');
}
 
});


When('User can able to select on Advance search in Invoice Registration Type All', async function () {

  await fixture.page.click(PageObjects.Advance_Search.Document_Type)
  await fixture.page.fill(PageObjects.Advance_Search.Document_Type, 'All')
  await fixture.page.waitForTimeout(3000)
  console.log('Invoice Registration Type : ' + await fixture.page.textContent(PageObjects.Advance_Search.Drop_down_select))
  await fixture.page.click(PageObjects.Advance_Search.Drop_down_select)

});

When('User can able to select on search in Document Type for Invoice Registration', async function () {
    
  await fixture.page.click(PageObjects.Advance_Search.Document_clear)
  await fixture.page.click(PageObjects.Advance_Search.Document)
  await fixture.page.fill(PageObjects.Advance_Search.Document,testdata.Document)
  await fixture.page.click(PageObjects.Advance_Search.Drop_down_select)

});

When('User can able to declared on Advance search in Document number for Advance Invoice Registration', async function () {

  try {
      const query_document = databasequrey.Query.Invoice_Registration_View;
      const data_connection = await sql.executeQuery('FAS', query_document);
      const HPO_PO_Number = await data_connection.recordset[0].TLREG_LR_Number;
      
      await fixture.page.click(PageObjects.Advance_Search.Document_No)
      await fixture.page.fill(PageObjects.Advance_Search.Document_No, HPO_PO_Number)
      console.log('LR (EBR) Number : ' + HPO_PO_Number)
    } catch (error) {
      console.log(error)
    }  
});

Given('User can able to Login Function on Site Accountant Invoice Registration', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
  await fixture.page.click(PageObjects.LoginPage.Otheruser);
  try {
      const query_document = databasequrey.Query.Invoice_Registration_View ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      await fixture.page.waitForTimeout(2000)
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }    
  await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
  await fixture.page.click(PageObjects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(6000);
  const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
  const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
  const user_text = await user.innerText();
  const user_time_text = await user_time.innerText();
  console.log(' Logged-In User : ' + user_text)
  console.log(' Session Start Time : ' + user_time_text)

});

When('User can able to close on Document Attachment alert box for Invoice Registration', async function () {  
  await fixture.page.waitForLoadState()
  await fixture.page.waitForTimeout(8000)
  const Alter = await fixture.page.$(Invoice_Registration_Objects.Function.Document_Attachment_Ok)
  if (await Alter?.isVisible()) {
    await Alter?.click()
  } else {
    console.log('Document not Present')
  }
  await fixture.page.click(Invoice_Registration_Objects.Function.Document_attachment_close)
});

When('User can able to click on Document Attachment icon for Invoice Registration', async function () {
  await fixture.page.waitForLoadState()
  await fixture.page.hover(Invoice_Registration_Objects.Function.Roll)
  await fixture.page.click(Invoice_Registration_Objects.Function.Document_Attachment_View)
});

When('User can able to click on All Tab', async function () {
  await fixture.page.waitForLoadState()
  console.log('Tab : ' + await fixture.page.textContent(Invoice_Registration_Objects.Function.All_Tab));
  await fixture.page.click(Invoice_Registration_Objects.Function.All_Tab)
});

Given('User can able to Login Function on Site Accountant Invoice Registration Inprogress', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
  await fixture.page.click(PageObjects.LoginPage.Otheruser);
  const query_document = databasequrey.Query.Invoice_Registration_Inprogress_View ;
  const data_connection = await sql.executeQuery('FAS', query_document);
  await fixture.page.waitForTimeout(2000)
  Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
  console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)  
  await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
  await fixture.page.click(PageObjects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(6000);
  const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
  const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
  const user_text = await user.innerText();
  const user_time_text = await user_time.innerText();
  console.log(' Logged-In User : ' + user_text)
  console.log(' Session Start Time : ' + user_time_text)

});

Given('User can able to Login Function on Site Accountant Invoice Registration Disbursed', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
  await fixture.page.click(PageObjects.LoginPage.Otheruser);
  try {
      const query_document = databasequrey.Query.Invoice_Registration_Disbursed_View ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      await fixture.page.waitForTimeout(2000)
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }    
  await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
  await fixture.page.click(PageObjects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(6000);
  const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
  const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
  const user_text = await user.innerText();
  const user_time_text = await user_time.innerText();
  console.log(' Logged-In User : ' + user_text)
  console.log(' Session Start Time : ' + user_time_text)

});

When('User can able to click on Inprogress Tab', async function () {
  await fixture.page.waitForLoadState()
  console.log('Tab : ' + await fixture.page.textContent(Invoice_Registration_Objects.Function.Inprogress_Tab));
  await fixture.page.click(Invoice_Registration_Objects.Function.Inprogress_Tab)
});

When('User can able to click on Disbursed Tab', async function () {
  await fixture.page.waitForLoadState()
  console.log('Tab : ' + await fixture.page.textContent(Invoice_Registration_Objects.Function.Disbursed_Tab));
  await fixture.page.click(Invoice_Registration_Objects.Function.Disbursed_Tab)
});

When('User can able to declared on Advance search in Document number for Advance Invoice Registration Inprogress', async function () {

  try {
      const query_document = databasequrey.Query.Invoice_Registration_Inprogress_View;
      const data_connection = await sql.executeQuery('FAS', query_document);
      const HPO_PO_Number = await data_connection.recordset[0].TLREG_LR_Number;
      
      await fixture.page.click(PageObjects.Advance_Search.Document_No)
      await fixture.page.fill(PageObjects.Advance_Search.Document_No, HPO_PO_Number)
      console.log('LR (EBR) Number : ' + HPO_PO_Number)
    } catch (error) {
      console.log(error)
    }  
});

When('User can able to declared on Advance search in Document number for Advance Invoice Registration Disbursed', async function () {

  try {
      const query_document = databasequrey.Query.Invoice_Registration_Disbursed_View;
      const data_connection = await sql.executeQuery('FAS', query_document);
      const HPO_PO_Number = await data_connection.recordset[0].TLREG_LR_Number;
      
      await fixture.page.click(PageObjects.Advance_Search.Document_No)
      await fixture.page.fill(PageObjects.Advance_Search.Document_No, HPO_PO_Number)
      console.log('LR (EBR) Number : ' + HPO_PO_Number)
    } catch (error) {
      console.log(error)
    }  
});

When('User can able to click Invoice Registration View', async function () {
 
  await fixture.page.waitForLoadState()
  await fixture.page.waitForTimeout(3000)
  const view = fixture.page.locator(PageObjects.Function.Invoice_Registration_View)
  await view.hover()
  await view.click()

});

When('User can able to close Invoice Registration View', async function () {

  await fixture.page.waitForLoadState()
  await fixture.page.waitForTimeout(3000)
  const view = fixture.page.locator(PageObjects.Function.Action_Trace)
  if (await view.isVisible()) {
    await view.scrollIntoViewIfNeeded()
    console.log(await view.textContent());
  } else {
    console.log('Action trace not present');
    
  }
  await fixture.page.click(PageObjects.Function.View_close) 

});

Given('User can able to Login Function on Site Accountant Invoice Registration Rejected', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
  await fixture.page.click(PageObjects.LoginPage.Otheruser);
  try {
      const query_document = databasequrey.Query.Invoice_Registration_Rejection_View ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      await fixture.page.waitForTimeout(2000)
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }    
  await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
  await fixture.page.click(PageObjects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(6000);
  const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
  const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
  const user_text = await user.innerText();
  const user_time_text = await user_time.innerText();
  console.log(' Logged-In User : ' + user_text)
  console.log(' Session Start Time : ' + user_time_text)

});

When('User can able to declared on Advance search in Document number for Advance Invoice Registration Rejected', async function () {

  try {
      const query_document = databasequrey.Query.Invoice_Registration_Rejection_View;
      const data_connection = await sql.executeQuery('FAS', query_document);
      const HPO_PO_Number = await data_connection.recordset[0].TLREG_LR_Number;
      
      await fixture.page.click(PageObjects.Advance_Search.Document_No)
      await fixture.page.fill(PageObjects.Advance_Search.Document_No, HPO_PO_Number)
      console.log('LR (EBR) Number : ' + HPO_PO_Number)
    } catch (error) {
      console.log(error)
    }  
});

Given('User can able to Login Function on Site Accountant Invoice Registration Partly Created', async function () {
    
  let Login_User_Name
  await fixture.page.goto(testdata.Environment)
  await fixture.page.click(PageObjects.LoginPage.Otheruser);
  try {
      const query_document = databasequrey.Query.Invoice_Registration_Partly_Created_View ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      await fixture.page.waitForTimeout(2000)
      Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
      console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)
    } catch (error) {
      console.log(error)
    }    
  await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
  await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
  await fixture.page.click(PageObjects.LoginPage.Loginbutton);
  await fixture.page.waitForTimeout(6000);
  const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
  const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
  const user_text = await user.innerText();
  const user_time_text = await user_time.innerText();
  console.log(' Logged-In User : ' + user_text)
  console.log(' Session Start Time : ' + user_time_text)

});

Given('User can able to Login Function on Invoice Registration View Access for PVC EBR', async function () {
          let Login_User_Name
            await fixture.page.goto(testdata.Environment)
            await fixture.page.click(PageObjects.LoginPage.Otheruser);
            try {
                const query_document = databasequrey.Query.Invoice_Registration_PVC_EBR_View ;
                const data_connection = await sql.executeQuery('FAS', query_document);
                await fixture.page.waitForTimeout(2000)
                Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
                console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)
              } catch (error) {
                console.log(error)
              }    
            await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
            await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
            await fixture.page.click(PageObjects.LoginPage.Loginbutton);
            await fixture.page.waitForTimeout(6000);
            const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
            const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
            const user_text = await user.innerText();
            const user_time_text = await user_time.innerText();
            console.log(' Logged-In User : ' + user_text)
            console.log(' Session Start Time : ' + user_time_text)
         });

Given('User can able to Login Function on Invoice Registration View Access for Direct Purchase EBR', async function () {
           let Login_User_Name
            await fixture.page.goto(testdata.Environment)
            await fixture.page.click(PageObjects.LoginPage.Otheruser);
            try {
                const query_document = databasequrey.Query.Invoice_Registration_Direct_Purchase_EBR_View ;
                const data_connection = await sql.executeQuery('FAS', query_document);
                await fixture.page.waitForTimeout(2000)
                Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
                console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)
              } catch (error) {
                console.log(error)
              }    
            await fixture.page.fill(PageObjects.LoginPage.Username, Login_User_Name)
            await fixture.page.fill(PageObjects.LoginPage.Password, testdata.Password)
            await fixture.page.click(PageObjects.LoginPage.Loginbutton);
            await fixture.page.waitForTimeout(6000);
            const user = fixture.page.locator(PageObjects.LoginPage.User_Name)
            const user_time = fixture.page.locator(PageObjects.LoginPage.Time_User_Login)
            const user_text = await user.innerText();
            const user_time_text = await user_time.innerText();
            console.log(' Logged-In User : ' + user_text)
            console.log(' Session Start Time : ' + user_time_text)
         });

When('User can able to declared on Advance search in Document number for Advance Invoice Registration Partly Created', async function () {

  try {
      const query_document = databasequrey.Query.Invoice_Registration_Partly_Created_View;
      const data_connection = await sql.executeQuery('FAS', query_document);
      const HPO_PO_Number = await data_connection.recordset[0].EBR_NUMBER;
      
      await fixture.page.click(PageObjects.Advance_Search.Document_No)
      await fixture.page.fill(PageObjects.Advance_Search.Document_No, HPO_PO_Number)
      console.log('LR (EBR) Number : ' + HPO_PO_Number)
    } catch (error) {
      console.log(error)
    }  
});

When('User can able to declared on Advance search in Document number for PVC EBR', async function () {
      
      const query_document = databasequrey.Query.Invoice_Registration_PVC_EBR_View;
      const data_connection = await sql.executeQuery('FAS', query_document);
      const HPO_PO_Number = await data_connection.recordset[0].TLREG_LR_Number;
      
      await fixture.page.click(PageObjects.Advance_Search.Document_No)
      await fixture.page.fill(PageObjects.Advance_Search.Document_No, HPO_PO_Number)
      console.log('EBR Number : ' + HPO_PO_Number)
    
         });

When('User can able to declared on Advance search in Document number for Direct Purchase EBR', async function () {
           const query_document = databasequrey.Query.Invoice_Registration_Direct_Purchase_EBR_View;
            const data_connection = await sql.executeQuery('FAS', query_document);
            const HPO_PO_Number = await data_connection.recordset[0].TLREG_LR_Number;
            
            await fixture.page.click(PageObjects.Advance_Search.Document_No)
            await fixture.page.fill(PageObjects.Advance_Search.Document_No, HPO_PO_Number)
            console.log('EBR Number : ' + HPO_PO_Number)

         });

When('User can able to Validation on Table from Invoice Registration', async function () {

      const query = `
          DECLARE @EBR VARCHAR(30) = '${LR_Number}';
          SELECT * FROM eip40fin.acp.FAS_T_Ledger_Register_Vendor_Bill_Break_Up WITH (NOLOCK) WHERE TLRVB_LR_Number = @EBR;
          SELECT * FROM EIP40FIN.ACP.FAS_T_Ledger_Register_Gross_Amount_Break_UP WITH (NOLOCK) WHERE TLRAB_LR_Number = @EBR;
          SELECT * FROM EIP40FIN.ACP.FAS_T_ledger_Register WITH (NOLOCK) WHERE TLREG_LR_Number = @EBR;
          SELECT * FROM EIP40FIN.ACP.FAS_H_Ledger_Register_Vendor WITH (NOLOCK) WHERE HLRV_LR_Number = @EBR;
          SELECT * FROM EIP40FIN.ACP.FAS_D_Ledger_Register_Vendor WITH (NOLOCK) WHERE DLRV_LR_Number = @EBR;
          SELECT * FROM EIP40FIN.COM.GEN_T_Document_Approvals WITH (NOLOCK) WHERE TDAPR_Document_Reference_Number = @EBR;
      `;
      
      try {
          const data_connection = await sql.executeQuery('FAS', query);
          const recordsets = data_connection.recordsets;  
          recordsets.forEach((recordset: any, index: number) => {
              if (recordset.length > 0) {
                  const columns = Object.keys(recordset[0]);

                  switch(index) {
                      case 0:
                          console.log('--- Vendor Bill Break Up Table Details ---');
                          break;
                      case 1:
                          console.log('--- Gross Amount Break Up Table Details ---');
                          break;
                      case 2:
                          console.log('--- T Ledger Register ---');
                          break;
                      case 3:
                          console.log('--- H Ledger Register ---');
                          break;

                      case 4:
                            console.log('--- D Ledger Register ---');
                            break;
                      case 5:
                          console.log('--- Document Approvals ---');
                          break;
                  }
                  recordset.forEach((row: { [key: string]: any }) => {
                      columns.forEach(column => {
                          console.log(`${column}: ${row[column]}`);
                      });
                      console.log('----------------');
                  });
              } else {
                  console.log(`No records found for result set ${index + 1}.`);
              }
          });
          } catch (err) {
              console.error('Error executing query:', err);
          }
  });

  When('User can able to Handel on alert box for Invoice Registration Document Attachment', async function () {
  
    await fixture.page.waitForTimeout(1000)  
    const Document_Avaliable = fixture.page.locator(Invoice_Registration_Objects.Function.Attachment_Details);
    const documentText = await Document_Avaliable.textContent();
    console.log (documentText)

    if (documentText) {
      Document_NA_Avaliable = documentText.split('Document :')[1]?.split(',')[0].trim(); 
        // Document_NA_Avaliable = await documentText.split(' ')[15]; 
        console.log('Document Type : ' + Document_NA_Avaliable);

      
        } else {
          console.log('No text content available');
      }

        if (!['NA', 'Invoice Copy'].includes(Document_NA_Avaliable)) { 
          try {
            console.log(await fixture.page.textContent(PageObjects.Function.Header))
            console.log(await fixture.page.innerText(PageObjects.Function.Details))
          } catch (error) {
            console.log('Not Handel for Alert Box')
          }
        
            const Document_Type_Popup = fixture.page.locator(Invoice_Registration_Objects.Function.Document_Type_Popup);
            const Document_Type_Popup_text = await Document_Type_Popup.textContent();
            console.log (await Document_Type_Popup_text)
        
            if (Document_Type_Popup_text) {
        
              const parts = Document_Type_Popup_text.split('for ');
              documentType = parts.length > 1 ? parts[1].trim() : 'Unknown';
              console.log('Document Type: ' + documentType);
        
            } else {
                console.log('No text content available');
            }
        
            try {
              await fixture.page.click(PageObjects.Function.Ok)
            } catch (error) {
              await fixture.page.click(PageObjects.Alert.ok)
            }
        } else {
          console.log('Attachment Document Not Avaliable');
      }

  });

    When('User can able to declare on Reference Date', async function () {
    
    const Ref_Date = fixture.page.locator(Invoice_Registration_Objects.Function.Ref_Date_isenable)
    if (await Ref_Date.isVisible()) {
      console.log('Reference Due Date is Auto-Binding');  
      console.log('Reference Due Date : ' + await Ref_Date?.getAttribute('ng-reflect--value'))      
    } else {
      await fixture.page.click(Invoice_Registration_Objects.Function.Ref_Date)
      await fixture.page.click(Invoice_Registration_Objects.Function.Calendar_today) 
    }
    
  });
