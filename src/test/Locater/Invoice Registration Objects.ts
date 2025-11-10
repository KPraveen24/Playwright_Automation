export default class Invoice_Registration_Objects {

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
      Invoice_Registration: '//*[text()="Invoice Registration"]',
      Navigated : '//*[@class="breadcrumblinks"]',
    };

    public static Skip = {

        Next : '//*[text()="Next"]',
        Done : '//*[text()="Done"]',
        Yes : '//*[@value="Yes"]'
    };

    public static Advance_Search = {

        Document_clear : '(//*[@title="clear"])[1]',
        Document : '(//*[@id="ddlBRDocument"])[1]',
        Drop_down_select : '(//*[@class="mat-option-text"]/*)[1]',
        Document_No : '(//*[@id="txtCertificate"])',
        Job : '(//*[@id="ddlJobList"])',
        Vendor : '(//*[@id="ddlVendorList"])',
        search: '(//*[@id="btnAdd"])',
        Close : '(//*[@id="btnClose"])',
        Document_Type : '(//*[@id="ddlBRDocument1"])',
    
      };

    public static Alert = {

        Header : '//h1',
        Details : '(//*//p)[3]',
        ok : '//*[text()="Ok"]',
        Yes : '//*[text()="Yes"]',

        };

    public static listing = {
       
        Order_No : '(//*[@class="eip-link"])[1]',
        MRN_Bill_Count : '(//*[contains (@class,"eip-link ")])[1]',
        Invoice_Reg_count : '(//*[contains (@class,"eip-link ")])[2]',
        
        };
    
    public static Function = {

        Check_box : '(//*[@type="checkbox"])[2]',
        Mouse_Over : '(//*[contains (@class,"k-touch-action-auto")]/app-acp-src-doc-view-label)[1]',
        Mouse_Over_Invoice_Number : '(//*[@class="eip-link ng-star-inserted"])[1]',
        Create : '(//*[@title="Create"])[1]',
        Payment_Terms : '(//*[@class="mat-radio-label-content"])',
        Edit : '(//*[@id="edit"])[1]',
        Edit_View : '(//*[@id="edit"])[2]',
        Cancel :'(//*[@id="Cancel"])[1]',
        Source_tax : '//*[@id = "txtSourceTaxNo"]',
        Destination_Tax : '//*[@id = "txtDestinationTaxNo"]',
        Type : '//*[@id = "ddlDetailType"]',
        Vendor_Invoice_No : '//*[@id = "txtInvoiceNo"]',
        Vendor_Invoice_Date : '//*[@class="k-widget k-dateinput"]',
        Vendor_Invoice_Calendar : '//*[contains(@class,"k-i-calendar")]',
        Vendor_Invoice_Date_Calendar : '//*[contains(@class,"k-i-calendar")]',
        Calendar_today : '(//*[contains(@class,"k-today")])[1]',
        Invoice_Amount : '//*[@id = "numInvAmt"]',
        Invoice_Total_Amount : '//*[@id = "numInvTotal"]',
        Attachments_Icon : '(//*[@class="mat-tab-label-content"]/parent::div[@role="tab"])[7]',
        Document_No : '(//tr//td[@role="gridcell"]/input)[1]',
        Attachment_Doc_no :'(//tr//td[@role="gridcell"]/input)[2]',
        Attachment_Date : '(//*[contains(@class,"k-i-calendar")])[2]',
        Attachment_Date_selected : '(//*[@class="k-widget k-dateinput"])[2]',
        Submit : '//*[@id="btnSubmit"]',
        Header : '//*[@id="fsi-alert-title"]',
        Details : '//*[@id="fsi-alert-refno"]',
        Remarks : '//*[@id="txtMsg"]',
        Ok : '//*[@value="Ok"]',
        creation : '//*[@title="Create"]',
        Grid_Roll : '(//*[contains(@class,"k-touch-action-auto")])[6]',
        Delete : '//*[@title="Delete"]',
        Base_Amount : '//*[text()="Basic Amount"]/ancestor::tr/*[2]/*/*/input',
        Save_Draft : '(//*[@id="btnSaveDraft"])',
        Attachment_Details : '(//*[@class="mat-radio-label-content"])[1]',
        Document_Attachment_View : '(//*[@title="Document View"])[1]',
        Roll : '(//*[@role="gridcell"])[6]',
        Document_Attachment_Ok : '//*[text()="Ok"]',
        Document_attachment_close : '//*[@title="close"]',
        All_Tab : '(//*[contains(text()," All ")])[1]', 
        Inprogress_Tab : '(//*[contains(text()," In Progress ")])[1]', 
        Disbursed_Tab : '(//*[contains(text()," Disbursed ")])[1]',
        Invoice_Registration_View : '(//*[contains(@class,"eip-link ng-star-inserted")])[1]',
        Action_Trace : '//*[text()="Action Trace"]',
        View_close : '//*[@title="Close"]',
        Document_Type_Popup : '//*[@class="mat-dialog-content eip-messagebox-content"]/*',
        Invoice_Reg_Number : '//*[@id="fsi-alert-refno"]',
        Ref_Date : '(//*[contains(@class,"k-i-calendar")])[2]',
        Ref_Date_isenable : '//*[@ng-reflect--is-date-disabled="true"]',    
        
        };
}