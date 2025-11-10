import { isContext } from "node:vm";
export default class ID_PageObjects {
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
  Invoice_Deviation: '//span[@title="Invoice Deviation"]'
};

public static ID={
  //common for all creations
  Advance_Search: '//i[@id="ibtnAdvSearch"]',
  No_of_Days: '(//*[@id="acp5"])[2]/span/kendo-searchbar/input',
  Search: '//*[@id="btnAdd"]',
  Invoice_Deviation_Icon: '//*[@id="ibtcreate"]',
  Invoice_RegNO:'//*[@id="POFilter"]',
  Download_Excel_Icon:'//i[@title="Download Excel"]',
  Go_Icon:'//*[@id="btnYes"]',
  Remarks:'//*[@id="f39"]',
  Submit_Icon:'//*[@id="btnSubmit"]',
  Ok_Icon:'//input[@id="acp36"]',
  //cancel
  Filter_Icon:'//*[@title="Filter"]',
  Invoice_RegNo_Filter:'//input[@aria-label="Invoice Regn No Filter"]',
  Filtered_Row:"//tbody/ tr",
  Cancel_Icon:'//*[@id="Cancel"]',
  Remarks_Box:'//*[@id="txtMsg"]/textarea',
  Yes_Box:'//*[@id="btnYes"]',
  OK_Box:'//button[text()="Ok"]',
  //signout
  Profile_Dropdown_Icon:'//*[@id="profiledropdownbtn"]',
  SignOut:'//a[text()="Sign Out"]',
  //approval
  Approve:'//*[@id="Approve"]',
  //reject
  Remarks_Icon_DD:'(//input[@type="text"])',
  Remarks_Icon:'(//input[@type="text"])[3]',
  RejectIcon:'//*[@id="Reject"]',
  YesButton:'//button[text()="Yes"]',
  Ok_Button:'//button[text()="Ok"]',

  //creation for duedate
  Drop_Down:'(//kendo-dropdownlist)[2]/span/span[1]',
  Due_Date:'//kendo-list/ div // li[1]',
  Toggle_Calendar_Icon:'//*[@id="dueDate{rowIndex}}"]/span/span/span',
  Today:'//span[text()=" Today "]',
  //approval
  CheckboxforDD:'(//input[@type="checkbox"])[2]',
  Yes_ButtonforDD:'//button[text()="Yes"]',
  OkforDD:'//button[text()="Ok"]',

  //creation with grossvalue
  Drop_down3:'//kendo-dropdownlist[@textfield="strDDDesc"]/span/span[2]/span',
  Gross_Value:'//kendo-list/ div // li[2]',
  New_Value:'//kendo-numerictextbox[@name="txtNumeric"]/span/input',
  //approval
  CheckboxforGV:'(//input[@type="checkbox"])[2]',
  Yes_ButtonforGV:'//button[text()="Yes"]',
  OkforGV:'//button[text()="Ok"]',

  //creation with paymentmode
  Drop_down2:'//kendo-dropdownlist[@textfield="strDDDesc"]/span/span[2]/span',
  Payment_Mode:'//kendo-list/ div // li[3]',
  Select_Payment_DropDown:'(//*[@role="listbox"]/span[2]/span)[3]',
  //approval
  CheckboxforPM:'(//input[@type="checkbox"])[2]',
  Yes_ButtonforPM:'//button[text()="Yes"]',
  OkforPM:'//button[text()="Ok"]',
  CheckboxforPM1:'(//input[@type="checkbox"])[2]',

  //creation with bgdeviation
  Drop_down4:'//kendo-dropdownlist[@textfield="strDDDesc"]/span/span[2]/span',
  BG_Deviation:'//kendo-list/ div // li[4]',
  New_Value1:'//kendo-numerictextbox[@name="txtNumeric"]/span/input',
  //approval
  CheckboxforBGD:'(//input[@type="checkbox"])[2]',
  Yes_ButtonforBGD:'//button[text()="Yes"]',
  OkforBGD:'//button[text()="Ok"]',
  Request_No:'//*[@id="ddlInvRegNo"]',
  select : '//*[@class="mat-option-text"]/*',
}}
