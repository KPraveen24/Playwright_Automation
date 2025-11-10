export default class Direct_Purchase_Objects {  

    public static LoginPage = {
  
        Otheruser: '//a[text()="Other User"]',
        Username: '#username',
        Password: '#password-field',
        Loginbutton: '#login-submit',
        User_Name : '//*[@class="user_name"]',
        EIP : ('//*[contains(@class,"logo-title")]'),
        Time_User_Login: '//*[@class="currentdatetime"]'
    
      };

    public static Navigation ={

        menu: "//a[@title='Access Based Menu']",
        scm: "(//*[contains(@class,'mat-menu-item')])[9]/*[1]",
        warehouse: "//*[contains(@title,'Warehouse')]",
        materialReceiptNote: "//*[contains(@title,'Material Receipt Note')]",

    } 
    
    public static Function = {

        create: "//*[@id='ibtAdd']",
        directPurchase: "//*[text()='Direct Purchase']",
        job: "//*[@id='lblJob']",
        required: "//*[@id='lblRequiredFor']",
        select: "(//*[@class='mat-option-text']/*)[1]",
        Select_hSn : "(//*[@class='mat-option-text']/*/*)[1]",
        vendorCard: "(//*[contains(@class,'cart-cursor-pointer')])[1]",
        vendorSearchInput: "(//*[contains(@name,'search')])",
        cardSearch: "(//*[contains(text(),'Search')])[2]",
        selectCard: "(//*[contains(@class,'k-checkbox')])[2]",
        card: "(//*[contains(@class,'cart-cursor-pointer')])[2]",
        category: "(//*[contains(@id,'lstServiceCategory')])[2]",
        group: "(//*[contains(@id,'multi-select-input-')])[2]",
        chooseItem: "(//*[contains(@id,'leftSearchText')])",
        selectedItem: "(//*[@class='mat-list-text'])[1]",
        ok: "(//*[contains(text(),'OK')])[1]",
        popupOk: "(//*[contains(@class,'btn-sm cursor-pointer')])[1]",
        post: "(//*[contains(text(),'Post')])[1]",
        mrnQty: "(//*[contains(@role,'spinbutton')])[2]",
        rate: "(//*[contains(@role,'spinbutton')])[3]",
        costPackage: "(//*[contains(@id,'lstCostPackage')])[1]",
        wbs: "(//*[contains(@id,'lstWbsData')])[1]",
        hsn: "(//*[contains(@id,'hsnCode')])[1]",
        billNumber: "(//*[contains(@data-placeholder,'Bill/DC Number')])[1]",
        billCalendar: "(//*[contains(@class,'k-i-calendar')])[1]",
        billCalendarDate: "(//*[contains(@class,'k-today')])[1]",
        batchNumber: "(//*[contains(@data-placeholder,'Batch Number')])[1]",
        submit: "(//*[contains(text(),'Submit')])[1]",
        body: "(//*[contains(@class,'eip-messagebox-content')]/*)[1]",
        header: "//h1/*",
        filterIconA: '//*[@title="Filter"]',
        fAdNo: "(//*[contains(@class,'k-textbox k-input k-input-md')])[2]",
        approveDocument: "(//*[contains(@title,'Approve')])",
        approveDocumentView: "((//*[contains(@role,'gridcell')])[2]/*/*)[1]",
        workBenchHeader: "(//*[contains(@class,'mat-dialog-title')])[3]/*",
        workBenchOkButton: "(//*[contains(text(),'Ok')])",
        popupCloseButton: "(//*[contains(@title,'lose')])[2]",
        yesButton: "(//*[contains(@class,'btn-primary')])[3]",
        tax: "(//*[contains(@class,'k-state-disabled')]/*)[7]",
        totalValue: "(//*[contains(@class,'k-state-disabled')]/*)[8]",
      
    }

    }