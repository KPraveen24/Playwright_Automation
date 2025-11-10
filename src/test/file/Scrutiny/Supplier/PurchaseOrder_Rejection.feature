@Account_Payable @Scrutiny @POD_Reject   
Feature: Finance Scrutiny Rejected for pruchase Order
    
    Scenario: Scrutiny Rejected for pruchase Order 
	
	    Given User can able to Eip40 Login Function supplier
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Supplier in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier   
        And User can able to declared on Accounting Center Supplier in Advance search 
        And User can able to click on Advance search on search icon
        And User can able to Click on Filter Icon
        And User can able to declared on Filter LR Number from Purchase
        And User can able to declared on Filter Order type decoument
        And User can able to Edit Scrutinize Material
        And User can verify on get Work Order No 
        And User can able to Rejection Scrutinizer
        And User can able to Reason Rejection Scrutiny 
        And User can able to Handled Popup
        And User can able to Validation on Data Base DS Code
        And User can able to Validation on Table from Scrutiny
        Then User can able to Sign out
	
	Scenario: Scrutiny Rejection to Invoice Registration to Edit and Submit
	
	    Given User can able to EIP40 Invoice Registration Page Login Function
	    When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Registration
        And User can able to Handed on Skip Dashboard Tips
        And User can able to select on Advance search in Document Type for Invoice Regn
        And User can able to declared on Advance search in Document number for Advance Invoice Regn for Rejection
        And User can able to select on Advance search in Invoice Registration Type
        And User can able to click on Advance search in search icon 
        And User can able to Checking to Invoice or MRN to Scrutiny Rejection
        And User can able to selected to Invoice Number to Proceed to Edit
        And User can able to click on Attachments icon for Invoice Registration
        And User can able to Document Attachment for Invoice Registration on Rejected
        And User can able to verify on Attachment Document Number
        And User can able to verify on Attachment Document Date
        And User can able to click on submit icon for Invoice Registration
        And User can able to Handel on Alert Popup for Invoice Registration
        And User can able to Validation on Data Base DS Code
        Then User can able to Sign out