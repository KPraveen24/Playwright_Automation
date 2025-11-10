
export default class AcknowledgementObjects {

  public static LoginPage = {

    Otheruser: '//a[text()="Other User"]',
    Username: '#username',
    Password: '#password-field',
    Loginbutton: '#login-submit',
    User_Name : '//*[@class="user_name"]',
    Time_User_Login: '//*[@class="currentdatetime"]',
    EIP : ('//*[contains(@class,"logo-title")]'),

  };

  public static Navigation = {

    ClickMenu: '//*[@title="Access Based Menu"]',
    finance: '//*[text()="Finance"]',
    Accounts_Payable : '//*[text()="Accounts Payable"]',
    Invoice_process: '//*[text()="Invoice Process"]',
    Acknowledgement : '//*[text()="Acknowledgement"]',
    Navigated : '//*[@class="breadcrumblinks"]',

  };

  public static Advance_Search = {

    Document_clear : '(//*[@title="clear"])[1]',
    Document : '(//*[@id="ddlBRDocument"])',
    Drop_down_select : '(//*[@class="mat-option-text"]/*)[1]',
    Document_No : '(//*[@id="txtCertificate"])',
    search: '(//*[@id="btnAdd"])',
    Advance_Searc_icon : '(//*[@title="Advance Search"])[1]',
    INvoice_Reg_Type : '(//*[@id="ddlBRDocument2"])',
    select : '(//*[@class="mat-option-text"]/*)[1]',

  };

  public static Function = {

    Invoice_Number: '(//*[@id="accountsPayableId42"])',
    Order_Number: '(//*[@class="eip-link"])',
    Vendor_Invoice_no : '(//td//*[@class="ng-star-inserted"])[2]',
    vendor_Invoice_date : '(//td[@role="gridcell"])[8]',
    Inward_no : '(//*[@class="k-input"])[3]',
    Acknowledge : '(//*[@title="Acknowledge"])[1]',
    Yes : '//*[text()="Yes"]',
    Header : '//*//h1',
    Details : '(//*//p)[3]',
    ok : '//*[text()="Ok"]',
    selectcheckbox : '(//*[@class="k-checkbox ng-star-inserted"])[1]',
    close : '(//*[@class="fa fa-times-circle pull-right close-icon"])',
    Acknowledge_icon :'//*[text()=" Acknowledgement "]',
    Document_View : '(//*[@title="Document View"])[1]',
    close_Document_view : '//*[@title="close"]',

  };

