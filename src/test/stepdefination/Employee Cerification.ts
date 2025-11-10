import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { fixture } from "../hooks/Pagefixture";
import * as testdata from "../../main/testdata/testdata.json";
import * as sql from "../../main/database/database";
import { databasequrey } from "../../main/database/databasequrey";
import Employee_Certification_Object from "../Locater/Employee Certification Objects";
import { expect } from "@playwright/test";

setDefaultTimeout(150000);

        Given('User is able to log in as Site Accountant for Employee Certification', async function () {

            let Login_User_Name
            await fixture.page.goto(testdata.Environment)
            await fixture.page.click(Employee_Certification_Object.LoginPage.Otheruser);
            const query_document = databasequrey.Query.Employee_certification_Creation ;
            const data_connection = await sql.executeQuery('FAS', query_document);
            Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
            console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)
            await fixture.page.fill(Employee_Certification_Object.LoginPage.Username, Login_User_Name)
            await fixture.page.fill(Employee_Certification_Object.LoginPage.Password, testdata.Password)
            await fixture.page.click(Employee_Certification_Object.LoginPage.Loginbutton);
            await fixture.page.waitForTimeout(5000);
            console.log(' Logged-In User : ' + await fixture.page.textContent(Employee_Certification_Object.LoginPage.User_Name))
            console.log(' Session Start Time : ' + await fixture.page.textContent(Employee_Certification_Object.LoginPage.Time_User_Login))

         });

         Given('User is able to log in as Site Accountant for Employee Certification Tab', async function () {

            let Login_User_Name
            await fixture.page.goto(testdata.Environment)
            await fixture.page.click(Employee_Certification_Object.LoginPage.Otheruser);
            const query_document = databasequrey.Query.Employee_Certified ;
            const data_connection = await sql.executeQuery('FAS', query_document);
            Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
            console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)
            await fixture.page.fill(Employee_Certification_Object.LoginPage.Username, Login_User_Name)
            await fixture.page.fill(Employee_Certification_Object.LoginPage.Password, testdata.Password)
            await fixture.page.click(Employee_Certification_Object.LoginPage.Loginbutton);
            await fixture.page.waitForTimeout(5000);
            console.log(' Logged-In User : ' + await fixture.page.textContent(Employee_Certification_Object.LoginPage.User_Name))
            console.log(' Session Start Time : ' + await fixture.page.textContent(Employee_Certification_Object.LoginPage.Time_User_Login))

         });

        Given('User is able to log in as Site Accountant for Employee Certification Rejects Tab', async function () {

            let Login_User_Name
            await fixture.page.goto(testdata.Environment)
            await fixture.page.click(Employee_Certification_Object.LoginPage.Otheruser);
            const query_document = databasequrey.Query.Employee_Rejects ;
            const data_connection = await sql.executeQuery('FAS', query_document);
            Login_User_Name = await data_connection.recordset[0].MUSER_Login_Name;
            console.log('Create User Login ID from Site Accountant : ' + Login_User_Name)
            await fixture.page.fill(Employee_Certification_Object.LoginPage.Username, Login_User_Name)
            await fixture.page.fill(Employee_Certification_Object.LoginPage.Password, testdata.Password)
            await fixture.page.click(Employee_Certification_Object.LoginPage.Loginbutton);
            await fixture.page.waitForTimeout(5000);
            console.log(' Logged-In User : ' + await fixture.page.textContent(Employee_Certification_Object.LoginPage.User_Name))
            console.log(' Session Start Time : ' + await fixture.page.textContent(Employee_Certification_Object.LoginPage.Time_User_Login))

         });

        When('User can able to enter Document Number in Advance Search', async function () {

                   await fixture.page.click(Employee_Certification_Object.Advance_Search.Document_No);
                   const query_document = databasequrey.Query.Employee_certification_Creation ;
                   const data_connection = await sql.executeQuery('FAS', query_document);
                   const Invoice_Number = data_connection.recordset[0].TLREG_LR_Number;
                   console.log('Avaliable EBR Number : ' + Invoice_Number);
                   await fixture.page.fill(Employee_Certification_Object.Advance_Search.Document_No, Invoice_Number);
              
         });

         When('User can able to enter Document Number in Advance Search Employee Certified', async function () {

                   await fixture.page.click(Employee_Certification_Object.Advance_Search.Document_No);
                   const query_document = databasequrey.Query.Employee_Certified;
                   const data_connection = await sql.executeQuery('FAS', query_document);
                   const Invoice_Number = data_connection.recordset[0].TLREG_LR_Number;
                   console.log('Avaliable EBR Number : ' + Invoice_Number);
                   await fixture.page.fill(Employee_Certification_Object.Advance_Search.Document_No, Invoice_Number);
              
         });

         When('User can able to enter Document Number in Advance Search Employee Certified Rejects', async function () {

                   await fixture.page.click(Employee_Certification_Object.Advance_Search.Document_No);
                   const query_document = databasequrey.Query.Employee_Rejects;
                   const data_connection = await sql.executeQuery('FAS', query_document);
                   const Invoice_Number = data_connection.recordset[0].TLREG_LR_Number;
                   console.log('Avaliable EBR Number : ' + Invoice_Number);
                   await fixture.page.fill(Employee_Certification_Object.Advance_Search.Document_No, Invoice_Number);
              
         });

        When('User can able to select Invoice Registration Type in Employee Certification Supplier', async function () {

               await fixture.page.click(Employee_Certification_Object.Advance_Search.Invoice_Reg_Type)
                await fixture.page.waitForTimeout(1000)
                await fixture.page.fill(Employee_Certification_Object.Advance_Search.Invoice_Reg_Type,testdata.Supplier)
                console.log(await fixture.page.textContent(Employee_Certification_Object.Advance_Search.select))
                await fixture.page.click(Employee_Certification_Object.Advance_Search.select)
         });

         When('User can able to navigate Employee Certification Tab in Employee Certification Supplier', async function () {

               await fixture.page.waitForTimeout(1000)
               console.log(await fixture.page.textContent(Employee_Certification_Object.Function.Tab_Employee_Certification))
               await fixture.page.click(Employee_Certification_Object.Function.Tab_Employee_Certification)
         });

         When('User can able to navigate Rejects Tab in Employee Certification Supplier', async function () {

               await fixture.page.waitForTimeout(1000)
               console.log(await fixture.page.textContent(Employee_Certification_Object.Function.Tab_Rejects))
               await fixture.page.click(Employee_Certification_Object.Function.Tab_Rejects)
         });
     

        When('User can able to Employee Certification Supplier EBR', async function () {
           await fixture.page.waitForTimeout(5000)
             await fixture.page.click(Employee_Certification_Object.Function.selectcheckbox)
             await fixture.page.hover(Employee_Certification_Object.Function.MouseOver_Order_Number)
             await fixture.page.click(Employee_Certification_Object.Function.Certified)
         });

       When('User can able to modify Reference Due Date in Employee Certification Supplier', async function () {
             await fixture.page.waitForTimeout(2000)
             await fixture.page.click(Employee_Certification_Object.Function.calendar)
             await fixture.page.hover(Employee_Certification_Object.Function.Today)
             await fixture.page.click(Employee_Certification_Object.Function.Today)
         });


        When('User can able to handle alert box for Employee Certified', async function () {

           /*  const attachment_header = fixture.page.locator(Employee_Certification_Object.Alert.Header)
             const attachment_Header_text = await attachment_header.innerText()
             console.log(attachment_Header_text) 
             const attacment_details = fixture.page.locator(Employee_Certification_Object.Alert.Details)
             const attachment_details_text = await attacment_details.innerText()
             console.log(attachment_details_text) */
             await fixture.page.click(Employee_Certification_Object.Alert.Yes)


              await fixture.page.waitForTimeout(3000);   
                 const a = fixture.page.locator(Employee_Certification_Object.Alert.Header)
                 expect(a).toBeVisible({ timeout: 10000 });
                 const b = fixture.page.locator(Employee_Certification_Object.Alert.Details)
                 const text = await a.innerText()
                 const text2 = await b.innerText()
                 console.log( text)
                 console.log( text2)
                 await fixture.page.click(Employee_Certification_Object.Alert.ok)
         });

        When('User can able to validate in Database for verified details', async function () {

         const messageText = await fixture.page.locator('//*[contains(@class,"eip-messagebox-content")]/*').innerText();
         const afterColon = messageText.split('No ')[1].trim();
         const referenceNo = afterColon.split(" - ")[0].trim();
         console.log(referenceNo);

         
            const query = `select * from EIP40FIN.acp.fas_t_ledger_register where tlreg_lr_number = '${referenceNo}'`;           
            const data_connection = await sql.executeQuery('FAS', query);
            const rows = data_connection.recordset;

            if (rows.length > 0) {
               const row = rows[0];
               const columnNames = Object.keys(row);  
               const columnNumber = columnNames.length;

               console.log('Number of Columns : ', columnNumber);

               columnNames.forEach(col => {
                  console.log(col + " : " + row[col]);
               });
            } else {
               console.log("No data found for reference number: " + referenceNo);
            }
            
         });


        Then('User can able to Sign Out as Site Accountant for Employee Certification', async function () {
            await fixture.page.waitForTimeout(5000)
               await fixture.page.click(Employee_Certification_Object.signout.Home)
               await fixture.page.click(Employee_Certification_Object.signout.signout_dropdown)
               await fixture.page.click(Employee_Certification_Object.signout.signout)
         });

         When('User can able to verify on Invoice Regestration Number', async function () {
             
             await fixture.page.waitForLoadState()
             await fixture.page.waitForTimeout(5000)
         
             let Invoice_Number;
         
             try {
               const query_document = databasequrey.Query.Employee_certification_Creation ;
               const data_connection = await sql.executeQuery('FAS', query_document);
               Invoice_Number = data_connection.recordset[0].TLREG_LR_Number;
               console.log('DB Invoice Number : ' + Invoice_Number);
               
             } catch (error) {
               console.log('Database connection error: ', error);
             }
         
             const Document_Type = fixture.page.locator(Employee_Certification_Object.Function.Invoice_Number);
             const selected = await Document_Type.innerText()
             console.log('Selected Type : ' +selected)
             
             if (Invoice_Number === selected) {
               console.log('Data base and UI Present Invoice Number Correct')
             } else {
               console.log('Data base and UI Present Invoice Number Incorrect')
             }
         
           });

            When('User can able to validate Employee Certification Tab details in Employee Certification Supplier', async function () {

                  await fixture.page.waitForTimeout(5000);

                  const headerLocators = await fixture.page.$$(Employee_Certification_Object.Function.Details_Header);
                  const headerCount = headerLocators.length;
                  console.log('Total Header Count: ' + headerCount);

                  for (let i = 0; i < headerCount; i++) {
                  const headerText = await headerLocators[i].textContent();
                  
                  const detailLocators = await fixture.page.$$(Employee_Certification_Object.Function.Details_Header_Matched);
                  const detailText = await detailLocators[i]?.textContent();

                  console.log(`Header ${i + 1}: ${headerText?.trim() || ''} | Detail: ${detailText?.trim() || ''}`);
                  }
 
            });