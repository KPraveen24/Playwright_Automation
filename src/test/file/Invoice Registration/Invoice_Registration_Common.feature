@Account_Payable 
Feature: Invoice Registration Tab's (Inprogess, Disbursed and All)
    
    Scenario: Invoice Registration Inprogress Tab to verified  

        Given User can able to Login Function on Site Accountant Invoice Registration Inprogress
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Registration
        And User can able to Handed on Skip Dashboard Tips
        And User can able to click on Inprogress Tab 
        And User can able to select on search in Document Type for Invoice Registration 
        And User can able to declared on Advance search in Document number for Advance Invoice Registration Inprogress
        And User can able to declared on Advance search in Job code
        And User can able to declared on Advance search in Vendor code
        And User can able to select on Advance search in Invoice Registration Type All
        And User can able to click on Advance search in search icon
        And User can able to click Invoice Registration View
        And User can able to close Invoice Registration View
        Then User can able to sign out on Site Accountant 
   
    Scenario: Invoice Registration Disbursed Tab to verified 

        Given User can able to Login Function on Site Accountant Invoice Registration Disbursed
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Registration
        And User can able to Handed on Skip Dashboard Tips
        And User can able to click on Disbursed Tab 
        And User can able to select on search in Document Type for Invoice Registration 
        And User can able to declared on Advance search in Document number for Advance Invoice Registration Disbursed
        And User can able to declared on Advance search in Job code
        And User can able to declared on Advance search in Vendor code
        And User can able to select on Advance search in Invoice Registration Type All
        And User can able to click on Advance search in search icon
        And User can able to click Invoice Registration View
        And User can able to close Invoice Registration View
        Then User can able to sign out on Site Accountant 
    
    Scenario: Invoice Registration ALL Tab to verified (Aprroved like Scrutiny, Journals)

        Given User can able to Login Function on Site Accountant Invoice Registration Inprogress
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Registration
        And User can able to Handed on Skip Dashboard Tips
        And User can able to click on All Tab 
        And User can able to select on search in Document Type for Invoice Registration 
        And User can able to declared on Advance search in Document number for Advance Invoice Registration Inprogress
        And User can able to declared on Advance search in Job code for All Tab Approved 
        And User can able to declared on Advance search in Vendor code
        And User can able to select on Advance search in Invoice Registration Type All
        And User can able to click on Advance search in search icon
        And User can able to click Invoice Registration View
        And User can able to close Invoice Registration View
        Then User can able to sign out on Site Accountant 

    Scenario: Invoice Registration All Tab to verified (Disbursed)

        Given User can able to Login Function on Site Accountant Invoice Registration Disbursed
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Registration
        And User can able to Handed on Skip Dashboard Tips
        And User can able to click on All Tab 
        And User can able to select on search in Document Type for Invoice Registration 
        And User can able to declared on Advance search in Document number for Advance Invoice Registration Disbursed
        And User can able to declared on Advance search in Job code for All Tab Disbursed
        And User can able to declared on Advance search in Vendor code
        And User can able to select on Advance search in Invoice Registration Type All
        And User can able to click on Advance search in search icon
        And User can able to click Invoice Registration View
        And User can able to close Invoice Registration View
        Then User can able to sign out on Site Accountant

    Scenario: Invoice Registration All Tab to verified (Rejected)

        Given User can able to Login Function on Site Accountant Invoice Registration Rejected
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Registration
        And User can able to Handed on Skip Dashboard Tips
        And User can able to click on All Tab 
        And User can able to select on search in Document Type for Invoice Registration 
        And User can able to declared on Advance search in Document number for Advance Invoice Registration Rejected
        And User can able to declared on Advance search in Job code for All Tab Disbursed
        And User can able to declared on Advance search in Vendor code
        And User can able to select on Advance search in Invoice Registration Type All
        And User can able to click on Advance search in search icon
        And User can able to click Invoice Registration View
        And User can able to close Invoice Registration View
        Then User can able to sign out on Site Accountant
    
    Scenario: Invoice Registration All Tab to verified (Partly Created)

        Given User can able to Login Function on Site Accountant Invoice Registration Partly Created
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Registration
        And User can able to Handed on Skip Dashboard Tips
        And User can able to click on All Tab 
        And User can able to select on search in Document Type for Invoice Registration 
        And User can able to declared on Advance search in Document number for Advance Invoice Registration Partly Created
        And User can able to declared on Advance search in Job code for All Tab Disbursed
        And User can able to declared on Advance search in Vendor code
        And User can able to select on Advance search in Invoice Registration Type All
        And User can able to click on Advance search in search icon
        And User can able to click Invoice Registration View
        And User can able to close Invoice Registration View
        Then User can able to sign out on Site Accountant
    
    Scenario: Invoice Registration ALL Tab to verified (PVC EBR)

        Given User can able to Login Function on Invoice Registration View Access for PVC EBR
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Registration
        And User can able to Handed on Skip Dashboard Tips
        And User can able to click on All Tab 
        And User can able to select on search in Document Type for Invoice Registration 
        And User can able to declared on Advance search in Document number for PVC EBR 
        And User can able to declared on Advance search in Job code for All Tab Approved 
        And User can able to declared on Advance search in Vendor code
        And User can able to select on Advance search in Invoice Registration Type All
        And User can able to click on Advance search in search icon
        And User can able to click Invoice Registration View
        And User can able to close Invoice Registration View
        Then User can able to sign out on Site Accountant 
    @INV
    Scenario: Invoice Registration ALL Tab to verified (Direct Purchase MRN - EBR)

        Given User can able to Login Function on Invoice Registration View Access for Direct Purchase EBR
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Registration
        And User can able to Handed on Skip Dashboard Tips
        And User can able to click on All Tab 
        And User can able to select on search in Document Type for Invoice Registration 
        And User can able to declared on Advance search in Document number for Direct Purchase EBR 
        And User can able to declared on Advance search in Job code for All Tab Approved 
        And User can able to declared on Advance search in Vendor code
        And User can able to select on Advance search in Invoice Registration Type All
        And User can able to click on Advance search in search icon
        And User can able to click Invoice Registration View
        And User can able to close Invoice Registration View
        Then User can able to sign out on Site Accountant 

