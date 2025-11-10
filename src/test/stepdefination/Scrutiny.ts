import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { fixture } from "../hooks/Pagefixture";
import { common_methods } from "../base/Baseclass";
import * as testdata from "../../main/testdata/testdata.json";
import * as sql from "../../main/database/database";
import { databasequrey } from "../../main/database/databasequrey";
import Scrutiny_Objects from "../Locater/Scrutiny Objects";
import { runAI } from './../utils/AIWrapper';
import { expect } from "@playwright/test";
import util from 'util';
import { lookup as dnsLookup } from 'dns';

setDefaultTimeout(150000);

const Base = new common_methods(fixture.page)
let Order_Number: string | null
let LR_Number : string | null
let EBR_No : string | null

Given('User can able to Eip40 Login Function', async function () {
      
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Scrutiny_DP_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
   /* if (await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).isEnabled()) {
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
      await fixture.page.click(Scrutiny_Objects.Function.OK_Button)
    } else {
      console.log('Not present in Information Details')
    }*/
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

    console.log();

  });

  Given('User can able to Eip40 Login Function Bank Purchase', async function () {
      
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Scrutiny_DP_BPB_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
   /* if (await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).isEnabled()) {
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
      await fixture.page.click(Scrutiny_Objects.Function.OK_Button)
    } else {
      console.log('Not present in Information Details')
    }*/
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to declared on LR Number in Advance search', async function () {

    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
      const query_document = databasequrey.Query.Scrutiny_DP_Creation ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
          console.log('LR Number : ' + LREG_LR_Number);
        
        } else {
            console.log('No data found in the result set');
        }
        await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to declared on LR Number in Advance search Bank Purchase', async function () {

    let HLRV_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
      const query_document = databasequrey.Query.Scrutiny_DP_BPB_Creation ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          HLRV_LR_Number = data_connection.recordset[0].HLRV_LR_Number;
          console.log('LR Number : ' + HLRV_LR_Number);
        
        } else {
            console.log('No data found in the result set');
        }
        await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, HLRV_LR_Number)

  });


  When('User can able to declared on Accounting Center in Advance search', async function () {
    let  TLREG_AC_Code
    await fixture.page.waitForTimeout(3000)
  
    await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
      const query_document = databasequrey.Query.Scrutiny_DP_Creation ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
          console.log('Accounting Center Code : ' + TLREG_AC_Code);

        } else {
            console.log('No data found in the result set');
        }
        await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
        console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
        await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)

  });

  When('User can able to declared on Accounting Center in Advance search Bank Purchase', async function () {
    
    let  TLREG_AC_Code
    await fixture.page.waitForTimeout(3000) 
    await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
      const query_document = databasequrey.Query.Scrutiny_DP_BPB_Creation ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
          console.log('Accounting Center Code : ' + TLREG_AC_Code);

        } else {
            console.log('No data found in the result set');
        }
        await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
        console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
        await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)

  });

  When('User can able to selected on Invoice Registration Type to Direct supplier', async function () {

    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.IvoiceRT)
    await fixture.page.fill(Scrutiny_Objects.Function.IvoiceRT, 'Direct MRN')
    await fixture.page.waitForTimeout(2000)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)

  });

  When('User can able to click on Advance search on search icon', async function () {
    await fixture.page.click(Scrutiny_Objects.Function.AS_Search)
  });

  When('User can able to Click on Filter Icon', async function () {
    await fixture.page.click(Scrutiny_Objects.Function.Filter_Icon)
  });

  When('User can able to declared on Filter Order No Direct Purchase MRN Number', async function () {
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.Invoice_Regs_No)
    const query_document = databasequrey.Query.Scrutiny_DP_Creation ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
          console.log('DB LR Number : ' + TLREG_LR_Number);

          await fixture.page.fill(Scrutiny_Objects.Function.Invoice_Regs_No, TLREG_LR_Number)

        } else {
            console.log('No data found in the result set');
        }
  });

  When('User can able to declared on Filter Order No Direct Purchase MRN Number BPB', async function () {

    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.Invoice_Regs_No)
    const query_document = databasequrey.Query.Scrutiny_DP_BPB_Creation ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          const TLREG_LR_Number = data_connection.recordset[0].HLRV_LR_Number;
          console.log('DB LR Number : ' + TLREG_LR_Number);

          await fixture.page.fill(Scrutiny_Objects.Function.Invoice_Regs_No, TLREG_LR_Number)

        } else {
            console.log('No data found in the result set');
        }
  });

  When('User can able to declared on Filter Order type decoument', async function () {
    console.log('21')
  });

  When('User can able to Edit Scrutinize Material', async function () {

    LR_Number = await fixture.page.textContent(Scrutiny_Objects.Function.LR_Number)
    await fixture.page.hover(Scrutiny_Objects.Function.MouseOver)
    await fixture.page.waitForTimeout(1000)
    await fixture.page.click(Scrutiny_Objects.Function.Edit)
    // await fixture.page.waitForTimeout(2000)
    try {
      const yes = await fixture.page.locator(Scrutiny_Objects.Function.Yes_Button).isEnabled()
    if (yes) {
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
      await fixture.page.click(Scrutiny_Objects.Function.Yes_Button)
    } else {
      console.log('Not Present in any Validation Message')
    }
    } catch (error) {
      console.log('Not Present in any Validation Message')
    }

  });

  When('User can verify on get Work Order No', async function () {
    await fixture.page.waitForTimeout(2000)
    console.log(Order_Number = await fixture.page.textContent(Scrutiny_Objects.Function.WO_Number))
  });

  When('User can able to Submit Scrutinize', async function () {
    await fixture.page.click(Scrutiny_Objects.Function.Finance_Approve)
  });

  When('User can able to Handled Popup', async function () {
    await fixture.page.waitForTimeout(3000)
    
   try {
    const yes = await fixture.page.locator(Scrutiny_Objects.Function.Yes_Button).isVisible()
    if (yes) {
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
      await fixture.page.click(Scrutiny_Objects.Function.Yes_Button)
    } else {
      console.log('Not Present in any Validation Message')
    }
   } catch (error) {
    console.log("Not Present in any Validation Message")
   }

    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
    await fixture.page.waitForTimeout(5000)
    await fixture.page.click(Scrutiny_Objects.Function.OK_Button)
  });

  When('User can able to Validation on Data Base DS Code', async function () {

        const query_document = databasequrey.Query.DS_Code ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          const TLREG_DS_Code = data_connection.recordset[0].TLREG_DS_Code;
          console.log('DB DS Code : ' + TLREG_DS_Code);

        } else {
            console.log('No data found in the result set');
        }
  });

  When('User can able to Validation on Table from Scrutiny', async function () {

      const query = `select top 1 * from EIP40FIN.ACP.FAS_T_Ledger_Register where TLREG_LR_number = '${LR_Number}' order by TLREG_Inserted_On desc `;
        console.log(query)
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

  Given('User can able to Eip40 Login Function for Sub Contractor', async function () {
          
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Scrutiny_FSI_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;

    let text: unknown;
    try {
      text = await runAI('EIP 4.0 is present');
      console.log('AI returned:', text);
    } catch (err) {
      // Log full error and fail with a clear message instead of leaving an unhandled rejection
      try {
        console.error('ai() call failed - full error:', util.inspect(err, { depth: null, showHidden: true }));
      } catch (e) {
        console.error('ai() call failed - error (inspect failed):', String(err));
      }

      if (err && typeof err === 'object') {
        // Attempt to surface common error shapes
        // @ts-ignore
        if (err.response) console.error('ai() response:', util.inspect(err.response, { depth: 2 }));
        // @ts-ignore
        if (err.code) console.error('ai() error code:', err.code);
      }

      // Diagnostic: log presence (not values) of likely-required env vars
      try {
        const envCheck = {
          ZEROSTEP_API_KEY: !!process.env.ZEROSTEP_API_KEY,
          OPENAI_API_KEY: !!process.env.OPENAI_API_KEY,
          OPENAI_API_BASE: !!process.env.OPENAI_API_BASE,
          ZEROSTEP_API_BASE: !!process.env.ZEROSTEP_API_BASE,
          NODE_TLS_REJECT_UNAUTHORIZED: process.env.NODE_TLS_REJECT_UNAUTHORIZED,
        };
        console.error('AI env presence:', util.inspect(envCheck, { depth: null }));
      } catch (e) {
        console.error('Failed to inspect env vars:', String(e));
      }

      // Diagnostic: quick DNS resolution for common AI hosts to surface network/DNS issues
      try {
        dnsLookup('api.openai.com', (dnsErr, address) => {
          if (dnsErr) {
            console.error('DNS lookup api.openai.com failed:', dnsErr && dnsErr.message ? dnsErr.message : dnsErr);
          } else {
            console.error('DNS lookup api.openai.com address:', address);
          }
        });
        dnsLookup('example.com', (dnsErr2, address2) => {
          if (dnsErr2) {
            console.error('DNS lookup example.com failed:', dnsErr2 && dnsErr2.message ? dnsErr2.message : dnsErr2);
          } else {
            console.error('DNS lookup example.com address:', address2);
          }
        });
      } catch (e) {
        console.error('DNS diagnostic failed:', String(e));
      }

      const msg = err && (err instanceof Error ? err.message : String(err));
      console.error('ai() error message:', msg);
      throw new Error('ai() failed: ' + msg);
    }

    // e.g., AI may return "Yes, EIP 4.0 is present" — check contains
    const containsEIP = /EIP\s*4\.0/i.test(String(text));
    console.log('contains EIP 4.0?', containsEIP);
    expect(containsEIP).toBeTruthy();

    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to declared on LR Number Sub Contractor in Advance search', async function () {
    
        let LREG_LR_Number
        await fixture.page.waitForTimeout(3000)
        await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
        const query_document = databasequrey.Query.Scrutiny_FSI_Creation ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
          console.log('DB LR Number : ' + LREG_LR_Number);
        
        } else {
            console.log('No data found in the result set');
        }
        await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to selected on Invoice Registration Type to Sub Contractor', async function () {
    
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.IvoiceRT)
    await fixture.page.fill(Scrutiny_Objects.Function.IvoiceRT, 'Sub Contractor')
    await fixture.page.waitForTimeout(2000)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)

  });

  When('User can able to declared on Accounting Center Sub Contractor in Advance search', async function () {

        let  TLREG_AC_Code
        await fixture.page.waitForTimeout(3000)  
        await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
        const query_document = databasequrey.Query.Scrutiny_FSI_Creation ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
          console.log('DB Accounting Center Code : ' + TLREG_AC_Code);

        } else {
            console.log('No data found in the result set');
        }
        await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)

        const condition = fixture.page.locator(Scrutiny_Objects.Function.Dropdown_selected)
        if (await condition.isVisible()) {
          console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
          await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)
        } else {
          console.log('No Dropdown List Present')
        }      

  });

  When('User can able to declared on Filter LR Number Sub Contractor', async function () {

        await fixture.page.waitForTimeout(3000)
        await fixture.page.click(Scrutiny_Objects.Function.Invoice_Regs_No)
        const query_document = databasequrey.Query.Scrutiny_FSI_Creation ;
        const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
          console.log('DB LR Number : ' + TLREG_LR_Number);

          await fixture.page.fill(Scrutiny_Objects.Function.Invoice_Regs_No, TLREG_LR_Number)

        } else {
            console.log('No data found in the result set');
        }
  });

  When('User can able to click on Process Trace', async function () {
    await fixture.page.waitForTimeout(8000)
    await fixture.page.click(Scrutiny_Objects.Function.Trace)
  });

  When('User can able to get Document Process', async function () {

    await fixture.page.waitForTimeout(3000)
    await fixture.page.textContent(Scrutiny_Objects.Function.Process_Flow_no)

    const documentFlowElements = await fixture.page.locator(Scrutiny_Objects.Function.Document_Flow).elementHandles();
    for (const element of documentFlowElements) {
        const elementText = await element.textContent();
        console.error(`Document Flow : ${elementText}`);
    }

    const isClosePageVisible = await fixture.page.locator(Scrutiny_Objects.Function.Close_page).isVisible();
    if (isClosePageVisible) {

        try {
            await fixture.page.locator(Scrutiny_Objects.Function.Close_page).scrollIntoViewIfNeeded();
            await fixture.page.locator(Scrutiny_Objects.Function.Close_page).click();
        } catch (error) {
            console.log("Page Already closed so not present");
        }
      }
  });

  When('User can able to Document Attachment', async function () {

    await fixture.page.click(Scrutiny_Objects.Function.Document_Atteched)
    await fixture.page.waitForTimeout(3000)
    await fixture.page.locator(Scrutiny_Objects.Function.Send_Document_Atteched_Type).setInputFiles('src/main/attachement/EIP_Logo.png');
    await fixture.page.waitForTimeout(3000);
    await fixture.page.locator(Scrutiny_Objects.Function.Atteched).click();
    await fixture.page.waitForTimeout(3000);
    const dropdownElements = await fixture.page.locator(Scrutiny_Objects.Function.Atteched_Type).elementHandles();
    const randomIndex = Math.floor(Math.random() * dropdownElements.length);
    console.error(`Attachment Type Listed: ${randomIndex}`);

    const randomOptionText = await dropdownElements[randomIndex].textContent();
    console.error(`Attachment Type Description: ${randomOptionText}`);

    for (const element of dropdownElements) {
        const elementText = await element.textContent();
        if (elementText?.trim() === randomOptionText?.trim()) {
            await element.click();
            console.log(`Selected Attachment Type: ${randomOptionText}`);
            break;
        }
    }
    await fixture.page.waitForTimeout(2000);
    await fixture.page.locator(Scrutiny_Objects.Function.Upload).click();
    await fixture.page.waitForTimeout(1000);
    await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).click();

  });

  When('User can able to close the page', async function () {

    const isClosePageVisible = await fixture.page.locator(Scrutiny_Objects.Function.Close_page).isVisible();

    if (isClosePageVisible) {

        try {
            await fixture.page.locator(Scrutiny_Objects.Function.Close_page).scrollIntoViewIfNeeded();
            await fixture.page.locator(Scrutiny_Objects.Function.Close_page).click();
        } catch (error) {
            console.log("Page Already closed so not present");
        }
        try {
          await fixture.page.locator(Scrutiny_Objects.Function.Yes_Button).click();
      } catch (error) {
          console.log("Not Present in Confirmation Alert Box");
      }

    } else {
        console.log("No Pop Present");
    }
  });

  When('User can able to Invoice Number Edit from Scrutiny', async function () {
    
    const toright = fixture.page.locator(Scrutiny_Objects.Function.Invoice_edit)
    await toright.scrollIntoViewIfNeeded()

    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.Invoice_edit)

  });

  When('User can able to Edit on Invoice Number from Scrutiny', async function () {
    
    let DatePartString
    await fixture.page.click(Scrutiny_Objects.Function.Invoice_Number)
    const query_document = databasequrey.Query.Invoice_Number_Datebase ;
    const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          DatePartString = data_connection.recordset[0].DatePartString;
          console.log('DB LR Number : ' + DatePartString);

          await fixture.page.fill(Scrutiny_Objects.Function.Invoice_Regs_No, DatePartString)

        } else {
            console.log('No data found in the result set');
        }
        await fixture.page.fill(Scrutiny_Objects.Function.Invoice_Number, DatePartString)
  });

  When('User can able to Declared in Invoice Date from Edit', async function () {

    await fixture.page.click(Scrutiny_Objects.Function.Toggle_calcender)
    await fixture.page.click(Scrutiny_Objects.Function.Clandare_Today)
    // await fixture.page.click(Scrutiny_Objects.Function.GSTNO)

        try {

        const calendarDateElement = fixture.page.locator(Scrutiny_Objects.Function.Calendar_Date);      
        const dateValue = await calendarDateElement.getAttribute("ng-reflect-value");
        console.log('Invoice Selected Date : ' + dateValue);

        } catch (error) {
          console.log('')
        }
  });

  When('User can able to Save on After Edited Invoice Number', async function () {

    const toright = fixture.page.locator(Scrutiny_Objects.Function.Invoice_edit_save)
    await toright.scrollIntoViewIfNeeded()

    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.Invoice_edit_save)

  });

