 @Account_Payable @Employee_Certification
Feature: Accounts Payable to Employee Certification (Invoice Register - Due Date Calculation)
    
    Scenario: Supplier Invoice Registration Creation and Validation in Employee Certification (without modifying Reference Due Date)

        Given User is able to log in as Site Accountant for Employee Certification
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to navigate from Invoice Process to Employee Certification
        And User can able to Verify on navigated Details
        And User can able to select on Documnet Type on Advance Search
        And User can able to enter Document Number in Advance Search
        And User can able to select Invoice Registration Type in Employee Certification Supplier
        And User can able to click on search icon Advance Search
        And User can able to verify on Invoice Regestration Number
        And User can able to Employee Certification Supplier EBR
        And User can able to handle alert box for Employee Certified
        And User can able to validate in Database for verified details
        Then User can able to Sign Out as Site Accountant for Employee Certification
    
    Scenario: Supplier Invoice Registration Creation and Validation in Employee Certification (modifying Reference Due Date)

        Given User is able to log in as Site Accountant for Employee Certification
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to navigate from Invoice Process to Employee Certification
        And User can able to Verify on navigated Details
        And User can able to select on Documnet Type on Advance Search
        And User can able to enter Document Number in Advance Search
        And User can able to select Invoice Registration Type in Employee Certification Supplier
        And User can able to click on search icon Advance Search
        And User can able to verify on Invoice Regestration Number
        And User can able to modify Reference Due Date in Employee Certification Supplier
        And User can able to Employee Certification Supplier EBR
        And User can able to handle alert box for Employee Certified
        And User can able to validate in Database for verified details
        Then User can able to Sign Out as Site Accountant for Employee Certification
    
    Scenario: Supplier Invoice Registration Validation in Employee Certification (Employee Certification Tab)

        Given User is able to log in as Site Accountant for Employee Certification Tab
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to navigate from Invoice Process to Employee Certification
        And User can able to Verify on navigated Details
        And User can able to navigate Employee Certification Tab in Employee Certification Supplier
        And User can able to select on Documnet Type on Advance Search
        And User can able to enter Document Number in Advance Search Employee Certified
        And User can able to select Invoice Registration Type in Employee Certification Supplier
        And User can able to click on search icon Advance Search
        And User can able to verify on Invoice Regestration Number        
        And User can able to validate Employee Certification Tab details in Employee Certification Supplier
        Then User can able to Sign Out as Site Accountant for Employee Certification


    Scenario: Supplier Invoice Registration Validation in Employee Certification (Rejects Tab )

        Given User is able to log in as Site Accountant for Employee Certification Rejects Tab
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to navigate from Invoice Process to Employee Certification
        And User can able to Verify on navigated Details
        And User can able to navigate Rejects Tab in Employee Certification Supplier
        And User can able to select on Documnet Type on Advance Search
        And User can able to enter Document Number in Advance Search Employee Certified Rejects
        And User can able to select Invoice Registration Type in Employee Certification Supplier
        And User can able to click on search icon Advance Search
        And User can able to verify on Invoice Regestration Number        
        And User can able to validate Employee Certification Tab details in Employee Certification Supplier
        Then User can able to Sign Out as Site Accountant for Employee Certification

    
    Scenario: Supplier Invoice Registration Validation in Employee Certification (For Action Tab (Rejects EBR))

        Given User is able to log in as Site Accountant for Employee Certification Rejects Tab
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to navigate from Invoice Process to Employee Certification
        And User can able to Verify on navigated Details
        And User can able to select on Documnet Type on Advance Search
        And User can able to enter Document Number in Advance Search Employee Certified Rejects
        And User can able to select Invoice Registration Type in Employee Certification Supplier
        And User can able to click on search icon Advance Search
        And User can able to verify on Invoice Regestration Number        
        And User can able to validate Employee Certification Tab details in Employee Certification Supplier
        Then User can able to Sign Out as Site Accountant for Employee Certification

    
    Scenario: Supplier Invoice Registration Edit and Create in Employee Certification (For Action Tab Rejects EBR)

        Given User is able to log in as Site Accountant for Employee Certification Rejects Tab
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to navigate from Invoice Process to Employee Certification
        And User can able to Verify on navigated Details
        And User can able to select on Documnet Type on Advance Search
        And User can able to enter Document Number in Advance Search Employee Certified Rejects
        And User can able to select Invoice Registration Type in Employee Certification Supplier
        And User can able to click on search icon Advance Search
        And User can able to verify on Invoice Regestration Number        
        And User can able to Employee Certification Supplier EBR
        And User can able to handle alert box for Employee Certified
        And User can able to validate in Database for verified details
        Then User can able to Sign Out as Site Accountant for Employee Certification