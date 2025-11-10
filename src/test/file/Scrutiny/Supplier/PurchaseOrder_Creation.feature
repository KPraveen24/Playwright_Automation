@Account_Payable @POD_Scrutiny @Scrutiny
Feature: Finance Scrutiny Creation for Purchase Order
    
    Scenario: Scrutiny Landing Page Process Trace for Purchase Order
 
 	    Given User can able to Eip40 Login Function supplier
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Supplier in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier   
        And User can able to declared on Accounting Center Supplier in Advance search 
        And User can able to click on Advance search on search icon	 
        And  User can able to Click on Filter Icon
        And User can able to declared on Filter LR Number from Purchase
        And User can able to declared on Filter Order type decoument from Purchase
        And User can able to click on Landing Process Trace 
        And User can able to get Document Process
        Then User can able to Sign out
	
	Scenario: Scrutiny Landing Page Document Attachment  for Purchase Order
 
 	    Given User can able to Eip40 Login Function supplier
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Supplier in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier   
        And User can able to declared on Accounting Center Supplier in Advance search 
        And User can able to click on Advance search on search icon	
        And  User can able to Click on Filter Icon
        And User can able to declared on Filter LR Number from Purchase
        And User can able to declared on Filter Order type decoument from Purchase
        And User can able to Landing Document Attachment
        And User can able to close the page
        Then User can able to Sign out
    
	Scenario: Scrutiny Edit to Invoice Number for Purchase Order
 
 	    Given User can able to Eip40 Login Function supplier
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Supplier in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier   
        And User can able to declared on Accounting Center Supplier in Advance search 
        And User can able to click on Advance search on search icon	
        And  User can able to Click on Filter Icon
        And User can able to declared on Filter LR Number from Purchase
        And User can able to declared on Filter Order type decoument from Purchase
        And User can able to Edit Scrutinize Material
        And User can verify on get Work Order No 
        And User can able to Invoice Number Edit from Scrutiny
        And User can able to Edit on Invoice Number from Scrutiny
        And User can able to Declared in Invoice Date from Edit
        And User can able to Save on After Edited Invoice Number        
        And User can able to close the page
        And User can able to Verfiy on DataBase Validation from Invoice Number Purchase Order
        Then User can able to Sign out
	
    Scenario: Scrutiny Creation for Purchase Order (Execution)
	
	    Given User can able to Eip40 Login Function supplier
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Supplier in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier   
        And User can able to declared on Accounting Center Supplier in Advance search 
        And User can able to click on Advance search on search icon	
        And  User can able to Click on Filter Icon 
        And User can able to declared on Filter LR Number from Purchase
        And User can able to declared on Filter Order type decoument from Purchase
        And User can able to Edit Scrutinize Material
        And User can verify on get Work Order No 
        And User can able to Submit Scrutinize
        And User can able to Handled Popup
        And User can able to Validation on Data Base DS Code
        And User can able to Validation on Table from Scrutiny
        Then User can able to Sign out
    
    Scenario: Scrutiny Creation for Purchase Order (Advance)
	
	    Given User can able to Eip40 Login Function supplier - Advance 
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Supplier in Advance search - Advance      
        And User can able to selected on Invoice Registration Type to Supplier   
        And User can able to declared on Accounting Center Supplier - Advance in Advance search 
        And User can able to click on Advance search on search icon	
        And  User can able to Click on Filter Icon 
        And User can able to declared on Filter LR Number from Purchase Supplier - Advance
        And User can able to declared on Filter Order type decoument from Purchase
        And User can able to Edit Scrutinize Material
        And User can verify on get Work Order No 
        And User can able to Submit Scrutinize
        And User can able to Handled Popup
        And User can able to Validation on Data Base DS Code
        And User can able to Validation on Table from Scrutiny
        Then User can able to Sign out
    @POD
    Scenario: Scrutiny Creation for Purchase Order (Installation and commissioning)
	
	    Given User can able to Eip40 Login Function supplier - Installation 
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Supplier in Advance search - Installation      
        And User can able to selected on Invoice Registration Type to Supplier   
        And User can able to declared on Accounting Center Supplier - Installation in Advance search 
        And User can able to click on Advance search on search icon	
        And  User can able to Click on Filter Icon 
        And User can able to declared on Filter LR Number from Purchase Supplier - Installation
        And User can able to declared on Filter Order type decoument from Purchase
        And User can able to Edit Scrutinize Material
        And User can verify on get Work Order No 
        And User can able to Submit Scrutinize
        And User can able to Handled Popup
        And User can able to Validation on Data Base DS Code
        And User can able to Validation on Table from Scrutiny
        Then User can able to Sign out