When('User can able to Verfiy on DataBase Validation from Invoice Number Sub Contractor', async function () {

  // Invoice Number to checking 
    let DLRVB_Invoice_Number,HGIN_Supplier_Invoice_Number
    const query_document = `Select top 1 DLRVB_Invoice_Number from EIP40FIN.acp.FAS_D_Ledger_Register_Vendor_Bills order by DLRVB_Updated_On desc` ;
    const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          DLRVB_Invoice_Number = data_connection.recordset[0].DLRVB_Invoice_Number;
          console.log('FAS Table Invoice Number : ' + DLRVB_Invoice_Number);

        } else {
            console.log('No data found in the result set');
        }

     const query_document1 = "select top 1 HBILL_Subcontractor_Invoice_No From EIP40SCM.WOM.SER_H_Bills Where HBILL_wo_number ="
						+ "'" + Order_Number + "'" + "" ;
     const data_connection1 = await sql.executeQuery('SCM', query_document1);
        
        if (data_connection1.recordset.length > 0) {
            
          HGIN_Supplier_Invoice_Number = data_connection1.recordset[0].HBILL_Subcontractor_Invoice_No;
          console.log('SCM Table Invoice Number : ' + HGIN_Supplier_Invoice_Number);

        } else {
            console.log('No data found in the result set');
        }

        if (DLRVB_Invoice_Number === HGIN_Supplier_Invoice_Number) {
          console.log(" Invice Number SCM and Finance Both are Equal it's True ")
        } else {
          console.log(" Invice Number SCM and Finance Both are Not  Equal it's False ")
        }
  // Invoice Date to Checking 

  let DLRVB_Invoice_date,HGIN_Vendor_Invoice_Date
  const query_document2 = `Select top 1 DLRVB_Invoice_date from EIP40FIN.acp.FAS_D_Ledger_Register_Vendor_Bills order by DLRVB_Updated_On desc` ;
  const data_connection2 = await sql.executeQuery('FAS', query_document2);
      
      if (data_connection2.recordset.length > 0) {
          
        DLRVB_Invoice_date = data_connection2.recordset[0].DLRVB_Invoice_date;
        console.log('FAS Table Invoice Date : ' + DLRVB_Invoice_date);

      } else {
          console.log('No data found in the result set');
      }

   const query_document3 = "select top 1 HBILL_Subcontractor_Invoice_Date From EIP40SCM.WOM.SER_H_Bills Where HBILL_wo_number ="
						+ "'" + Order_Number + "'" + "" ;
   const data_connection3 = await sql.executeQuery('SCM', query_document3);
      
      if (data_connection3.recordset.length > 0) {
          
        HGIN_Vendor_Invoice_Date = data_connection3.recordset[0].HBILL_Subcontractor_Invoice_Date;
        console.log('SCM Table Invoice Date : ' + HGIN_Vendor_Invoice_Date);

      } else {
          console.log('No data found in the result set');
      }

      if (DLRVB_Invoice_date === HGIN_Vendor_Invoice_Date) {

        console.log(" Invice Number SCM and Finance Both are Equal it's True ")
      } else {
        console.log(" Invice Number SCM and Finance Both are Not  Equal it's False ")
      }

  });

  Given('User can able to Eip40 Login Function supplier', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Scrutiny_FPI_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);

   /* if (await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).isEnabled()) {
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
      await fixture.page.click(Scrutiny_Objects.Function.OK_Button)
    } else {
      console.log('Not present in Information Details')
    } */

    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to declared on LR Number Supplier in Advance search', async function () {
      
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Scrutiny_FPI_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to declared on LR Number Supplier in Advance search for Advance EBR', async function () {
      
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Advance_FPI ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to selected on Invoice Registration Type to Supplier', async function () {
        
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.IvoiceRT)
    await fixture.page.fill(Scrutiny_Objects.Function.IvoiceRT, 'Supplier')
    await fixture.page.waitForTimeout(2000)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)

  });

  When('User can able to declared on Accounting Center Supplier in Advance search', async function () {
    
    let  TLREG_AC_Code
    await fixture.page.waitForTimeout(3000)  
    await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
    const query_document = databasequrey.Query.Scrutiny_FPI_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
      console.log('DB Accounting Center Code : ' + TLREG_AC_Code);

    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)

  });

  When('User can able to declared on Accounting Center Supplier in Advance search for Execution EBR', async function () {
    
    let  TLREG_AC_Code
    await fixture.page.waitForTimeout(3000)  
    await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
    const query_document = databasequrey.Query.Execution_FPI ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
      console.log('DB Accounting Center Code : ' + TLREG_AC_Code);

    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)

  });

  When('User can able to declared on Accounting Center Supplier in Advance search for Installation EBR', async function () {
    
    let  TLREG_AC_Code
    await fixture.page.waitForTimeout(3000)  
    await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
    const query_document = databasequrey.Query.Install_FPI ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
      console.log('DB Accounting Center Code : ' + TLREG_AC_Code);

    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)

  });

  When('User can able to declared on Accounting Center Supplier in Advance search for Advance EBR', async function () {
    
    let  TLREG_AC_Code
    await fixture.page.waitForTimeout(3000)  
    await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
    const query_document = databasequrey.Query.Advance_FPI ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
      console.log('DB Accounting Center Code : ' + TLREG_AC_Code);

    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)

  });

  When('User can able to declared on Filter LR Number from Purchase', async function () {
    
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.Invoice_Regs_No)
    const query_document = databasequrey.Query.Scrutiny_FPI_Creation ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB LR Number : ' + TLREG_LR_Number);

      await fixture.page.fill(Scrutiny_Objects.Function.Invoice_Regs_No, TLREG_LR_Number)

    } else {
        console.log('No data found in the result set');
    }

  });

  When('User can able to declared on Filter LR Number from Purchase for Advance EBR', async function () {
    
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.Invoice_Regs_No)
    const query_document = databasequrey.Query.Advance_FPI ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB LR Number : ' + TLREG_LR_Number);

      await fixture.page.fill(Scrutiny_Objects.Function.Invoice_Regs_No, TLREG_LR_Number)

    } else {
        console.log('No data found in the result set');
    }

  });

  When('User can able to declared on Filter LR Number from Purchase for Execution EBR', async function () {
    
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.Invoice_Regs_No)
    const query_document = databasequrey.Query.Execution_FPI ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB LR Number : ' + TLREG_LR_Number);

      await fixture.page.fill(Scrutiny_Objects.Function.Invoice_Regs_No, TLREG_LR_Number)

    } else {
        console.log('No data found in the result set');
    }

  });

  When('User can able to declared on Filter LR Number from Purchase for Installation EBR', async function () {
    
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.Invoice_Regs_No)
    const query_document = databasequrey.Query.Install_FPI ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB LR Number : ' + TLREG_LR_Number);

      await fixture.page.fill(Scrutiny_Objects.Function.Invoice_Regs_No, TLREG_LR_Number)

    } else {
        console.log('No data found in the result set');
    }

  });

  
  When('User can able to declared on LR Number Supplier in Advance search for Execution EBR', async function () {
       
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Execution_FPI ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to declared on LR Number Supplier in Advance search for Installation EBR', async function () {
       
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Install_FPI ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to declared on Filter Order type decoument from Purchase', async function () {
    console.log('21')
  });

  When('User can able to click on Landing Process Trace', async function () {
    
    await fixture.page.hover(Scrutiny_Objects.Function.MouseOver)
    await fixture.page.click(Scrutiny_Objects.Function.Landing_Trace)

  });

  When('User can able to Landing Document Attachment', async function () {
    
    try {
      await fixture.page.hover(Scrutiny_Objects.Function.MouseOver)
    } catch (error) {
      console.log('')
    }

    await fixture.page.click(Scrutiny_Objects.Function.Landing_Document_Atteched)
    await fixture.page.waitForTimeout(3000)
    await fixture.page.locator(Scrutiny_Objects.Function.Send_Document_Atteched_Type).setInputFiles('src/main/attachement/Hello.txt');
    await fixture.page.waitForTimeout(3000);
    await fixture.page.locator(Scrutiny_Objects.Function.Atteched).click();
    await fixture.page.waitForTimeout(3000);
    const dropdownElements = await fixture.page.locator(Scrutiny_Objects.Function.Atteched_Type).elementHandles();
    const randomIndex = Math.floor(Math.random() * dropdownElements.length);
    console.error(`Attachment Type Listed: ${randomIndex}`);

    const randomOptionText = await dropdownElements[randomIndex].textContent();
    console.error(`Attachment Type Description: ${randomOptionText}`);

    for (const element of dropdownElements) {
        const elementText = await element.textContent();
        if (elementText?.trim() === randomOptionText?.trim()) {
            await element.click();
            console.log(`Selected Attachment Type: ${randomOptionText}`);
            break;
        }
    }
    await fixture.page.waitForTimeout(2000);
    await fixture.page.locator(Scrutiny_Objects.Function.Upload).click();
    await fixture.page.waitForTimeout(1000);
    await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).click();

  });

  When('User can able to Verfiy on DataBase Validation from Invoice Number Purchase Order', async function () {
    
  // Invoice Number to checking 
  let DLRVB_Invoice_Number,HGIN_Supplier_Invoice_Number
  const query_document = `Select top 1 DLRVB_Invoice_Number from EIP40FIN.acp.FAS_D_Ledger_Register_Vendor_Bills order by DLRVB_Updated_On desc` ;
  const data_connection = await sql.executeQuery('FAS', query_document);
      
      if (data_connection.recordset.length > 0) {
          
        DLRVB_Invoice_Number = data_connection.recordset[0].DLRVB_Invoice_Number;
        console.log('FAS Table Invoice Number : ' + DLRVB_Invoice_Number);

      } else {
          console.log('No data found in the result set');
      }

   const query_document1 = "SELECT top 1 HGIN_Supplier_Invoice_Number FROM EIP40SCM.WHS.WRH_H_GIN WHERE HGIN_PO_Number=" + "'"
						+ Order_Number + "'" + "" ;
   const data_connection1 = await sql.executeQuery('SCM', query_document1);
      
      if (data_connection1.recordset.length > 0) {
          
        HGIN_Supplier_Invoice_Number = data_connection1.recordset[0].HGIN_Supplier_Invoice_Number;
        console.log('SCM Table Invoice Number : ' + HGIN_Supplier_Invoice_Number);

      } else {
          console.log('No data found in the result set');
      }

      if (DLRVB_Invoice_Number === HGIN_Supplier_Invoice_Number) {
        console.log(" Invice Number SCM and Finance Both are Equal it's True ")
      } else {
        console.log(" Invice Number SCM and Finance Both are Not  Equal it's False ")
      }
// Invoice Date to Checking 

  let DLRVB_Invoice_date,HGIN_Vendor_Invoice_Date
  const query_document2 = `Select top 1 DLRVB_Invoice_date from EIP40FIN.acp.FAS_D_Ledger_Register_Vendor_Bills order by DLRVB_Updated_On desc` ;
  const data_connection2 = await sql.executeQuery('FAS', query_document2);
      
      if (data_connection2.recordset.length > 0) {
          
        DLRVB_Invoice_date = data_connection2.recordset[0].DLRVB_Invoice_date;
        console.log('FAS Table Invoice Date : ' + DLRVB_Invoice_date);

      } else {
          console.log('No data found in the result set');
      }

  const query_document3 = "SELECT top 1 HGIN_Vendor_Invoice_Date FROM EIP40SCM.WHS.WRH_H_GIN WHERE HGIN_PO_Number = " + "'"
              + Order_Number + "'" + "" ;
  const data_connection3 = await sql.executeQuery('SCM', query_document3);
      
      if (data_connection3.recordset.length > 0) {
          
        HGIN_Vendor_Invoice_Date = data_connection3.recordset[0].HGIN_Vendor_Invoice_Date;
        console.log('SCM Table Invoice Date : ' + HGIN_Vendor_Invoice_Date);

      } else {
          console.log('No data found in the result set');
      }

      if (DLRVB_Invoice_date === HGIN_Vendor_Invoice_Date) {

        console.log(" Invice Number SCM and Finance Both are Equal it's True ")
      } else {
        console.log(" Invice Number SCM and Finance Both are Not  Equal it's False ")
      }

  });

  When('User can able to Rejection Scrutinizer', async function () {

    await fixture.page.waitForTimeout(1000)
    console.log ('Action On : ' + await fixture.page.getAttribute(Scrutiny_Objects.Function.Rejection_Icon,"title"))
    await fixture.page.click(Scrutiny_Objects.Function.Rejection_Icon)

   /* console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))

    await fixture.page.click(Scrutiny_Objects.Function.Rejection_Remark_List)
    await fixture.page.waitForTimeout(2000);

    const DropdownResultCustomer = await fixture.page.locator(Scrutiny_Objects.Function.Selected_DropDown);
    const optionCount = await DropdownResultCustomer.count();

    const randomIndex = Math.floor(Math.random() * optionCount);
    const selectedOptionText = await DropdownResultCustomer.nth(randomIndex).innerText();
    console.error("Count of Rejection Reason : " + randomIndex);
    console.error("Rejection Reason Description: " + selectedOptionText);

    await DropdownResultCustomer.nth(randomIndex).click();
    console.log("Selected Rejection Reason : " + selectedOptionText);
    await fixture.page.click(Scrutiny_Objects.Function.PrintApprovername);
    await fixture.page.click (Scrutiny_Objects.Function.Remarks)
    await fixture.page.fill(Scrutiny_Objects.Function.Remarks, testdata.Remarks)
    await fixture.page.waitForTimeout(2000);
    await fixture.page.click(Scrutiny_Objects.Function.Yes_Button) */
    
  });

  Given('User can able to EIP40 Invoice Registration Page Login Function', async function () {

    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.FPI_Rejection
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to select on Advance search in Document Type for Invoice Regn', async function () {
        
    await fixture.page.click(Scrutiny_Objects.Advance_Search.Document_clear)
    await fixture.page.click(Scrutiny_Objects.Advance_Search.Document)
    await fixture.page.fill(Scrutiny_Objects.Advance_Search.Document,testdata.Document)
    await fixture.page.click(Scrutiny_Objects.Advance_Search.Drop_down_select)

  });

  When('User can able to declared on Advance search in Document number for Advance Invoice Regn for Rejection', async function () {
     
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.FPI_Rejection ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB LR Number : ' + TLREG_LR_Number);

      await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, TLREG_LR_Number)

    } else {
        console.log('No data found in the result set');
    }

  });

  When('User can able to Checking to Invoice or MRN to Scrutiny Rejection', async function () {
    
    const toright = fixture.page.locator(Scrutiny_Objects.Function.MovettoINvoiceReg_Column)
    await toright.scrollIntoViewIfNeeded()

    await fixture.page.click(Scrutiny_Objects.Function.EdittoMouseoverMRN)

  });

  When('User can able to selected to Invoice Number to Proceed to Edit', async function () {

    await fixture.page.click(Scrutiny_Objects.Function.select_invoice_number)
    await fixture.page.hover(Scrutiny_Objects.Function.MouseOver)
    await fixture.page.click(Scrutiny_Objects.Function.Invoice_Reg_Edit)

  });

  When('User can able to Handel on Alert Popup for Invoice Registration', async function () {
   
    await fixture.page.waitForTimeout(2000) 
    try {
     const yes = await fixture.page.locator(Scrutiny_Objects.Function.Yes_Button).isVisible()
     if (yes) {
       console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
       console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
       await fixture.page.click(Scrutiny_Objects.Function.Yes_Button)
     } else {
       console.log('Not Present in any Validation Message')
     }
    } catch (error) {
     console.log("Not Present in any Validation Message")
    }
 
     console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Invoice_Registration_Alert_Box))
     console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Invoice_Registration_Alert_Box_Details))
     await fixture.page.waitForTimeout(6000)
     try {
      await fixture.page.click(Scrutiny_Objects.Function.OK_Button)
     } catch (error) {
      await fixture.page.click(Scrutiny_Objects.Function.OK)
     }

  });

  When('User can able to Measurement Rejection Scrutiny', async function () {

    await fixture.page.waitForTimeout(2000);
    console.error("Action on: " + await fixture.page.textContent(Scrutiny_Objects.Function.Rejection_Measurement));

    await fixture.page.hover(Scrutiny_Objects.Function.Rejection_Measurement);
    await fixture.page.click(Scrutiny_Objects.Function.Rejection_Measurement)

    await fixture.page.waitForTimeout(2000);
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))

    await fixture.page.click(Scrutiny_Objects.Function.Rejection_Remark_List)
    await fixture.page.waitForTimeout(2000);

    const DropdownResultCustomer = await fixture.page.locator(Scrutiny_Objects.Function.Selected_DropDown);
    const optionCount = await DropdownResultCustomer.count();

    const randomIndex = Math.floor(Math.random() * optionCount);
    const selectedOptionText = await DropdownResultCustomer.nth(randomIndex).innerText();
    console.error("Count of Rejection Reason : " + randomIndex);
    console.error("Rejection Reason Description: " + selectedOptionText);

    await DropdownResultCustomer.nth(randomIndex).click();
    console.log("Selected Rejection Reason : " + selectedOptionText);
    await fixture.page.click(Scrutiny_Objects.Function.PrintApprovername);
    await fixture.page.click (Scrutiny_Objects.Function.Remarks)
    await fixture.page.fill(Scrutiny_Objects.Function.Remarks, testdata.Remarks)
    await fixture.page.waitForTimeout(2000);
    await fixture.page.click(Scrutiny_Objects.Function.Yes_Button)

  });

  When('User can able to Deduction Rejection Scrutiny', async function () {
    await fixture.page.waitForTimeout(2000);
    console.error("Action on: " + await fixture.page.textContent(Scrutiny_Objects.Function.Rejection_Bill));

    await fixture.page.hover(Scrutiny_Objects.Function.Rejection_Bill);
    await fixture.page.click(Scrutiny_Objects.Function.Rejection_Bill)

    await fixture.page.waitForTimeout(2000);
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))

    await fixture.page.click(Scrutiny_Objects.Function.Rejection_Remark_List)
    await fixture.page.waitForTimeout(2000);

    const DropdownResultCustomer = await fixture.page.locator(Scrutiny_Objects.Function.Selected_DropDown);
    const optionCount = await DropdownResultCustomer.count();

    const randomIndex = Math.floor(Math.random() * optionCount);
    const selectedOptionText = await DropdownResultCustomer.nth(randomIndex).innerText();
    console.error("Count of Rejection Reason : " + randomIndex);
    console.error("Rejection Reason Description: " + selectedOptionText);

    await DropdownResultCustomer.nth(randomIndex).click();
    console.log("Selected Rejection Reason : " + selectedOptionText);
    await fixture.page.click(Scrutiny_Objects.Function.PrintApprovername);
    await fixture.page.click (Scrutiny_Objects.Function.Remarks)
    await fixture.page.fill(Scrutiny_Objects.Function.Remarks, testdata.Remarks)
    await fixture.page.waitForTimeout(2000);
    await fixture.page.click(Scrutiny_Objects.Function.Yes_Button)

  });

  When('User can able to Reason Rejection Scrutiny', async function () {

    await fixture.page.waitForTimeout(2000);
   /* console.error("Action on: " + await fixture.page.textContent(Scrutiny_Objects.Function.Rejection_Bill));

    await fixture.page.hover(Scrutiny_Objects.Function.Rejection_Bill);
    await fixture.page.click(Scrutiny_Objects.Function.Rejection_Bill)

    await fixture.page.waitForTimeout(2000);
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername)) */

    await fixture.page.click(Scrutiny_Objects.Function.Rejection_Remark_List)
    await fixture.page.waitForTimeout(2000);

    const DropdownResultCustomer = await fixture.page.locator(Scrutiny_Objects.Function.Selected_DropDown);
    const optionCount = await DropdownResultCustomer.count();

    const randomIndex = Math.floor(Math.random() * optionCount);
    const selectedOptionText = await DropdownResultCustomer.nth(randomIndex).innerText();
    console.error("Count of Rejection Reason : " + randomIndex);
    console.error("Rejection Reason Description: " + selectedOptionText);

    await DropdownResultCustomer.nth(randomIndex).click();
    console.log("Selected Rejection Reason : " + selectedOptionText);
    await fixture.page.click(Scrutiny_Objects.Function.PrintApprovername);
    await fixture.page.click (Scrutiny_Objects.Function.Remarks)
    await fixture.page.fill(Scrutiny_Objects.Function.Remarks, testdata.Remarks)
    await fixture.page.waitForTimeout(2000);
    await fixture.page.click(Scrutiny_Objects.Function.Yes_Button)

  });

  // Bill Document 

  Given('Bill Deduction user can able to EIP40 Login', async function () {
    
      let Login_User_Name;
      await fixture.page.goto(testdata.Environment)
      const query_document = databasequrey.Query.Bill_Deduction_Rejection
      const data_connection = await sql.executeQuery('FAS', query_document);
      const VPH_Number = await data_connection.recordset[0].DTDT_Action_By;
      console.log('Scrutiny Deduction Rejection User ID : ' + VPH_Number)
      const query = `
      select MUSER_Login_Name from EIP40AWM.ACS.ACS_M_Users where MUSER_User_ID = '${VPH_Number}'and muser_company_code = 1 and Muser_isactive = 'Y' `;
      const data = await sql.executeQuery('AWM', query);
      Login_User_Name = await data.recordset[0].MUSER_Login_Name;
      console.log('Bill Deducation Creater User Name : ' + Login_User_Name)
      await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser)
      await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
      await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
      await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
      await fixture.page.waitForTimeout(5000);
      if (await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).isVisible()) {
        console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
        console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
        await fixture.page.click(Scrutiny_Objects.Function.OK_Button)
      } else {
        console.log('Not present in Information Details')
      }
      console.log('Logged-In User : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
      console.log('Session Start Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))
  
  });

  When('User can able to click on Inprogess tab', async function () {

    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(5000)    
    const inProgressText = (await fixture.page.textContent(Scrutiny_Objects.Bill_Locator.Inprogress))?.trim() || "No text found"
    console.log(inProgressText);
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Inprogress)

  });

  When('User can able to click on ForAction tab', async function () {

    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(5000)    
    const ForActionText = (await fixture.page.textContent(Scrutiny_Objects.Bill_Locator.ForAction))?.trim() || "No text found"
    console.log(ForActionText);
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.ForAction)

  });
  

  When('User can able to click on Advance Search Icon', async function () {
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Advance_Search.Advance_search_icon)
  });

  When('User can able to select on Document Type for Advance search on Bill Deduction', async function () {

    await fixture.page.click(Scrutiny_Objects.Advance_Search.Bill_Document_Type)
    await fixture.page.fill(Scrutiny_Objects.Advance_Search.Bill_Document_Type,'Bill')
    console.log(await fixture.page.textContent(Scrutiny_Objects.Advance_Search.Drop_down_select))
    await fixture.page.click(Scrutiny_Objects.Advance_Search.Drop_down_select)

  });

  When('User can able to declared on Document Number for Advance search on Bill Deduction', async function () {

    await fixture.page.click(Scrutiny_Objects.Advance_Search.Bill_Document_Number)
    const query_document = databasequrey.Query.Bill_Deduction_Rejection ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const Bill_Number = data_connection.recordset[0].DLRV_WO_Bill_Number;
      console.log('DB Bill Number : ' + Bill_Number);

      await fixture.page.fill(Scrutiny_Objects.Advance_Search.Bill_Document_Number, Bill_Number)

    } else {
        console.log('No data found in the result set');
    }
  });

  When('User can able to declared on Document Number for Advance search on Bill Deduction Creation', async function () {

    await fixture.page.click(Scrutiny_Objects.Advance_Search.Bill_Document_Number)
    const query_document = databasequrey.Query.Bill_Number ;
    const data_connection = await sql.executeQuery('SCM', query_document);
    
    if (data_connection.recordset.length > 0) {        
      const Bill_Number = data_connection.recordset[0].Hbill_bill_number;
      console.log('DB Bill Number : ' + Bill_Number);
      await fixture.page.fill(Scrutiny_Objects.Advance_Search.Bill_Document_Number, Bill_Number)

    } else {
        console.log('No data found in the result set');
    }
  });

  When('User can able to declared on Document Number for Advance search on Bill', async function () {

    await fixture.page.click(Scrutiny_Objects.Advance_Search.Bill_Document_Number)
    const query_document = databasequrey.Query.Bill_Measurement_Rejection ;
    const data_connection = await sql.executeQuery('FAS', query_document);   
    if (data_connection.recordset.length > 0) {       
      const Bill_Number = data_connection.recordset[0].Hbill_Bill_Number;
      console.log('DB Bill Number : ' + Bill_Number);
      await fixture.page.fill(Scrutiny_Objects.Advance_Search.Bill_Document_Number, Bill_Number)
    } else {
        console.log('No data found in the result set');
    }
  });

  When('User can able to click on Advance search on Bill Deduction Search Icon', async function () {
    await fixture.page.click(Scrutiny_Objects.Advance_Search.Bill_Search)
  });

  When('User can able to click on Filter Icon', async function () {
    console.log('')
  });

  When('User can able to declared on filter in deduction Rejection', async function () {
    console.log('')
  });

  When('User can able to click on Bill Deduction Icon', async function () {
    await fixture.page.hover(Scrutiny_Objects.Function.MouseOver)
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Bill_Deduction_Icon)
  });

  When('User can able to declared Sub contractor Invoice Value entry', async function () {

    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Sub_contractor_Invoice_No)
    const query_document = databasequrey.Query.Invoice_Number_Datebase ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const DatePartString = data_connection.recordset[0].DatePartString;
      console.log('DB Sub Contractor Invoice Number : ' + DatePartString);

      await fixture.page.fill(Scrutiny_Objects.Bill_Locator.Sub_contractor_Invoice_No, DatePartString)

    } else {
        console.log('No data found in the result set');
    }

  });

  When('User can able to declared Sub contractor Invoice Date', async function () {

    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Calendar)
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Today)

  });

  When('User can able to declared on Payment Type', async function () {
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Payment_Type)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Bill_Locator.Drop_down_select))
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Drop_down_select)
  });

  When('User can able to Submit to Bill Deduction', async function () {
    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Submit)
  });

  
  Given('User can able to Handel for Alert box', async function () {
    
    const ok = fixture.page.locator(Scrutiny_Objects.Function.OK_Button).isEnabled()
    if (await ok ) {
      console.log (await fixture.page.textContent(Scrutiny_Objects.Function.Header))
      console.log (await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
      await fixture.page.click(Scrutiny_Objects.Function.OK_Button)
    } else {
      console.log('Not in Present')
    }

  });

  Given('User can able to Approved Bill Deduction', async function () {
    
    let Login_User_Name;
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Bill_Number ;
    const data_connection = await sql.executeQuery('SCM', query_document);
    const VPH_Number = await data_connection.recordset[0].HBILL_Bill_Number;
    console.log('Bill Number pending to Approve : ' + VPH_Number)
    const query = `
    SELECT top 1 MUSER_Login_Name FROM EIP40AWM.WFM.WFM_T_Document_Flow
    INNER JOIN EIP40AWM.ACS.ACS_M_Users
    ON MUSER_USER_ID = TDF_RECEIVER_UID
    WHERE TDF_Document_Reference_No = '${VPH_Number}'
    AND TDF_ISActive = 'Y'  `;
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    if (await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).isVisible()) {
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
      await fixture.page.click(Scrutiny_Objects.Function.OK_Button)
    } else {
      console.log('Not present in Information Details')
    }
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Session Start Time: ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))
  
  });

  When('User can able to click to Filter Icon', async function () {
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Filter_WorkBench)
  });

  When('User can able to declared lasted Bill Number for Filter', async function () {

    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Filter_WorkBench_Number)
    const query_document = databasequrey.Query.Bill_Number ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      const Bill_Number = data_connection.recordset[0].HBILL_Bill_Number;
      console.log('DB Bill Number : ' + Bill_Number);

      await fixture.page.fill(Scrutiny_Objects.Bill_Locator.Filter_WorkBench_Number, Bill_Number)

    } else {
        console.log('No data found in the result set');
    }

  });

  When('User can able to click on Bill Number view', async function () {
    await fixture.page.hover(Scrutiny_Objects.Function.MouseOver)
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Bill_Approval)
  });

  When('User can able to Bill Approved', async function () {
    
    console.log (await fixture.page.textContent('((//*[@class="alertmessage success-alert"])[1]/*/*)[1]'))
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Work_Bench_Ok_Button)

  });

  Given('Bill Creator user can able to EIP40 Login', async function () {
    
    let Login_User_Name;
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Bill_Measurement_Rejection ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    const VPH_Number = await data_connection.recordset[0].Hbill_inserted_by;
    console.log('Bill Number pending to Approve : ' + VPH_Number)
    const query = `select MUSER_Login_Name from EIP40AWM.ACS.ACS_M_Users 
    where MUSER_User_ID = '${VPH_Number}'
    and muser_company_code = 1 and Muser_isactive = 'Y' `
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Session Start Time: ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))
  
  });

  Given('User can able to Eip40 Login Function for Sub Contractor Bill Deduction Creator', async function () {
     
    let Login_User_Name;
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Bill_Deduction_Rejection ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    const VPH_Number = await data_connection.recordset[0].TWOBD_inserted_by;
    console.log('Bill Number pending to Approve : ' + VPH_Number)
    const query = `select MUSER_Login_Name from EIP40AWM. ACS.ACS_M_Users  
    where MUSER_User_ID = '${VPH_Number}'
    and muser_company_code = 1 and Muser_isactive = 'Y' `;
    const data = await sql.executeQuery('AWM', query);
    Login_User_Name = await data.recordset[0].MUSER_Login_Name;
    console.log('Approval User Login Name from Data Base : ' + Login_User_Name)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    if (await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).isEnabled()) {
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
      await fixture.page.click(Scrutiny_Objects.Function.OK_Button)
    } else {
      console.log('Not present in Information Details')
    }
    await fixture.page.waitForTimeout(5000);
    console.log('Logged-In User : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Session Start Time: ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))
  
  });

  When('User can able to declared on status in filter', async function () {
    console.log('Rejected')
  });

  When('User can able to Rejection bill to edit', async function () {
    await fixture.page.hover(Scrutiny_Objects.Function.MouseOver)
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Edit)
  });

  When('User can able to click on Measurment Details', async function () {
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Measurement_Details_Icon)
  });


  When('User can able to declared Approve Qty for Bill', async function () {
    
    const toright = fixture.page.locator('//span[text()="Approved Qty."]')
    await toright.scrollIntoViewIfNeeded()

    await fixture.page.click(Scrutiny_Objects.Bill_Locator.This_qty)

  });

  When('User can able to select on Measurment Items', async function () {
    const Present = fixture.page.locator(Scrutiny_Objects.Bill_Locator.Measurment_Select).isEnabled()

    if (await Present) {
      console.log  ('Measurement is Already Selected')
    } else {
      await fixture.page.click(Scrutiny_Objects.Bill_Locator.Measurment_Select)
    }
  });

  When('User can able to declared in This Qty Change', async function () {  
        
    const toright = fixture.page.locator(Scrutiny_Objects.Bill_Locator.Bill_Qty_This)
    await toright.scrollIntoViewIfNeeded()

    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Bill_Qty_This)

  });

  When('User can able to save Measurement Approve Qty', async function () {
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Measurement_Save)
    console.log (await fixture.page.textContent(Scrutiny_Objects.Function.Header))
    console.log (await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Popup_Close)
  });

  When('User can able to close page for Measurment declared This Qty', async function () {
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Close_Page)
  });

  When('User can able to click submit Measurment and Pop Handle', async function () {
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Bill_Submit)
  });

  When('User can able to click on Debit Note Details', async function () {
    await fixture.page.waitForTimeout(2000)
    await fixture.page.click(Scrutiny_Objects.Function.Debit_Note)
  });

  When('User can able to declared on Reference Document Number for Non - Releasable Deduction', async function () {


    await fixture.page.click(Scrutiny_Objects.Function.Reference_Doc_no)
    let DatePartString
    const query_document = databasequrey.Query.Invoice_Number_Datebase ;
    const data_connection = await sql.executeQuery('FAS', query_document);
        
        if (data_connection.recordset.length > 0) {
            
          DatePartString = data_connection.recordset[0].DatePartString;
          console.log('Document Referance Number : ' + DatePartString);

          await fixture.page.fill(Scrutiny_Objects.Function.Reference_Doc_no, DatePartString)

        } else {
            console.log('No data found in the result set');
        }

  });

  When('User can able to selected on Deduction type for Non - Releasable Deduction', async function () {

    await fixture.page.click(Scrutiny_Objects.Function.Deduction_Type)
    await fixture.page.waitForTimeout(3000);
    const dropdownElements = await fixture.page.locator(Scrutiny_Objects.Function.Atteched_Type).elementHandles();
    const randomIndex = Math.floor(Math.random() * dropdownElements.length);
    console.error(`Deduction Type Listed Count: ${randomIndex}`);

    const randomOptionText = await dropdownElements[randomIndex].textContent();
    console.error(`Deduction Type Listed Description: ${randomOptionText}`);

    for (const element of dropdownElements) {
        const elementText = await element.textContent();
        if (elementText?.trim() === randomOptionText?.trim()) {
            await element.click();
            console.log(`Selected Attachment Type: ${randomOptionText}`);
            break;
        }
    }

  });

  When('User can able to declared on Reference Document Date for Non - Releasable Deduction', async function () {
    await fixture.page.click(Scrutiny_Objects.Function.Calendar)
    await fixture.page.click(Scrutiny_Objects.Function.Today)
  });

  When('User can able to declared on Deduction Amount for Non - Releasable Deduction', async function () {

    await fixture.page.click(Scrutiny_Objects.Function.Deduction_Amount)
    await fixture.page.fill(Scrutiny_Objects.Function.Deduction_Amount, testdata.Deduction_Amount)

  });

  When('User can able to click an Add to Non - Releasable Deduction', async function () {
    await fixture.page.click(Scrutiny_Objects.Function.Add)
  });

  When('User can able to Verify on Deductions Details', async function () {
    console.log('')
  });

  When('User can able to Validation on Data Base Break up Table and PRET or SRET Table', async function () {
    
    // const query = `select * from eip40fin.acp.FAS_T_Ledger_Register_Vendor_Bill_Break_Up with (Nolock)
    //     inner join EIP40FIN.ACP.FAS_T_Ledger_Register_Gross_Amount_Break_UP with (Nolock) on TLRAB_LR_Number = TLRVB_LR_Number
    //     inner join EIP40FIN.ACP.FAS_L_Debit_Credit_Note_Breakup with (Nolock) on LDCNB_Source_Document_Number = TLRVB_LR_Number
    //     where TLRVB_LR_Number = '${LR_Number}' order by TLRVB_Updated_On desc`

    const query = `
    DECLARE @EBR VARCHAR(30) = '${LR_Number}';
    SELECT * FROM eip40fin.acp.FAS_T_Ledger_Register_Vendor_Bill_Break_Up WITH (NOLOCK) WHERE TLRVB_LR_Number = @EBR;
    SELECT * FROM EIP40FIN.ACP.FAS_T_Ledger_Register_Gross_Amount_Break_UP WITH (NOLOCK) WHERE TLRAB_LR_Number = @EBR;
    SELECT * FROM EIP40FIN.ACP.FAS_T_Ledger_Register_Breakup WITH (NOLOCK) WHERE TLRBR_LR_Number = @EBR;
    SELECT * FROM EIP40FIN.ACP.FAS_L_Debit_Credit_Note_Breakup WITH (NOLOCK) WHERE LDCNB_Source_Document_Number = @EBR;
`;

try {
    const data_connection = await sql.executeQuery('FAS', query);
    const recordsets = data_connection.recordsets;  
    
    // Loop through each result set
    recordsets.forEach((recordset: any, index: number) => {
        if (recordset.length > 0) {
            const columns = Object.keys(recordset[0]);

            // Log the result set title based on the query
            switch(index) {
                case 0:
                    console.log('--- Vendor Bill Break Up Table Details ---');
                    break;
                case 1:
                    console.log('--- Gross Amount Break Up Table Details ---');
                    break;
                case 2:
                    console.log('--- Ledger Register Break Up Table Details ---');
                    break;
                case 3:
                    console.log('--- Debit Credit Note Break Up Table Details ---');
                    break;
            }

            // Loop through each row and print column data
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

  When('User can able to declared on Deduction Amount Item level for Non - Releasable Deduction', async function () {
    
    const toright = fixture.page.locator(Scrutiny_Objects.Function.Item_Amount)
    await toright.scrollIntoViewIfNeeded()
    await fixture.page.click(Scrutiny_Objects.Function.Item_Amount)
    await fixture.page.waitForTimeout(1000)
    await fixture.page.fill(Scrutiny_Objects.Function.Item_Amount, testdata.Deduction_Amount)
  });

  Given('User can able to Eip40 Login Function supplier Debit Note Details for Advance EBR', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Advance_FPI ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  Given('User can able to Eip40 Login Function supplier Debit Note Details for Execution EBR', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Execution_FPI ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);

   /* if (await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).isEnabled()) {
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
      await fixture.page.click(Scrutiny_Objects.Function.OK_Button)
    } else {
      console.log('Not present in Information Details')
    } */

    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  Given('User can able to Eip40 Login Function supplier Debit Note Details for Installation EBR', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Install_FPI ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);

   /* if (await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).isEnabled()) {
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
      await fixture.page.click(Scrutiny_Objects.Function.OK_Button)
    } else {
      console.log('Not present in Information Details')
    } */

    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to click on Hold for Releasable Deduction', async function () {
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Hold_Releasable));    
    await fixture.page.click(Scrutiny_Objects.Function.Hold_Releasable)
  });

  When('User can able to declared on Hold for Releasable Deduction', async function () {

    const DropdownResultCustomer = fixture.page.locator(Scrutiny_Objects.Function.Hold_Amount);
    const optionCount = await DropdownResultCustomer.count();
    const randomIndex = Math.floor(Math.random() * optionCount);

    // Click on the randomly chosen option
    const random = DropdownResultCustomer.nth(randomIndex)
    await random.click() 
    await random.fill(testdata.Deduction_Amount)  
    
  });

  Given('User can able to Login Function for Site Account Bill Deduction', async function () {
    
    let Login_User_Name, VPH_Number;
      await fixture.page.goto(testdata.Environment)
      const query_document = databasequrey.Query.Bill_Deduction_Creation
      const data_connection = await sql.executeQuery('SCM', query_document);
      if (data_connection.recordset.length > 0) {       
        VPH_Number = data_connection.recordset[0].HBILL_Job_Code;
        const Bill_Number = data_connection.recordset[0].HBILL_Bill_Number;
        console.log('Deduction User Job Code : ' + VPH_Number)
        console.log('Deduction Pending Bill Number : ' + Bill_Number)
      }
      const query = `SELECT top 1
                      MUSER_Login_Name
                      FROM
                      eip40awm.ACS.ACS_L_User_Job_Functional_Roles
                      inner join eip40awm.ACS.ACS_M_Functional_Roles on MFR_FR_Code = LUJFR_FR_Code
                      inner join eip40awm.ACS.ACS_L_FR_Document_Operations on LFRDO_FR_Code = LUJFR_FR_Code
                      inner join eip40awm.ACS.ACS_M_Document_Transactions on MDOCT_DT_Code = LFRDO_DT_Code
                      inner join eip40awm.ACS.ACS_M_Users on LUJFR_User_ID = MUSER_User_ID
                      WHERE
                      (LUJFR_ISActive = 'Y')
                      AND  LFRDO_DT_Code in (30167)
                      and LFRDO_DOPT_Code = 'C'
                      and LFRDO_ISActive = 'Y'
                      and MUSER_ISActive = 'Y'
                      and MUSER_Company_Code = 1
                      And LUJFR_Job_Code = '${VPH_Number}'
                      GROUP BY MUSER_Login_Name `;
      const data = await sql.executeQuery('AWM', query);
      Login_User_Name = await data.recordset[0].MUSER_Login_Name;
      console.log('Bill Deducation Creater User Name : ' + Login_User_Name)
      await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser)
      await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
      await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
      await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
      await fixture.page.waitForTimeout(5000);
      if (await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).isVisible()) {
        console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header))
        console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername))
        await fixture.page.click(Scrutiny_Objects.Function.OK_Button)
      } else {
        console.log('Not present in Information Details')
      }
      console.log('Logged-In User : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
      console.log('Session Start Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to Verify on TDS Update is avaliable', async function () {
    
    await fixture.page.waitForTimeout(5000);
    await fixture.page.waitForLoadState();

    const TDS_Update = fixture.page.locator(Scrutiny_Objects.Bill_Locator.TDS_Update);

if (await TDS_Update.isVisible()) {
    console.log("TDS Update button is visible, clicking it.");
    await TDS_Update.click();
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Save);
    
    const detailsText = await fixture.page.textContent(Scrutiny_Objects.Bill_Locator.Deduction_Details) || "";
    console.log("Deduction Details:", detailsText.trim());

    if (detailsText.trim() === "No records available.") {
        console.log("No standard deductions available.");
    } else {
        console.log("TDS Update Button Not Visiable");
    }

} else {
    console.log("TDS Update button is NOT visible, checking deduction details...");
    await fixture.page.waitForTimeout(2000)
    const detailsText = await fixture.page.textContent(Scrutiny_Objects.Bill_Locator.Deduction_Details) || "";
    console.log("Deduction Details:", detailsText.trim());

      if (detailsText.trim() === "No records available.") {
        await fixture.page.click(Scrutiny_Objects.Bill_Locator.Other_deduction);
        await fixture.page.click(Scrutiny_Objects.Bill_Locator.Deduction_Declare);
        await fixture.page.fill(Scrutiny_Objects.Bill_Locator.Deduction_Declare, '00076643');
  
      const DropdownResultCustomer = fixture.page.locator(Scrutiny_Objects.Bill_Locator.Select_Deduction_details);
      const optionCount = await DropdownResultCustomer.count();
  
      if (optionCount > 0) {
          const randomIndex = Math.floor(Math.random() * optionCount);
          console.log(`Selected Index Position: ${randomIndex}`);
  
          const random = DropdownResultCustomer.nth(randomIndex);
          const randomText = (await random.textContent())?.trim() || "No text";
          console.log(`Selected Deduction Detail: ${randomText}`);  
          await random.click();

          await fixture.page.fill(Scrutiny_Objects.Bill_Locator.Deduction_Bill_Amount, testdata.Deduction_Amount);
          console.log('Other Deduction Amount:', testdata.Deduction_Amount);
  
          await fixture.page.waitForTimeout(5000);
          
          const CostPackage = fixture.page.locator(Scrutiny_Objects.Bill_Locator.Deduction_Declare);
          await CostPackage.scrollIntoViewIfNeeded()
          await CostPackage.click()
          await fixture.page.fill(Scrutiny_Objects.Bill_Locator.Deduction_Declare, 'Roads');  
          const DropdownResultCustomer1 = fixture.page.locator(Scrutiny_Objects.Bill_Locator.Select_Deduction_details);
          const optionCount1 = await DropdownResultCustomer1.count();  
          if (optionCount1 > 0) {
              const randomIndex1 = Math.floor(Math.random() * optionCount1); 
              console.log(`Selected CostPackage Position: ${randomIndex1}`);
  
              const random1 = DropdownResultCustomer1.nth(randomIndex1); 
              const randomText1 = (await random1.textContent())?.trim() || "No text";
              console.log(`Selected CostPackage Detail: ${randomText1}`);
  
              await random1.click();
              
          } else {
              console.log("No CostPackage options available in the second dropdown.");
          }
      } else {
          console.log("No Deduction options available in the first dropdown.");
      }
  } else {
      console.log("Standard Deductions Details is available.");
  }
  
}


  });

  When('User can able to click on Hold Details Tab', async function () {
    await fixture.page.waitForLoadState()
    await fixture.page.click(Scrutiny_Objects.Bill_Locator.Hold_Details)
  });

  When('User can able to declare on Hold Amount Random Type', async function () {
    
    const DropdownResultCustomer = fixture.page.locator(Scrutiny_Objects.Bill_Locator.Hold_Amount);
    const optionCount = await DropdownResultCustomer.count();
    const randomIndex = Math.floor(Math.random() * optionCount);
    console.log(`Selected Index Position: ${randomIndex}`);
    const random = DropdownResultCustomer.nth(randomIndex)
    await random.click() 
    await random.fill(testdata.Deduction_Amount)
    console.log('Declared Hold Amount : ' + testdata.Deduction_Amount)
    await fixture.page.waitForTimeout(5000)
    
  });

  When('User can able to declared on Advance search in Document number for Partially Created', async function () {
        try {
            const query_document = databasequrey.Query.Partially_Created_EBR ;
            const data_connection = await sql.executeQuery('FAS', query_document);
            const EBR_NUMBER = await data_connection.recordset[0].EBR_NUMBER;
            
            await fixture.page.click(Scrutiny_Objects.Advance_Search.Document_No)
            await fixture.page.fill(Scrutiny_Objects.Advance_Search.Document_No, EBR_NUMBER)
            console.log('Partially Created EBR Number : ' + EBR_NUMBER)    
          } catch (error) {
            console.log(error)
          }
  });

  When('User can able to click on Invoice Registration Hyperlink to View', async function () {
    
    await fixture.page.waitForLoadState()
    EBR_No = await fixture.page.textContent(Scrutiny_Objects.Invoice_Registraction.invoice_reg_No)
    console.log(EBR_No)
    await fixture.page.click(Scrutiny_Objects.Invoice_Registraction.invoice_reg_No)

  });


  When('User can able to Verify on Deduction Details for Hold Amount', async function () {

    const Deduction = fixture.page.locator(Scrutiny_Objects.Invoice_Registraction.invoice_reg_No)
    await Deduction.scrollIntoViewIfNeeded()
    console.log('')
  });


  When('User can able to verify on DataBase to Deduction Hold Amount', async function () {
    const query = `
				DECLARE @EBR VARCHAR(30) = '${EBR_No}';
				SELECT * FROM eip40fin.acp.FAS_T_Ledger_Register_Vendor_Bill_Break_Up WITH (NOLOCK) WHERE TLRVB_LR_Number = @EBR;
				Select TNDOC_Is_Recoverable, TNDOC_Description, TNDOC_ISActive,b.* From EIP40FIN.ACP.FAS_T_Ledger_Register_Gross_Amount_Break_UP b
					Left Join EIP40FIN.ACP.FAS_T_Nature_Of_Document On TNDOC_ND_Code = TLRAB_ND_Code
					Where TLRAB_LR_Number = @EBR
				SELECT * FROM EIP40FIN.ACP.FAS_T_Ledger_Register_Breakup WITH (NOLOCK) WHERE TLRBR_LR_Number = @EBR;
				SELECT * FROM EIP40FIN.ACP.FAS_L_Debit_Credit_Note_Breakup WITH (NOLOCK) WHERE LDCNB_Source_Document_Number = @EBR; `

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
                          console.log('--- Ledger Register Break Up Table Details ---');
                          break;
                      case 3:
                          console.log('--- Debit Credit Note Break Up Table Details ---');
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


  When('User can able to click on close to Invoice Registration View page', async function () {
    await fixture.page.click(Scrutiny_Objects.Invoice_Registraction.close)
  });

  When('User can able to declared on Bill Number for Advance search', async function () {

    await fixture.page.click(Scrutiny_Objects.Advance_Search.Bill_Document_Number)
    const query_document = databasequrey.Query.Bill_Deduction_Creation ;
    const data_connection = await sql.executeQuery('SCM', query_document);   
    if (data_connection.recordset.length > 0) {       
      const Bill_Number = data_connection.recordset[0].HBILL_Bill_Number;
      console.log('Bill Number : ' + Bill_Number);
      await fixture.page.fill(Scrutiny_Objects.Advance_Search.Bill_Document_Number, Bill_Number)

    } else {
        console.log('No data found in the result set');
    }
  });

  When('User can able to verfiy on Deduction Details for Hold Amount', async function () {

    const Deduction = fixture.page.locator(Scrutiny_Objects.Function.Deduction)
    await Deduction.scrollIntoViewIfNeeded()
    console.log('')
  });

  When('User can able to verify on DataBase to Deduction Hold Amount Scrutinized', async function () {
    const query = `
				DECLARE @EBR VARCHAR(30) = '${LR_Number}';
				SELECT * FROM eip40fin.acp.FAS_T_Ledger_Register_Vendor_Bill_Break_Up WITH (NOLOCK) WHERE TLRVB_LR_Number = @EBR;
				Select TNDOC_Is_Recoverable, TNDOC_Description, TNDOC_ISActive,b.* From EIP40FIN.ACP.FAS_T_Ledger_Register_Gross_Amount_Break_UP b
					Left Join EIP40FIN.ACP.FAS_T_Nature_Of_Document On TNDOC_ND_Code = TLRAB_ND_Code
					Where TLRAB_LR_Number = @EBR
				SELECT * FROM EIP40FIN.ACP.FAS_T_Ledger_Register_Breakup WITH (NOLOCK) WHERE TLRBR_LR_Number = @EBR;
				SELECT * FROM EIP40FIN.ACP.FAS_L_Debit_Credit_Note_Breakup WITH (NOLOCK) WHERE LDCNB_Source_Document_Number = @EBR; `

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
                          console.log('--- Ledger Register Break Up Table Details ---');
                          break;
                      case 3:
                          console.log('--- Debit Credit Note Break Up Table Details ---');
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

  Given('User can able to Eip40 Login Function for Sub Contractor to Scrutinized', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Scrutinized_FSI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to declared on EBR Number Sub Contractor in Advance search', async function () {
    
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Scrutinized_FSI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

});

When('User can able to declared on Accounting Center FSI Scrutinized Advance search', async function () {

  let  TLREG_AC_Code
  await fixture.page.waitForTimeout(3000)  
  await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
  const query_document = databasequrey.Query.Scrutinized_FSI_EBR ;
  const data_connection = await sql.executeQuery('FAS', query_document);
  
  if (data_connection.recordset.length > 0) {
      
    TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
    console.log('DB Accounting Center Code : ' + TLREG_AC_Code);

  } else {
      console.log('No data found in the result set');
  }
  await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
  console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
  await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)

});

  When('User can able to click on Scrutinized tab', async function () {
    await fixture.page.waitForLoadState()
    console.log("Tab : " + await fixture.page.textContent(Scrutiny_Objects.Function.Scrutinized));
    await fixture.page.click(Scrutiny_Objects.Function.Scrutinized)
  });

  When('User can able to Verify on grid in Invoice Registration Number is present yes or No', async function () {
    
    let TLREG_LR_Number
    const Number = await fixture.page.textContent(Scrutiny_Objects.Invoice_Registraction.invoice_reg_No)
    const query_document = databasequrey.Query.Scrutinized_FSI_EBR ;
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


  When('User can able to click to view on Scrutinized EBR', async function () {
    
    await fixture.page.click(Scrutiny_Objects.Invoice_Registraction.invoice_reg_No)
  });


  When('User can able to close on viewed on Scrutinized EBR', async function () {

    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(5000)
    await fixture.page.click(Scrutiny_Objects.Function.Close_Button)
  });

  When('User can able to click on All tab from Scrutiny', async function () {
    await fixture.page.waitForLoadState()
    console.log("Tab : " + await fixture.page.textContent(Scrutiny_Objects.Function.All));
    await fixture.page.click(Scrutiny_Objects.Function.All)
  });

  Given('User can able to Eip40 Login Function for Sub Contractor to Create EBR', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Create_Status_FSI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to declared on Create EBR Number Sub Contractor in Advance search', async function () {
    
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Create_Status_FSI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('Present in Database LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to declared on Accounting Center to Advance search Create EBR', async function () {
    
  let  TLREG_AC_Code
  await fixture.page.waitForTimeout(3000)  
  await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
  const query_document = databasequrey.Query.Create_Status_FSI_EBR ;
  const data_connection = await sql.executeQuery('FAS', query_document);
  
  if (data_connection.recordset.length > 0) {
      
    TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
    console.log('Present in Database Accounting Center : ' + TLREG_AC_Code);

  } else {
      console.log('No data found in the result set');
  }
  await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
  console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
  await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)
  
  });

  Given('User can able to Eip40 Login Function for Sub Contractor to Journals Rejection EBR', async function () {
    
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Journal_Rejected_Status_FSI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to declared on Journals Rejection EBR Number Sub Contractor in Advance search', async function () {
    
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Journal_Rejected_Status_FSI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('Present in Database LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to declared on Accounting Center to Advance search Journal Rejected EBR', async function () {
        
      let  TLREG_AC_Code
      await fixture.page.waitForTimeout(3000)  
      await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
      const query_document = databasequrey.Query.Journal_Rejected_Status_FSI_EBR ;
      const data_connection = await sql.executeQuery('FAS', query_document);
      
      if (data_connection.recordset.length > 0) {
          
        TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
        console.log('Present in Database Accounting Center : ' + TLREG_AC_Code);

      } else {
          console.log('No data found in the result set');
      }
      await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
      await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)
      
  });

  When('User can able to click to Document Attachment view on Scrutinized EBR', async function () {

    await fixture.page.hover(Scrutiny_Objects.Function.MouseOver)
    await fixture.page.click(Scrutiny_Objects.Function.Document_Attachment_View)

  });

  When('User can able to close on Document Attachment viewed on Scrutinized EBR', async function () {

    await fixture.page.waitForLoadState()
    await fixture.page.waitForTimeout(8000)
    const Attachment_Validation = fixture.page.locator(Scrutiny_Objects.Function.OK_Button)
    if (await Attachment_Validation.isEnabled()) {
      console.log('Attachment is Not Avaliable');
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Header));
      console.log(await fixture.page.textContent(Scrutiny_Objects.Function.PrintApprovername));
      await Attachment_Validation.click()
      await fixture.page.click(Scrutiny_Objects.Function.Document_Attachment_View_Close)
    } else {
      await fixture.page.click(Scrutiny_Objects.Function.Document_Attachment_View_Close)
    }

  });

  Given('User can able to Eip40 Login Function for Supplier to Scrutinized', async function () {
     
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Scrutinized_FPI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to declared on EBR Number Supplier in Advance search', async function () {
      
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Scrutinized_FPI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('Present in Database LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to declared on Accounting Center FPI Scrutinized Advance search', async function () {
        
    let  TLREG_AC_Code
    await fixture.page.waitForTimeout(3000)  
    await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
    const query_document = databasequrey.Query.Scrutinized_FPI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
      console.log('Present in Database Accounting Center : ' + TLREG_AC_Code);

    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)
    
  });

  Given('User can able to Eip40 Login Function for Supplier to Create EBR', async function () {
      
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Creation_Status_FPI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to declared on Create EBR Number Supplier in Advance search', async function () {
       
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Creation_Status_FPI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('Present in Database LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to declared on Accounting Center to Advance search Create EBR FPI', async function () {
          
    let  TLREG_AC_Code
    await fixture.page.waitForTimeout(3000)  
    await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
    const query_document = databasequrey.Query.Creation_Status_FPI_EBR
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
      console.log('Present in Database Accounting Center : ' + TLREG_AC_Code);

    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)
   
  });

  Given('User can able to Eip40 Login Function for Supplier to Journals Rejection EBR', async function () {
          
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Journal_Rejected_Status_FPI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to declared on Journals Rejection EBR Number Supplier in Advance search', async function () {
           
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Journal_Rejected_Status_FPI_EBR ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('Present in Database LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to declared on Accounting Center to Advance search Journal Rejected EBR FPI', async function () {
           
    let  TLREG_AC_Code
    await fixture.page.waitForTimeout(3000)  
    await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
    const query_document = databasequrey.Query.Journal_Rejected_Status_FPI_EBR
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
      console.log('Present in Database Accounting Center : ' + TLREG_AC_Code);

    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)
   
  });

  Given('User can able to Eip40 Login Function for Supplier to Rejection EBR', async function () {
            
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Rejected_Status_FPI_EBR
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

  });

  When('User can able to click on Rejected tab from Scrutiny', async function () {
    await fixture.page.waitForLoadState()
    console.log("Tab : " + await fixture.page.textContent(Scrutiny_Objects.Function.Rejected));
    await fixture.page.click(Scrutiny_Objects.Function.Rejected)
  });

  When('User can able to declared on Rejection EBR Number Supplier in Advance search', async function () {
              
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Rejected_Status_FPI_EBR
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('Present in Database LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to declared on Accounting Center to Advance search Rejected EBR FPI', async function () {
             
    let  TLREG_AC_Code
    await fixture.page.waitForTimeout(3000)  
    await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
    const query_document = databasequrey.Query.Rejected_Status_FPI_EBR
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
      console.log('Present in Database Accounting Center : ' + TLREG_AC_Code);

    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)
  
  });

  Given('User can able to Eip40 Login Function supplier - Advance', async function () {
      
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Scrutiny_FPI_Creation_Advance ;
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))
  });

  When('User can able to declared on LR Number Supplier in Advance search - Advance', async function () {
       
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Scrutiny_FPI_Creation_Advance
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to declared on Accounting Center Supplier - Advance in Advance search', async function () {
      
    let  TLREG_AC_Code
    await fixture.page.waitForTimeout(3000)  
    await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
    const query_document = databasequrey.Query.Scrutiny_FPI_Creation_Advance
    const data_connection = await sql.executeQuery('FAS', query_document)
    
    if (data_connection.recordset.length > 0) {
        
      TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
      console.log('DB Accounting Center Code : ' + TLREG_AC_Code);

    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)

  });

  When('User can able to declared on Filter LR Number from Purchase Supplier - Advance', async function () {
     
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.Invoice_Regs_No)
    const query_document = databasequrey.Query.Scrutiny_FPI_Creation_Advance
    const data_connection = await sql.executeQuery('FAS', query_document)
    
    if (data_connection.recordset.length > 0) {
        
      const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('DB LR Number : ' + TLREG_LR_Number);

      await fixture.page.fill(Scrutiny_Objects.Function.Invoice_Regs_No, TLREG_LR_Number)

    } else {
        console.log('No data found in the result set');
    }

  });

  
  Given('User can able to Eip40 Login Function supplier - Installation', async function () {
      
    let Login_User_Name
    await fixture.page.goto(testdata.Environment)
    const query_document = databasequrey.Query.Scrutiny_FPI_Creation_Installation
    const data_connection = await sql.executeQuery('FAS', query_document);
    Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
    console.log('Create User Login Name from Data Base : ' + Login_User_Name)
    console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
    console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
    await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
    await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
    await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
    await fixture.page.waitForTimeout(5000);
    console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
    console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))
  });

  When('User can able to declared on LR Number Supplier in Advance search - Installation', async function () {
       
    let LREG_LR_Number
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
    const query_document = databasequrey.Query.Scrutiny_FPI_Creation_Installation
    const data_connection = await sql.executeQuery('FAS', query_document);
    
    if (data_connection.recordset.length > 0) {
        
      LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('LR Number : ' + LREG_LR_Number);
    
    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)

  });

  When('User can able to declared on Accounting Center Supplier - Installation in Advance search', async function () {
      
    let  TLREG_AC_Code
    await fixture.page.waitForTimeout(3000)  
    await fixture.page.click(Scrutiny_Objects.Function.Accounting_center)
    const query_document = databasequrey.Query.Scrutiny_FPI_Creation_Installation
    const data_connection = await sql.executeQuery('FAS', query_document)
    
    if (data_connection.recordset.length > 0) {
        
      TLREG_AC_Code = data_connection.recordset[0].TLREG_AC_Code;
      console.log('Accounting Center Code : ' + TLREG_AC_Code);

    } else {
        console.log('No data found in the result set');
    }
    await fixture.page.fill(Scrutiny_Objects.Function.Accounting_center, TLREG_AC_Code)
    console.log(await fixture.page.textContent(Scrutiny_Objects.Function.Dropdown_selected))
    await fixture.page.click(Scrutiny_Objects.Function.Dropdown_selected)

  });

  When('User can able to declared on Filter LR Number from Purchase Supplier - Installation', async function () {
     
    await fixture.page.waitForTimeout(3000)
    await fixture.page.click(Scrutiny_Objects.Function.Invoice_Regs_No)
    const query_document = databasequrey.Query.Scrutiny_FPI_Creation_Installation
    const data_connection = await sql.executeQuery('FAS', query_document)
    
    if (data_connection.recordset.length > 0) {
        
      const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
      console.log('LR Number : ' + TLREG_LR_Number);

      await fixture.page.fill(Scrutiny_Objects.Function.Invoice_Regs_No, TLREG_LR_Number)

    } else {
        console.log('No data found in the result set');
    }

  });

  Given('User can able to Eip40 Login Function supplier ITR Filing Details Verified', async function () {

            let Login_User_Name
            await fixture.page.goto(testdata.Environment)
            const query_document = databasequrey.Query.Scrutiny_ITR_Filing_Details_Verified_Creation ;
            const data_connection = await sql.executeQuery('FAS', query_document);
            Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
            console.log('Create User Login Name from Data Base : ' + Login_User_Name)
            console.error('Automation Testing Application : '+ await fixture.page.textContent(Scrutiny_Objects.LoginPage.EIP))
            console.error('User Login On : ' +await fixture.page.textContent(Scrutiny_Objects.LoginPage.Otheruser))
            await fixture.page.click(Scrutiny_Objects.LoginPage.Otheruser);
            await fixture.page.fill(Scrutiny_Objects.LoginPage.Username, Login_User_Name)
            await fixture.page.fill(Scrutiny_Objects.LoginPage.Password, testdata.Password)
            await fixture.page.click(Scrutiny_Objects.LoginPage.Loginbutton);
            await fixture.page.waitForTimeout(5000);
            console.log('Login User Name : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.User_Name))
            console.log('Login User Time : ' + await fixture.page.textContent(Scrutiny_Objects.LoginPage.Time_User_Login))

         });

  When('User can able to declared on LR Number ITR Filing Details Verified in Advance search', async function () {
            let LREG_LR_Number
            await fixture.page.waitForTimeout(3000)
            await fixture.page.click(Scrutiny_Objects.Function.A_Document_No)
            const query_document = databasequrey.Query.Scrutiny_ITR_Filing_Details_Verified_Creation ;
            const data_connection = await sql.executeQuery('FAS', query_document);
            
            if (data_connection.recordset.length > 0) {
                
              LREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
              console.log('DB LR Number : ' + LREG_LR_Number);
            
            } else {
                console.log('No data found in the result set');
            }
            await fixture.page.fill(Scrutiny_Objects.Function.A_Document_No, LREG_LR_Number)       

         });

    When('User can verify on Vendor Compliance Trial for the EBR', async function () {
            
              await fixture.page.waitForTimeout(3000)
              const Vendor_Compliance_Trial_Validation = fixture.page.locator(Scrutiny_Objects.Function.Vendor_Compliance_Trial) 
              if (await Vendor_Compliance_Trial_Validation.isVisible()) {
                const Vendor_Compliance_Trial_Text = await Vendor_Compliance_Trial_Validation.textContent();
                console.log('Vendor Compliance Trial Text: ' + Vendor_Compliance_Trial_Text);
              } else {
                console.log('Vendor Compliance Trial element is not visible.');
              }
          });

    When('User can able to Handled Popup ITR Filing Details Verified', async function () {
            await fixture.page.waitForTimeout(3000)
            await fixture.page.click(Scrutiny_Objects.Function.Close_page)
          });

    When('User can able to declared on Filter LR Number ITR Filing Details Verified from Purchase', async function () {
          
          await fixture.page.waitForTimeout(3000)
          await fixture.page.click(Scrutiny_Objects.Function.Invoice_Regs_No)
          const query_document = databasequrey.Query.Scrutiny_ITR_Filing_Details_Verified_Creation ;
          const data_connection = await sql.executeQuery('FAS', query_document);
          
          if (data_connection.recordset.length > 0) {
              
            const TLREG_LR_Number = data_connection.recordset[0].TLREG_LR_Number;
            console.log('DB LR Number : ' + TLREG_LR_Number);

            await fixture.page.fill(Scrutiny_Objects.Function.Invoice_Regs_No, TLREG_LR_Number)

          } else {
              console.log('No data found in the result set');
          }

    });

    When('User can able to Edit Invoice Date and Save ITR Filing Details Verified', async function () {

            let Vendor_Compliance_Trial_Period_Date: string | undefined;
            let Latest_Date: string | undefined;

            const Vendor_Compliance_Trial_Validation = fixture.page.locator(Scrutiny_Objects.Function.Vendor_Compliance_Trial);

            if (await Vendor_Compliance_Trial_Validation.isVisible()) {
              const Vendor_Compliance_Trial_Text = await Vendor_Compliance_Trial_Validation.textContent();

              if (Vendor_Compliance_Trial_Text?.includes('Vendor Compliance Trial')) {
                const match = Vendor_Compliance_Trial_Text.match(/Filing Period & Date\(Most Recent\)\s*:\s*-\s*(.*?),\s*Status/i);
                if (match && match[1]) {
                  Vendor_Compliance_Trial_Period_Date = match[1].trim();
                  console.log('Vendor Compliance Filed Period: ' + Vendor_Compliance_Trial_Period_Date);

                  // Extract only the latest date part (after '&')
                  const parts = Vendor_Compliance_Trial_Period_Date.split('&').map(p => p.trim());
                  Latest_Date = parts[parts.length - 1]; // e.g., "10-Jun-2025"
                  console.log('Extracted Latest Date: ' + Latest_Date);
                } else {
                  console.log('Could not extract Filing Period & Date.');
                }
              }
            } else {
              console.log('Vendor Compliance Trial element is not visible.');
            }
            /*
            // Now pass the extracted date into Kendo date input
            if (Latest_Date) {
              const Edit_icon = fixture.page.locator(Scrutiny_Objects.Function.Invoice_Datail_Edit);
              await Edit_icon.scrollIntoViewIfNeeded();
              await Edit_icon.click();

              // const Date_Input = fixture.page.locator(Scrutiny_Objects.Function.Invoice_Date_Input);
              // await Date_Input.click({ clickCount: 3 }); // select all existing value
              // await Date_Input.fill(Latest_Date);

              const invoiceDateInput = fixture.page.locator('(//*[@class="k-dateinput-wrap"]//input)[2]');

              // Wait for overlays or spinners to disappear
              await fixture.page.waitForSelector('.cdk-overlay-container', { state: 'hidden', timeout: 10000 }).catch(() => {});
              await fixture.page.waitForSelector('.loading-spinner', { state: 'hidden', timeout: 10000 }).catch(() => {});

              // Ensure element is visible and stable
              await invoiceDateInput.scrollIntoViewIfNeeded();
              await invoiceDateInput.waitFor({ state: 'visible' });

              // Click (normal first, then forced if intercepted)
              try {
                await invoiceDateInput.click();
              } catch {
                console.warn('Normal click failed, forcing click...');
                await invoiceDateInput.click({ force: true });
              }



              console.log(`Filled Invoice Date Input with: ${Latest_Date}`);
            } else {
              console.log('No date extracted to fill.');
            }*/

            const Edit_icon = fixture.page.locator(Scrutiny_Objects.Function.Invoice_Datail_Edit);
            await Edit_icon.scrollIntoViewIfNeeded();
            await Edit_icon.click();
            await fixture.page.waitForTimeout(2000)
            const Calendar =   fixture.page.locator(Scrutiny_Objects.Function.Invoice_Calendar)
            await Calendar.scrollIntoViewIfNeeded();
            await Calendar.hover();
            await Calendar.click();
            await fixture.page.click(Scrutiny_Objects.Bill_Locator.Today)
            await fixture.page.waitForTimeout(2000)
            await fixture.page.click(Scrutiny_Objects.Function.Invoice_edit_save)

         });

         When('User can able to attach on Invoice Copy for Bank Purchase', async function () {
    
                await fixture.page.click(Scrutiny_Objects.Function.Document_Atteched)
                await fixture.page.waitForTimeout(3000)
                await fixture.page.locator(Scrutiny_Objects.Function.Send_Document_Atteched_Type).setInputFiles('src/main/attachement/Hello.txt');
                await fixture.page.waitForTimeout(3000);
                await fixture.page.locator(Scrutiny_Objects.Function.Atteched).click();
                await fixture.page.waitForTimeout(3000);
                await fixture.page.click('//*[text()=" Invoice Copy "]');
                await fixture.page.waitForTimeout(2000);
                await fixture.page.locator(Scrutiny_Objects.Function.Upload).click();
                await fixture.page.waitForTimeout(1000);
                await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).click();

              });

           When('User can able to attach on Cheque Copy for Bank Purchase', async function () {
    
                await fixture.page.click(Scrutiny_Objects.Function.Document_Atteched)
                await fixture.page.waitForTimeout(3000)
                await fixture.page.locator(Scrutiny_Objects.Function.Send_Document_Atteched_Type).setInputFiles('src/main/attachement/Details.xlsx');
                await fixture.page.waitForTimeout(3000);
                await fixture.page.locator(Scrutiny_Objects.Function.Atteched).click();
                await fixture.page.waitForTimeout(3000);
                await fixture.page.click('//*[text()=" Cheque Copy "]');
                await fixture.page.waitForTimeout(2000);
                await fixture.page.locator(Scrutiny_Objects.Function.Upload).click();
                await fixture.page.waitForTimeout(1000);
                await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).click();

              });

           When('User can able to attach on Pan Card Copy for Bank Purchase', async function () {
    
                await fixture.page.click(Scrutiny_Objects.Function.Document_Atteched)
                await fixture.page.waitForTimeout(3000)
                await fixture.page.locator(Scrutiny_Objects.Function.Send_Document_Atteched_Type).setInputFiles('src/main/attachement/EIP_Logo.png');
                await fixture.page.waitForTimeout(3000);
                await fixture.page.locator(Scrutiny_Objects.Function.Atteched).click();
                await fixture.page.waitForTimeout(3000);
                await fixture.page.click('//*[text()=" PAN Card "]');
                await fixture.page.waitForTimeout(2000);
                await fixture.page.locator(Scrutiny_Objects.Function.Upload).click();
                await fixture.page.waitForTimeout(1000);
                await fixture.page.locator(Scrutiny_Objects.Function.OK_Button).click();

              });