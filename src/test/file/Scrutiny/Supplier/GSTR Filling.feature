@Account_Payable  @Scrutiny
Feature: Finance Scrutiny Creation for Orders (ITR Filing Details Verified)
    
    Scenario: Scrutiny Creation for Order (ITR Filing Details Verified)
	
	    Given User can able to Eip40 Login Function supplier ITR Filing Details Verified
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number ITR Filing Details Verified in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier   
        And User can able to declared on Accounting Center Supplier in Advance search 
        And User can able to click on Advance search on search icon	
        And  User can able to Click on Filter Icon 
        And User can able to declared on Filter LR Number ITR Filing Details Verified from Purchase
        And User can able to declared on Filter Order type decoument from Purchase
        And User can able to Edit Scrutinize Material
        And User can verify on Vendor Compliance Trial for the EBR
        And User can able to Handled Popup ITR Filing Details Verified
        Then User can able to Sign out
    @ITR_Filing_Details_Verified
    Scenario: Scrutiny Creation for Order (ITR Filing Details Verified - Invoice Date Edit and Save)
    
        Given User can able to Eip40 Login Function supplier ITR Filing Details Verified
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number ITR Filing Details Verified in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier   
        And User can able to declared on Accounting Center Supplier in Advance search 
        And User can able to click on Advance search on search icon	
        And  User can able to Click on Filter Icon 
        And User can able to declared on Filter LR Number ITR Filing Details Verified from Purchase
        And User can able to declared on Filter Order type decoument from Purchase
        And User can able to Edit Scrutinize Material
        And User can verify on Vendor Compliance Trial for the EBR
        And User can able to Edit Invoice Date and Save ITR Filing Details Verified
        And User can able to Handled Popup ITR Filing Details Verified
        Then User can able to Sign out