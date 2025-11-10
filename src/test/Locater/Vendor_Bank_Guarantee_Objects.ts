export default class Vendor_Bank_Guarantee_Objects {

    public static LoginPage = {
  
      Otheruser: '//a[text()="Other User"]',
      Username: '#username',
      Password: '#password-field',
      Loginbutton: '#login-submit',
      User_Name : '//*[@class="user_name"]',
      Time_User_Login: '//*[@class="currentdatetime"]'
  
    };

    public static signout = {

        Home : '//*[@class="fa fa-home"]',
        signout_dropdown : '//*[@id="profiledropdownbtn"]',
        signout : '//*[text()="Sign Out"]',
    
      };
  
    public static Navigation = {
  
      ClickMenu: '//*[@title="Access Based Menu"]',
      finance: '//*[text()="Finance"]',
      Accounts_Payable : '//*[text()="Accounts Payable"]',
      Vendor_Bank_Guarantee: '//*[text()="Vendor Bank Guarantee"]',
      Navigated : '//*[@class="breadcrumblinks"]',
      
    };

    public static Advance_Search = {

      Advance_Search : '(//*[@id="ibtnAdvSearch"])[1]',
      Document_No : '(//*[@id="txtCertificate"])[1]',
      search : '//*[@value="Search"]',
      Clear : '(//*[@title="clear"])[1]',
      Document : '//*[@id="ddlDocument"]',

    }

    public static Filter = {

      Filter_icon : '//*[@id="BtnOrderFilter"]',
      BG_Type : '(//*[@aria-label="BG Type Filter"])[2]',
    }

    public static Function = {

      For_Action : '//*[contains(text()," For Action ")]',
      Create : '//*[@id="ibtcreate"]',
      Vendor : '(//*[@id="ddlVendor"])[2]',
      Drop_down : '//*[@class="mat-option-text"]/*',
      Account_Center : '(//*[@id="ddlAcCentre"])',
      Same_to_Zonal_Branch : '//*[@class="mat-checkbox-inner-container"]',
      IFSC_Code : '(//*[@id="ddlIfsc"])[1]',
      Contact_person : '//*[@id="txtIssueContactPerson"]',
      Contact_Number : '//*[@id="numIssueContactNumber"]',
      Banker_Email : '//*[@id="txtIssBankerEmail"]',
      BG_Number : '(//*[@id="txtBGNo"])[2]',
      BG_Date_Calendar : '(//*[contains(@class,"k-i-calendar")])[1]',
      Today : '(//*[contains(@class,"k-today")])[2]',
      BG_Type : '//*[@id="ddlBGType"]',
      Currency : '//*[@id="ddlCurrency"]',
      BG_Value : '//*[@id="numBGValue"]',
      Valid_From : '(//*[contains(@class,"k-i-calendar")])[2]',
      Valid_Upto : '(//*[contains(@class,"k-i-calendar")])[3]',
      Future_Date : '//*[@ng-reflect-ng-class="k-weekend"]/*[@class="k-link"]',
      Claim_Upto : '(//*[contains(@class,"k-i-calendar")])[4]',
      Remarks : '//*[@id="txtRemarks"]',
      Add : '//*[@id="btnAdd"]',
      Submit : '//*[@id="btnSubmit"]',
      Ok : '(//*[contains(@class,"btn btn-primary")])[4]',
      Yes : '//*[text()="Yes"]',
      Alert_Box_Header : '//*[@class="mat-dialog-title text-center success"]',
      Alert_BG_Number : '(//tr[@class="ng-star-inserted" and @role="row"]//td[@kendogridcell and (@role="gridcell") and @aria-colindex="2"])[2]',
      Alert_Ok : '(//*[contains(@class,"btn-primary")])[3]',
      Header : ('(//*//h1)'),
      Details : '//*[@class="mat-dialog-content eip-messagebox-content"]//p',
      Zonal_Contact_Person : '//*[@id="txtZonalContactPerson"]',
      Zonal_Contact_Number : '//*[@id="numZonalContactNumber"]',
      Zonal_Bank_Mail_ID : '//*[@id="txtZnlBankerEmail"]',
      Zonal_IFSC_Code : '(//*[@class="ff-18 ff-3 eip-mt-5"])[2]',
      Zonal_Bank_Address : '(//*[@class="sub-title Bank-Address-Popup"])[2]',
      Close : '(//*[@title="Close"])[3]',
      Acknowledge : '//*[text()="Acknowledge"]',
      Format_Verification : '//*[text()="Verification"]',
      Scrutiny : '//*[text()="Scrutiny"]',
      Extension_letter_Generation : '//*[text()="Extension letter Generation"]',
      Check_Box : '//*[@class="k-checkbox"]',
      Rejection_Check_Box : '(//*[@type="checkbox"])[2]',
      Format_Verification_Remarks : '(//*[@type="text"])[8]',
      Verified : '(//*[@type="checkbox"])[1]',
      Roll : '(//*[contains(@class,"eip-link")]/*)[1]',
      Linking_Order_Number_Roll : '(//*[contains(@class,"eip-link")])[1]',
      Approved : '//*[@id="Approve"]',
      Cancel : '//*[@id="Cancel"]',
      Okiee_Button : '//*[text()="Ok"]',
      Bank : '//*[@class="fa fa-university ng-star-inserted"]',
      New_Referance_No : '(//*[@id="txtRefNo"])[2]',
      Confrimation_Date : '//*[@class="k-icon k-i-calendar"]', 
      Bank_Confirmation_Remarks : '(//*[@id="txtBankerRemarks"])[2]', 
      Extension_letter_Generation_Close : '(//*[@title="Close"])[2]',
      Amendment : '//*[text() ="Amendment"]',
      Edit : '//*[@id="edit"]',
      Amendment_Valid_Upto : '(//*[contains(@class,"k-i-calendar")])[1]',
      Amendment_Claim_Upto : '(//*[contains(@class,"k-i-calendar")])[2]',
      Amendment_Bank_Confirm_Date : '(//*[contains(@class,"k-i-calendar")])[3]',
      Reference_Number : '(//*[@id="txtRefNo"])[2]',
      Amendment_Remarks : '(//*[@id="txtRemarks"])[2]',
      Order : '//*[text()="Order"]',
      Order_against_create : '//*[@id="OrderCreate"]',
      Order_against_add : '(//*[@id="btnAdd"])[2]',
      Link_Icon : '//*[@id="Linking"]',
      BGR_Number : '//*[@id="ddlAutoCompleteBGR"]',
      Link_Add : '//*[@id="link-add"]',
      Link_Submit : '//*[@id="lblSubmit"]',
      Utilize : '//*[@id="numUtilizeNowValue"]',
      Req_BG_type_Clear : '(//*[@title="clear"])[3]',
      Requried_BG_Type : '//*[@id="ddlOrderBGType"]',
      Rejection_Reason : '//*[@id="lstmsgbox"]',
      Rejection_Remarks : '//*[@ng-reflect-placeholder="Remarks"]',
      PrintApprovername :("//*[contains(@class,'mat-dialog-content')]/p"),

    };

}