export default class VAJ_PageObjects {
    public static LoginPage = { 
    Otheruser: '//a[text()="Other User"]',
    Username: '#username',
    Password: '#password-field',
    Login: '#login-submit',
    Signout_button: '//a[text()="Sign Out"]',
    Signout: '#profiledropdownbtn',
    Document_Approve:'//i[@title="Approve"]',
    Document_Reject:'//i[@title="Reject"]',
    User_Name : '//*[@class="user_name"]',
    Time_User_Login: '//*[@class="currentdatetime"]'
};

public static DashBoard = {
  AccessMenu: '//a[@title="Access Based Menu"]',
  Finance: '//span[@title="Finance"]',
  Accounts_Payable: '//span[@title="Accounts Payable"]',
  Invoice_Process: '//span[@title="Invoice Process"]',
  Vendor_Adjustment_Journal: '//span[text()="Vendor Adjustment Journal"]',
  Refresh_icon:'//i[@id="btnrefsh"]',
  Create_icon:'//i[@id="ibtcreate"]',
  Paid_vs_Payment:'//span[text()="Paid Vs Payable Adjustment"]',
  Accounting_centre:' //*[@id="ddlAcCentre"]',
  Centre_name:'//span[text()="SZ000010 - Shared Services Centre - Accounting Center"]',
  Center_name2:"//div[@role='listbox']/mat-option[1]",
  Vendor_name:"//div[@role='listbox']/mat-option/span/span",
  Vendor_box:'//*[@id="ddlVendor"]',
  Document_no:'//*[@id="txtDocNo"]',
  Search_icon:'//*[@id="btnSearch"]',
  Paid_id:'//*[@class="mat-list-text"]',
  Post_button:'//*[@id="acp23"]/div/div/div[2]/div/div[3]/button',
  Cart_button:'//*[@id="acp86"]',
  Payable_vendorbox:'//*[@id="ddlVendor"]',
  Payabale_id:'//*[@class="mat-list-text"]',
  Maximise_paid:'//*[@id="acp32"]',
  Adj_val_paid:'//kendo-numerictextbox[@id="decAdjAmt0"]//input',
  Narration:'//kendo-textbox[@id="acp72"] // input',
  Maximise_payable:'//*[@id="acp92"]',
  Adj_val_payable:'//span[@id="acp126"]//input',
  Narration_payable:'//kendo-textbox[@id="acp132"]//input',
  Saveas_draft:'//*[@id="btnsavedraft"]',
  Remarkbox:'//*[@id="txtRemarks"]',
  Okbutton:'//button[text()="Ok"]',
  Filtericon:'//*[@id="BtnVAJFilter"]',
  Jv_box:'//input[@aria-label="JV Request No. Filter"]',
  Box:'//*[@id="acp4"]/div/kendo-grid-list/div/div[1]/table/tbody/tr/td[6]',
  Edit:'//*[@id="Edit"]',
  Viewjv:'//*[@id="btnviewvj"]',
  excel:'//i[@id="acp9"]',
  Close_view:"(//i[@title='Close'])[2]",
  Submit:'//*[@id="btnsubmit"]',
  Yes_submit:'//button[text()="Yes"]',
  Ok_submit:'//button[text()="Ok"]',
  Box_2:'//*[@id="acp4"]/div/kendo-grid-list/div/div[1]/table/tbody/tr[1]/td[6]',
  Cancel_draft:'(//i[@id="Cancel"])[1]',
  Cancel_remark:'//*[@id="acp88"]',
  Yes_to_cancel:'//*[@id="btnYes"]',
  Profile_drop:'//*[@id="profiledropdownbtn"]',
  Sign_out:'//a[text()="Sign Out"]',
  Box3:'(//*[@class="eip-link ng-star-inserted"])[1]',
  Approve1:'(//i[@title="Approve"])[1]',
  Close_tab:'//*[@id="mat-dialog-title-2"]/div/i',
  Box4:'(//*[@class="eip-link ng-star-inserted"])[1]',
  Remark_reject:'(//input[@placeholder="Remarks"])[1]',
  Reject_icon:'(//i[@title="Reject"])[1]',
  Close_tab2:'//*[@id="mat-dialog-title-3"]/div/i',
  Ok_reject:'//input[@value="Ok"]',
  Action_taken:'//span[text()="Action Taken"]',
  Trace_path:'(//i[@style="cursor: pointer;"])[2]',
  Close_trace:'//i[@title="Close"]',
  box_4:'(//*[@id="acp68"])[1]',
  edit_op:'(//*[@id="Edit"])[1]',
  Level_2_approve:'(//i[@title="Approve"])[1]',
  Close_tab3:'//*[@id="mat-dialog-title-2"]/div/i',
  //payable adjustment feature
  Payable_Adjustment :'(//*[@id="acp43"])[2]',
  Dropdown_1:'//*[@id="transactiontype[object Object]"]/span/span/span',
  Gross_amount:'(//input[@role="combobox"])[2]',
  Narration1:'//kendo-textbox[@id="acp193"] // input',
  box_5:'//*[@id="acp4"]/div/kendo-grid-list/div/div[1]/table/tbody/tr[1]/td[7]',
  
  








  








};

}