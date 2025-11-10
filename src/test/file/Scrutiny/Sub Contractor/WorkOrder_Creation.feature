@WO_Scrutiny @Account_Payable @Scrutiny @WOD
Feature: Finance Scrutiny Creation for Work Order
    @View_
    Scenario: Scrutiny Process Trace for Work Order
 
        Given User can able to Eip40 Login Function for Sub Contractor
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Sub Contractor in Advance search       
        And User can able to selected on Invoice Registration Type to Sub Contractor    
        And User can able to declared on Accounting Center Sub Contractor in Advance search        
        And User can able to click on Advance search on search icon	
        And  User can able to Click on Filter Icon
        And User can able to declared on Filter LR Number Sub Contractor
        And User can able to declared on Filter Order type decoument
        And User can able to Edit Scrutinize Material
        And User can able to click on Process Trace 
        And User can able to get Document Process
        And User can able to close the page
	    Then User can able to Sign out
    
	 Scenario: Scrutiny Document Attachment for Work Order
 
        Given User can able to Eip40 Login Function for Sub Contractor
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Sub Contractor in Advance search       
        And User can able to selected on Invoice Registration Type to Sub Contractor    
        And User can able to declared on Accounting Center Sub Contractor in Advance search        
        And User can able to click on Advance search on search icon	
        And  User can able to Click on Filter Icon
        And User can able to declared on Filter LR Number Sub Contractor
        And User can able to declared on Filter Order type decoument
        And User can able to Edit Scrutinize Material
        And User can able to Document Attachment
        And User can able to close the page
        Then User can able to Sign out
     
	 Scenario: Scrutiny Edit to Invoice Number for Work Order
 
        Given User can able to Eip40 Login Function for Sub Contractor
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Sub Contractor in Advance search       
        And User can able to selected on Invoice Registration Type to Sub Contractor    
        And User can able to declared on Accounting Center Sub Contractor in Advance search        
        And User can able to click on Advance search on search icon	
        And  User can able to Click on Filter Icon
        And User can able to declared on Filter LR Number Sub Contractor
        And User can able to declared on Filter Order type decoument
        And User can able to Edit Scrutinize Material
        And User can verify on get Work Order No 
        And User can able to Invoice Number Edit from Scrutiny
        And User can able to Edit on Invoice Number from Scrutiny
        And User can able to Declared in Invoice Date from Edit
        And User can able to Save on After Edited Invoice Number
        And User can able to Verfiy on DataBase Validation from Invoice Number Sub Contractor
        And User can able to close the page
        Then User can able to Sign out
    
	Scenario: Scrutiny Creation for Work Order
	
        Given User can able to Eip40 Login Function for Sub Contractor
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Sub Contractor in Advance search       
        And User can able to selected on Invoice Registration Type to Sub Contractor    
        And User can able to declared on Accounting Center Sub Contractor in Advance search        
        And User can able to click on Advance search on search icon	
        And  User can able to Click on Filter Icon 
        And User can able to declared on Filter LR Number Sub Contractor
        And User can able to declared on Filter Order type decoument
        And User can able to Edit Scrutinize Material
        And User can verify on get Work Order No 
        And User can able to Submit Scrutinize
        And User can able to Handled Popup
        And User can able to Validation on Data Base DS Code
        And User can able to Validation on Table from Scrutiny
        Then User can able to Sign out
	
	
	
	