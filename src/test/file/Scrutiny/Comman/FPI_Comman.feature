@Account_Payable 
Feature: Supplier(FPI) Comman Scenario (Scrutinized, Rejected, All) Tab's 
    
    Scenario: Supplier(FPI) Scrutinized Tab to validate 

        Given User can able to Eip40 Login Function for Supplier to Scrutinized
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to click on Scrutinized tab
        And User can able to declared on EBR Number Supplier in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier    
        And User can able to declared on Accounting Center FPI Scrutinized Advance search        
        And User can able to click on Advance search on search icon	
        And User can able to Verify on grid in Invoice Registration Number is present yes or No
        And User can able to click to view on Scrutinized EBR
        And User can able to close on viewed on Scrutinized EBR
        Then User can able to Sign out

    Scenario: Supplier(FPI) All Tab to validate on Scrutinized

        Given User can able to Eip40 Login Function for Supplier to Scrutinized
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to click on All tab from Scrutiny
        And User can able to declared on EBR Number Supplier in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier    
        And User can able to declared on Accounting Center FPI Scrutinized Advance search        
        And User can able to click on Advance search on search icon	
        And User can able to Verify on grid in Invoice Registration Number is present yes or No
        And User can able to click to view on Scrutinized EBR
        And User can able to close on viewed on Scrutinized EBR
        Then User can able to Sign out
    
    Scenario: Supplier(FPI) All Tab to validate on Create

        Given User can able to Eip40 Login Function for Supplier to Create EBR
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to click on All tab from Scrutiny
        And User can able to declared on Create EBR Number Supplier in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier    
        And User can able to declared on Accounting Center to Advance search Create EBR FPI       
        And User can able to click on Advance search on search icon	
        And User can able to Verify on grid in Invoice Registration Number is present yes or No
        And User can able to click to view on Scrutinized EBR
        And User can able to close on viewed on Scrutinized EBR
        Then User can able to Sign out
    
    Scenario: Supplier(FPI) All Tab to validate on Journal Rejection

        Given User can able to Eip40 Login Function for Supplier to Journals Rejection EBR
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to click on All tab from Scrutiny
        And User can able to declared on Journals Rejection EBR Number Supplier in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier    
        And User can able to declared on Accounting Center to Advance search Journal Rejected EBR FPI       
        And User can able to click on Advance search on search icon	
        And User can able to Verify on grid in Invoice Registration Number is present yes or No
        And User can able to click to view on Scrutinized EBR
        And User can able to close on viewed on Scrutinized EBR
        Then User can able to Sign out
    
    Scenario: Supplier(FPI) Rejected Tab to validate

        Given User can able to Eip40 Login Function for Supplier to Rejection EBR
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to click on Rejected tab from Scrutiny
        And User can able to declared on Rejection EBR Number Supplier in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier    
        And User can able to declared on Accounting Center to Advance search Rejected EBR FPI       
        And User can able to click on Advance search on search icon	
        And User can able to Verify on grid in Invoice Registration Number is present yes or No
        And User can able to click to view on Scrutinized EBR
        And User can able to close on viewed on Scrutinized EBR
        Then User can able to Sign out
    
    Scenario: Supplier(FPI) Scrutinized Tab to validate Document Attachment View

        Given User can able to Eip40 Login Function for Supplier to Scrutinized
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to click on Scrutinized tab
        And User can able to declared on EBR Number Supplier in Advance search       
        And User can able to selected on Invoice Registration Type to Supplier    
        And User can able to declared on Accounting Center FPI Scrutinized Advance search        
        And User can able to click on Advance search on search icon	
        And User can able to Verify on grid in Invoice Registration Number is present yes or No
        And User can able to click to Document Attachment view on Scrutinized EBR
        And User can able to close on Document Attachment viewed on Scrutinized EBR
        Then User can able to Sign out
    