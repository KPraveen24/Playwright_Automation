export default class VFS_Objects {  

    public static LoginPage = {
  
        Otheruser: '//a[text()="Other User"]',
        Username: '#username',
        Password: '#password-field',
        Loginbutton: '#login-submit',
        User_Name : '//*[@class="user_name"]',
        EIP : ('//*[contains(@class,"logo-title")]'),
        Time_User_Login: '//*[@class="currentdatetime"]'
    
      }

    public static Navigation ={

        Treasury : "//*[@title='Treasury']",
        VFS : "//*[@title='Vendor Finance']",
    }

    public static Advance_Search = {

        Advance_search_icon : '//*[@id="imgAdvanceFilter"]',
        Advance_search_order_type : '//*[@id="DocType"]',
        Drop_Down_select : '//*[@class="mat-option-text"]/*',
        Advance_search_order_number : '//*[@id="txtDocumentNo"]',
        search_icon : '//*[@id="btnSearch"]',

    }

    public static Function = {

        For_Action : ("#tabForAction"),
        Unhold : ("//*[contains(text(),'Unhold')]"),
        LinkOrder : ("(//*[contains(@title,'Link Order')])[1]"),
        Order_Button : ("(//*[contains(@id,'tglitemOrder-button')])"),
        MouseOver :'(//*[@role="gridcell"])[4]',
        VFS_MouseOver : '(//*[@id="vfsLinkComponentRowClick"])[1]',
        SelectBank : ("#radio-2"),
        SelectBank1 : ("#radio-1"),
        submit : ("#btnSubmit"),
        Filter : ("//*[@id='vfsGridComponentFilter']"),
        Filter_Hold : ("(//*[contains(@aria-label,'Hold Status Filter')])[2]"),
        Filter_No : ("(//*[contains(@aria-label,'Order No Filter')])[2]"),
        Bank_Name : ("(//*[@id='vfsCreateSpanIssue'])[3]"),
        Yes : ("//*[text()='Yes']"),
        Yes_Button : ("(//*[contains(@class,'btn-primary')])"),
        Ok : ("(//*[contains(@class,'btn-primary')])[2]"),
        Popup_Ok : ("(//*[contains(text(),'Ok')])"),
        Header : ("(//*[contains(@class,'eip-messagebox-content')]/*)[1]"),
        A_Filter : ("//*[contains(@title,'Filter')]"),
        A_F_No : ("(//*[contains(@class,'k-input-md')])[2]"),
        A_F_No_Mouseover : ("(//*[contains(@class,'singleLineColumns')])[2]/*[1]"),
        VFS : ("//*[@id='tglItemVFS-button']/*"),
        Select_VFS_Link : ("(//*[@type='checkbox'])[2]"),
        Fliter_status_Lock : ("(//*[contains(@aria-label,'Lock Status')])[2]"),
        Approve : ("(//*[contains(@class,'fa-check-circle')])[2]"),
        Rejected : ("(//*[contains(@title,'Reject')])[1]"),
        cancel : ("#vfsLinkComponentClassCancel"),
        Edit : ("#vfsLinkComponentPencil"),
        Text : ("#vfsLinkComponentText"),
        Amount : ("//*[@title='Amount']"),
        Delink : ("(//*[@id='vfsGridSteppereipHyphenLink'])[2]"),
        Export_to_Bank : ("(//*[contains(text(),'VFS Export To Bank')])"),
        Acceptance : ("(//*[contains(text(),'VFS Acceptance By Bank')])"),
        DueDate : ("(//*[contains(@class,'k-i-calendar')])[4]"),
        Accep_DueDate : ("(//*[contains(@class,'k-i-calendar')])[4]/parent::*"),
        Export : ("(//*[contains(@title,'Export')])[2]"),
        Today : ("(//*[contains(@class,'k-today')])[1]"),
        Acceptancetobank : ("(//*[contains(@class,'k-today')])[1]"),
        Remark : ("(//*[@id='remarks'])[1]"),
        Home_Icon : ("(//*[contains(@class,'fa-home')])"),
        Bank : ("#VfsTabSelectionVFSBank"),
        Requesttag : ("#tglRequest"),
        Bank_Name_Create : ("(//*[contains(@id,'ddlBankName')])"),
        Branch_Name : ("(//*[contains(@id,'ddlbranchName')])"),
        Payee_Name : ("(//*[contains(@name,'eiptext')])[1]"),
        AC_No : ("(//*[contains(@name,'eiptext')])[2]"),
        currency : ("(//*[contains(@id,'txtcurrency')])"),
        orignial_Amount : ("(//*[contains(@id,'txtOL')])"),
        Add : ("(//*[contains(@id,'btnAdd')])"),
        Selected_DropDown : ("//*[@class='mat-option-text']/*"),
        All : ("(//*[contains(@id,'tabAll')])"),
        All_link : ("(//*[contains(@id,'vfsGridSteppereipHyphenLink')])[1]"),
        All_delink : ("(//*[contains(@id,'vfsGridSteppereipHyphenLink')])[2]"),
        All_export_Bank : ("(//*[contains(text(),'VFS Export To Bank')])"),
        All_Acceptance : ("(//*[contains(text(),'VFS Acceptance By Bank')])"),
        All_Work_Trace : ("(//*[contains(@class,'fa-binoculars')])[1]"),
        WorkFlow_Trace : ("(//*[contains(@class,'trace-destination')])"),
        All_Document_Attachment : ("(//*[contains(@class,'fa-attachment-viewer')])[1]"),
        No_records_available : ("//*[contains(text(),' No records available')]"),
        GenaralorBank : ("//*[contains(@value,'Bank')]/*/*"),
        SelectBank_ExporttoBank : ("//*[contains(@id,'aclBank')]"),
        Bank_Format : ("//*[@class='k-link']/*[1]"),
        PopUp_Header : ("(//eiptoastalert[starts-with(@class,'ng-star-inserted')]/*)[1]/*[2]"),
        Popup_Details : ("(//eiptoastalert[starts-with(@class,'ng-star-inserted')]/*)[1]/*[3]"),
        Popup_Close : ("(//eiptoastalert[starts-with(@class,'ng-star-inserted')]/*)[1]/*[1]"),
        Report : ("#tabReport"),
        Report_Currency : ("#aclCurrency"),
        Report_Bank : ("(//*[@type='text'])[2]"),
        Report_Date : ("(//*[contains(@class,'k-input')])[1]"),
        go : ("(//*[contains(@title,'Go')])[1]"),
        Repor_View : ("(//tr)[3]/*/*/*"),
        Repor_View_Header : ("//th//*[contains(@class,'ng-star-inserted')][1]"),
        Selected : ("//*[@class='mat-option-text']/*"),
        IC : ("//*[text()='IC']"),
        Lock_status_Yes : ("(//*[@id='vfsExportToBankOpenClosePopUp'])[1]"),
        status_fIlter : ("(//*[contains(@aria-label,'Status')])[2]"),
        List_Record : ("(//*[@role='combobox'])[5]"),
        Advance_Search : ("//*[contains(@title,'Advance Search')]"),
        AD_clear : ("(//*[@title='clear'])[1]"),
        AD_OrderType : ("(//*[@id='DocType'])[1]"),
        AD_Search : ("(//*[@id='btnSearch'])[1]"),
        Close : '//*[@title="close"]',

    }

    }