export default class payment_HoldandRelease_Objects {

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
        Hold_And_Release : '//*[text()="Payment - Hold & Release"]',
        Navigated : '//*[@class="breadcrumblinks"]',  
      };

      public static Creation = {
        
        create_icon : '//*[@id="ibtcreate"]',
        HDR_Document : '//*[text()="HDR - Document"]',
        HDR_Job :'//*[text()="HDR - Job"]',
        HDR_Releaseable_Deductions :'//*[text()="HDR - Releasable Deductions"]',
        HDR_Vendor : '//*[text()="HDR - Vendor"]',
        Cart_Vendor : '//*[@data-placeholder=" Vendor"]',
        Cart_Job : '//*[@data-placeholder=" Job"]',
        cart_currency : '//*[@data-placeholder="Currency"]',
        Cart_Document_Type : '//*[@data-placeholder="Document Type"]',
        Selected : '(//*[@class="mat-option-text"]/*)[1]',
        Cart_Document_No : '//*[@data-placeholder="Document No"]',
        Cart_search : '(//*[@value="Search"])[2]',
        Cart_select_document : '//*[@class="mat-list-text"]',
        Cart_Post : '(//*[text()="Post"])[2]',
        Remark : '(//td//*[@type="text"])[1]',
        submit : '//*[@value="Submit"]',
        save_draft : '//*[@value="Save Draft"]',
        Yes : '//*[text()="Yes"]',
        Header :'//h1',
        Body : '//*[contains(@class,"eip-messagebox-content")]/P',
        Ok : '//*[@value="Ok"]',
        Information : '(//*[contains (@class,"mat-dialog-title")])',
        Information_Details : '//*[@class="mat-button-toggle-label-content"]',
        close : '//*[@title="Close"]',
        Rejection : '(//*[@id="Reject"])[2]',
        Rejection_Remarks : '//*[@placeholder="Remarks"]',
        Edit : '(//*[@id="Edit"])[1]',
        Save : '//*[@id="Save"]',
        cancel : '(//*[@id="cancel"])[1]',
        Trace : '(//*[@title="Workflow Trace"])[1]',
        InProgress : '//*[text()=" In Progress "]',
        Switch : '//*[@class="k-switch-handle"]',

      };

      public static Document_attachment = {

        Attachment_Icon : '(//*[@class="fa fa-paperclip"])[2]',
        Attachment_Icon_Job : '(//*[@class="fa fa-paperclip"])[1]',
        Input : '(//*[@name="files" or dir="ltr"])[2]',
        Document_type : '(//*[starts-with(@class, "mat-select-value")] /parent:: div)[1]',
        select_document_type : '(//*[@class="mat-option-text"])',
        Upload :'//button[text()="Upload Documents"]',
        Ok : '(//*[contains(@class,"cursor-pointer")])[2]',
        Document_Attachment_View : '(//*[@title="DocumentViewer"])[1]',
        Document_Attachment_Ok : '//*[text()="Ok"]',
        Document_attachment_close : '//*[@title="close"]',

      };

      public static Advance_search = {

        Request_Number : '//*[@id="ddlVPHNo"]',
        Search : '(//*[@id="btnSearch"])[2]',
        check_Box : '(//*[@type="checkbox"])[2]/parent::*',
        Approval : '(//*[@id="Approve"])[2]',
        Roll : '(//*[@role="gridcell"])[6]',
        Ok : '//*[text()="Ok"]',
        Request_Type : '(//*[@type="text"])[1]',
        Category_clear : '(//*[@title="clear"])[1]',
        Vendor : '//*[text()="HDR - Vendor"]',
        Job : '//*[text()="HDR - Job"]',
        Releasable_Deducation : '//*[text()="HDR - Releasable Deductions"]',
        All_Tab : '(//*[@class="mat-tab-label-content"])[4]',
    
      }

      public static Releasable_Deductions = {

        Hold_Type : '(//*[@class="k-input"])[3]',
        Select_Drop_Down : '//*[@role="option"]',
        Hold_Value : '(//*[@role="spinbutton"])[2]',
        Request_No : '//*[@id="ddlVPHNo"]',
        clear : '(//*[@title="clear"])[1]',
        clear_Approve : '(//*[@title="clear"])[2]',
        Category : '//*[@id="lstCategory"]',
        clear_All_Tab_Document : '(//*[@title="clear"])[2]',
        submit : '//*[text()="Submit"]',
        Release : '(//*[@Id="ReleaseOther"])',
        Mouse_Hover : '(//*[@class="ng-star-inserted"]/parent::td)[5]',
        Info_Icon_Releasable_Deduction : '(//*[@kendopopupid="clusterPopUpId"])[1]',
        Releasable_Deductions_Header : '//*[@id="accountsPayableId121"]/div/div/div/table/thead/tr/th',
        Releasable_Deductions_Details : '//*[@id="accountsPayableId121"]/div/kendo-grid-list/div/div[1]/table/tbody/tr/td',
        Remark : '(//*[@type="text"])/parent::td/*',
        No_Record : '//*[@class="k-grid-norecords ng-star-inserted"]/*',
        Navigation_Workbench : '(//*[@class="fitrigger"])[1]',
        Workbench : '//*[@title="Workbench"]',
        Release_Amount : '(//*[@class="k-numeric-wrap"]/*)[2]',
        
      }

      public static Workbench ={

        FAS : '//*[text()=" FAS  "]',
        HRJ : '//*[contains(text()," HRJ")]',
        Filter : '//*[@title="Filter"]',
        Document_No : '//*[@aria-label="Document No. Filter"]/*/*/input',
        Roll : '(//*[@class="eip-link ng-star-inserted"])[1]',
        Approval : '(//*[@title="Approve"])',
        Rejected : '(//*[@title="Reject"])',
        Ok : '(//*[@type="submit"])[3]',

      }

}