  public static Invoice_View = {

    Invoice_No_click : '(//*[@class="eip-link ng-star-inserted"])[1]',
    vendor_details : '(//*[@class="eip-ml-5"])',
    Order_details : '(//*[@class="eip-ml-10 view-data"])',
    Registration_details : '(//*[@class="view-data"])[7]',
    Accounting_center : '(//*[@class="view-label"])[1]',
    Job_Details : '(//*[@class="view-label"])[2]',
    Order_Date : '(//*[@class="view-label"])[3]',
    Currency : '(//*[@class="view-label"])[4]',
    Order_Amount : '(//*[@class="view-label"])[5]',
    Delivery_End_Date : '(//*[@class="view-label"])[6]',
    Passed_Invoice_Amount : '(//*[@class="view-label"])[9]',
    Eligible_Amount : '(//*[@class="view-label"])[10]',
    Invoice_Amount : '(//*[@class="view-label"])[11]',
    Advance_Adjusted : '(//*[@class="view-label"])[12]',
    Deduction_Amount : '(//*[@class="view-label"])[13]',
    Paid_Amount : '(//*[@class="view-label"])[14]',
    Balance_Amount : '(//*[@class="view-label"])[15]',
    Unadjusted_General_Payment : '(//*[@class="view-label"])[16]',
    Adjusted_General_Payment: '(//*[@class="view-label"])[17]',
    Received_Amount : '(//*[@class="view-label"])[18]',
    Hold_Amount : '(//*[@class="view-label"])[19]',
    Registration_Amount : '(//*[@class="view-label"])[20]',
    Registration_Date : '(//*[@class="view-label"])[21]',
    Due_Date : '(//*[@class="view-label"])[22]',
    Is_Hold : '(//*[@class="view-label"])[23]',
    Is_VAJ_Inprogress : '(//*[@class="view-label"])[24]',
    Order_Number : '//*[@class="eip-link"]',
    Invoice_Reg_No : '(//*[@class="view-label custom-word-wrap"])[2]',
    Payment_Info_icon : '//*[@id="imgDetail"]',
    Payment_details : '//*[@id="lblDet"]/*',
    payment_page_close : '(//*[@title="Close"])[2]',
    Invoice_No_Header : '(//*[@role="columnheader"])[2]',
    Invoice_No : '(//*[@role="gridcell"])[2]',
    Invoice_Details_Amount_Header : '(//*[@role="columnheader"])[3]/*[1]',
    Invoice_Details_Amount :'(//*[starts-with(@class,"custom-column")]/*)[1]',
    Invoice_Details_Date_Header : '(//*[@role="columnheader"])[4]',
    Invoice_Details_Date : '(//*[@role="gridcell"])[4]',
    Invoice_Details_Source_Tax_Reg_Header : '(//*[@role="columnheader"])[5]',
    Invoice_Details_Source :'(//*[@role="gridcell"])[5]',
    Invoice_Details_Destination_Header : '(//*[@role="columnheader"])[6]',
    Invoice_Details_Destnation :'(//*[@role="gridcell"])[6]',
    Invoice_Details_Pan_Header : '(//*[@role="columnheader"])[7]',
    Invoice_Details_Pan : '(//*[@role="gridcell"])[7]',
    Invoice_Details_IT_File : '(//*[@role="gridcell"])[8]',
    Invoice_Details_E_Invoice :'(//*[@role="gridcell"])[9]',
    Invoice_Details_Digitally :'(//*[@role="gridcell"])[10]',
    Bill_Details : '(//*[starts-with(@class,"title-container")])[5]',
    Rate_component_Details :'(//*[starts-with(@class,"title-container")])[6]',
    Deducation_Details :'(//*[starts-with(@class,"title-container")])[7]',
    Action_Trance : '(//*[starts-with(@class,"title-container")])[8]',
    Tag_Details : '(//*[starts-with(@class,"title-container")])[9]',
  }

  public static Order_view = {

    Order_No : '(//*[@class="eip-link"])[1]',
    Expand_All : '//*[@id="iheadTitle"]',
    Workflow : '//*[@id="lblConsigneeLink"]',
    Work_Order_Flow : '(//*[@id="lblRequestDetails"])[2]',
    Work_Order_Essentials : '//*[@id="lblWorkOrderEssentials"]',
    Item_details : '(//*[@id="lblItemDetails"])[1]',
    Payment_details : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[5]',
    BG_Details : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[6]',
    stages : '(//*[@id="lblItemDetails"])[2]',
    Other_Terms : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[8]',
    Special_terms_Qualification : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[9]',
    Standard_Deduction_Details : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[10]',
    TAX_Details : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[11]',
    Additional_Details : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[12]',
    Material_Link :'(//*[starts-with(@class,"mat-expansion-panel-header-title")])[13]',
    Asset_Link : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[14]',
    Tax_Registration_Details : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[15]',
    Request_Essentials_Deductions : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[16]',
    Order_page_close : '(//*[@title="Close"])[2]',

    // PO View

    Process_Flow : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[1]',
    PO_Details : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[2]',
    Material_List : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[3]',
    Payment_Terms : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[4]',
    Liquidity_Damage : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[5]',
    Other_Cost : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[6]',
    Defect_Liability_Period : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[7]',
    Additional_Terms_Conditions : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[8]',
    Tax_Details : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[9]',
    Shipment_Details : '(//*[starts-with(@class,"mat-expansion-panel-header-title")])[10]',
    Trade_Details :'(//*[starts-with(@class,"mat-expansion-panel-header-title")])[11]', 
    Essential_Details:'(//*[starts-with(@class,"mat-expansion-panel-header-title")])[12]',

  }


  public static signout = {

    Home : '//*[@class="fa fa-home"]',
    signout_dropdown : '//*[@id="profiledropdownbtn"]',
    signout : '//*[text()="Sign Out"]',

  };


  }
