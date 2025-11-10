@Account_Payable 
Feature: Journals Supplier(FPI) Comman Scenario (Approved, Rejected, All) Tab's 
    
    Scenario: Supplier(FPI) Approved Tab to validate Journal

        Given User can able to Loging Function for Journals Creation in HQ-IC Accounts - Creator
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Journals
        And User can able to click on Approved for JV
        And User can able to select on Document Type
        And User can able to declare LR Number for Journal Approved 
        And User can able to select on Supplier
        And User can able to click on search icon
        And User can able to Verify on grid in Invoice Registration Number is present JV
        And User can able to click to view on Journalize Number
        And User can able to close on viewed on Journalize Number
        Then User can able to Sign out
    
    Scenario: Supplier(FPI) Rejected Tab to validate Journal

        Given User can able to Loging Function for Journals Rejected in HQ-IC Accounts - Creator
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Journals
        And User can able to click on Rejected for JV
        And User can able to select on Document Type
        And User can able to declare LR Number for Journal Rejected 
        And User can able to select on Supplier
        And User can able to click on search icon
        And User can able to Verify on grid in Invoice Registration Number is present JV Rejected
        And User can able to click to view on LR Number for Journal Rejected EBR
        And User can able to close on viewed on LR Number for Journal Rejected EBR
        Then User can able to Sign out
    
    Scenario: Supplier(FPI) All Tab to validate Journal (Approval)

        Given User can able to Loging Function for Journals Creation in HQ-IC Accounts - Creator
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Journals
        And User can able to click on All for JV
        And User can able to select on Document Type
        And User can able to declare LR Number for Journal Approved 
        And User can able to select on Supplier
        And User can able to click on search icon
        And User can able to Verify on grid in Invoice Registration Number is present JV
        And User can able to click to view on LR Number for Journal Rejected EBR
        And User can able to close on viewed on Journalize Number
        Then User can able to Sign out

    Scenario: Supplier(FPI) All Tab to validate Journal (Rejected)

        Given User can able to Loging Function for Journals Rejected in HQ-IC Accounts - Creator
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Journals
        And User can able to click on All for JV
        And User can able to select on Document Type
        And User can able to declare LR Number for Journal Rejected 
        And User can able to select on Supplier
        And User can able to click on search icon
        And User can able to Verify on grid in Invoice Registration Number is present JV Rejected
        And User can able to click to view on LR Number for Journal Rejected EBR
        And User can able to close on viewed on LR Number for Journal Rejected EBR
        Then User can able to Sign out