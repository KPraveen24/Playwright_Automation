import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import { fixture } from "../hooks/Pagefixture";
import { common_methods } from "../base/Baseclass";
import payment_HoldandRelease_Objects from "../Locater/Payment - Hold and Release Objects";
import PageObjects from "../Locater/Invoice Registration Objects";
import Concessional_TDSObject from "../Locater/Concessional TDS";
import Journals_Objects from "../Locater/Journals object";
import VGP_Objects from "../Locater/VGP_Object";
import Scrutiny_Objects from "../Locater/Scrutiny Objects";
import Direct_Purchase_Objects from "../Locater/Direct Purchase Objects";
import VFS_Objects from "../Locater/VFS_Objects";
import Vendor_Bank_Guarantee_Objects from "../Locater/Vendor_Bank_Guarantee_Objects";
import Employee_Certification_Object from "../Locater/Employee Certification Objects";

setDefaultTimeout(150000);
let Invoice_View_Number: string;

const Base = new common_methods(fixture.page)

  When('User can able to Navigated on Menu to Finance', async function () {
    await fixture.page.waitForTimeout(2000);   
    fixture.page.click(payment_HoldandRelease_Objects.Navigation.ClickMenu);
    const finance = fixture.page.locator(payment_HoldandRelease_Objects.Navigation.finance);
    const finance_text = await finance.innerText()
    console.log('Menu to navigated : ' + finance_text)
    await finance.click();
  });

  When('User can able to Navigated on Finance to Accounts Payable', async function () {
    const Accounts_Payable = fixture.page.locator(payment_HoldandRelease_Objects.Navigation.Accounts_Payable);
    const Accounts_Payable_text = await Accounts_Payable.innerText()
    console.log('Finance to navigated : ' + Accounts_Payable_text)
    await Accounts_Payable.click();
  });

  When('User can able to Navigated on Accounts Payable to Invoice Registration', async function () {
       
    const Invoice_Registration = fixture.page.locator(PageObjects.Navigation.Invoice_Registration);
    const Invoice_Registration_Text = await Invoice_Registration.innerText()
    console.log('Accounts Payable to Navigated : ' +Invoice_Registration_Text)
    await Invoice_Registration.click();

  });

  When('User can able to Navigated on Accounts Payable to Payment - Hold and Release', async function () {
    const Hold_And_Release = fixture.page.locator(payment_HoldandRelease_Objects.Navigation.Hold_And_Release);
    const Hold_And_Release_text = await Hold_And_Release.innerText()
    console.log('Accounts Payable to navigated : ' + Hold_And_Release_text)
    await Hold_And_Release.click();
  });

  When('User should able to Navigate on Accounts Payable to Concessional TDS', async function () {
    const Concessional_TDS = fixture.page.locator(Concessional_TDSObject.Navigation.Concessional_TDS);
    const Concessional_TDS_Text = await Concessional_TDS.innerText()
    console.log('Accounts Payable to Navigated : ' + Concessional_TDS_Text)
    await Concessional_TDS.hover()
    await Concessional_TDS.click()
    
  });

  Then('User can able to Sign out', async function () {
    
    await fixture.page.waitForTimeout(5000)
    await fixture.page.click(Concessional_TDSObject.signout.Home)
    await fixture.page.click(Concessional_TDSObject.signout.signout_dropdown)
    await fixture.page.click(Concessional_TDSObject.signout.signout)
  });

  When('User can able to Navigated on Accounts Payable to Invoice Process', async function () {
    
    const Invoice_process = fixture.page.locator(Journals_Objects.Function.Invoice_process);
    const Invoice_process_Text = await Invoice_process.innerText()
    console.log('Accounts Payable to Navigated : ' + Invoice_process_Text)
    await Invoice_process.click();
    
  });

  When('User can able to Navigated on Invoice Process to Journals', async function () {
    const Journals = fixture.page.locator(Journals_Objects.Function.Journals);
    const Journals_Text = await Journals.innerText()
    console.log('Invoice Process to Navigated : ' + Journals_Text)
    await Journals.click();
    
  });

  When('User can able to Navigated on Finance to Financial Accounts', async function () {
    const Financial_Accounts = fixture.page.locator(VGP_Objects.Function.Financial_Accounts);
    const Financial_Accounts_Text = await Financial_Accounts.innerText()
    console.log('Invoice Process to Navigated : ' + Financial_Accounts_Text)
    await Financial_Accounts.click();
  });

  When('User can able to Navigated on Financial Accounts to Vendor General Payment', async function () {
    const Vendor_General_Payment = fixture.page.locator(VGP_Objects.Function.Vendor_General_Payment);
    const Vendor_General_Payment_Text = await Vendor_General_Payment.innerText()
    console.log('Invoice Process to Navigated : ' + Vendor_General_Payment_Text)
    await Vendor_General_Payment.click();
  });

  When('User can able to Navigated on Vendor General Payment to General VGP_VGS', async function () {
    
    /*try {     
      const General_VGP_VGS = fixture.page.locator(VGP_Objects.Function.General_VGP_VGS);
      const General_VGP_VGS_Text = await General_VGP_VGS.innerText()
      console.log('Vendor General Payment to Navigated : ' + General_VGP_VGS_Text)
      await General_VGP_VGS.click(); 

    } catch (error) {
      console.log('')
    }*/
    
  });

  When('User can able to Navigated on Invoice Process to Scrutiny', async function () {
    const Scrutiny = fixture.page.locator(Scrutiny_Objects.Navigation.Scrutiny);
    const Scrutiny_Text = await Scrutiny.innerText()
    console.log('Invoice Process to Navigated : ' + Scrutiny_Text)
    await Scrutiny.click();
  });

  When('User can able to Navigated Menu from Supply chain Managment', async function () {
    await fixture.page.waitForTimeout(2000);   
    fixture.page.click(payment_HoldandRelease_Objects.Navigation.ClickMenu);
    const scm = fixture.page.locator(Direct_Purchase_Objects.Navigation.scm);
    const scm_text = await scm.innerText()
    console.log(' Menu to navigated : ' + scm_text)
    await scm.click();
  });

  When('User can able to Navigated SCM from Warehouse', async function () {
    const warehouse = fixture.page.locator(Direct_Purchase_Objects.Navigation.warehouse);
    const warehouse_Text = await warehouse.innerText()
    console.log('Supply Chain Managment to Navigated : ' + warehouse_Text)
    await warehouse.click();

  });

  When('User can able to Navigated Warehouse from Material Receipt Note', async function () {
    const materialReceiptNote = fixture.page.locator(Direct_Purchase_Objects.Navigation.materialReceiptNote);
    const materialReceiptNote_Text = await materialReceiptNote.innerText()
    console.log('Warehouse to Navigated : ' + materialReceiptNote_Text)
    await materialReceiptNote.click();  
  });

  When('User can able to Navigated SCM from Execution', async function () {
    const Execution = fixture.page.locator(Scrutiny_Objects.Navigation.Execution);
    const Execution_Text = await Execution.innerText()
    console.log('Supply Chain Managment to Navigated : ' + Execution_Text)
    await Execution.click();  
  });

  When('User can able to Navigated Execution from Bill Creation', async function () {
    const Bill_Creation = fixture.page.locator(Scrutiny_Objects.Navigation.Bill_Creation);
    const Bill_Creation_Text = await Bill_Creation.innerText()
    console.log('Execution to Navigated : ' + Bill_Creation_Text)
    await Bill_Creation.click();  
  });

  When('User can able to Navigated on Finance to Treasury', async function () {
    const Treasury = fixture.page.locator(VFS_Objects.Navigation.Treasury);
    const Treasury_Text = await Treasury.innerText()
    console.log('Finance to Navigated : ' + Treasury_Text)
    await Treasury.click();  
  });

  When('User can able to Navigated on Treasury to Vendor Finance', async function () {
    const VFS = fixture.page.locator(VFS_Objects.Navigation.VFS);
    const VFS_Text = await VFS.innerText()
    console.log('Treasury to Navigated : ' + VFS_Text)
    await VFS.click();  
  });

  When('User can able to Navigated on Accounts Payable to Vendor Bank Guarantee', async function () {
           
    const Vendor_Bank_Guarantee = fixture.page.locator(Vendor_Bank_Guarantee_Objects.Navigation.Vendor_Bank_Guarantee);
    const Vendor_Bank_Guarantee_text = await Vendor_Bank_Guarantee.innerText()
    console.log('Accounts Payable to Navigated : ' + Vendor_Bank_Guarantee_text)
    await Vendor_Bank_Guarantee.click()

});

  When('User can able to navigate from Invoice Process to Employee Certification', async function () {
           
    const Employee_Certification = fixture.page.locator(Employee_Certification_Object.Navigation.Employee_Certification);
    const Employee_Certification_text = await Employee_Certification.innerText()
    console.log('Accounts Payable to Navigated : ' + Employee_Certification_text)
    await Employee_Certification.click()

});