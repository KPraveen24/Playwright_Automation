@Account_Payable @WOD
Feature: SCM (Bill) to FAS (Invoice Registration) Intergration 
    
    Scenario: Bill Deduction Hold Amount to declare and Create Bill

        Given User can able to Login Function for Site Account Bill Deduction 
        When User can able to Navigated Menu from Supply chain Managment
        And User can able to Navigated SCM from Execution
        And User can able to Navigated Execution from Bill Creation
        And User can able to click on Inprogess tab
        And User can able to click on Advance Search Icon 
        And User can able to select on Document Type for Advance search on Bill Deduction
        And User can able to declared on Bill Number for Advance search
        And User can able to click on Advance search on Bill Deduction Search Icon
        And User can able to click on Bill Deduction Icon  
        And User can able to declared Sub contractor Invoice Value entry 
        And User can able to declared Sub contractor Invoice Date 
        And User can able to declared on Payment Type
        And User can able to Verify on TDS Update is avaliable
        And User can able to click on Hold Details Tab 
        And User can able to declare on Hold Amount Random Type
        And User can able to Submit to Bill Deduction
        And User can able to Handel for Alert box
        Then User can able to Sign out
    
    Scenario: Invoice Registration to Verify on Hold Amount Details for Deduction Details (Partially Created)

        Given User can able to Eip40 Login Function for Sub Contractor
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Registration
        And User can able to Handed on Skip Dashboard Tips
        And User can able to click on All Tab 
        And User can able to select on search in Document Type for Invoice Registration 
        And User can able to declared on Advance search in Document number for Partially Created
        And User can able to declared on Advance search in Job code
        And User can able to declared on Advance search in Vendor code
        And User can able to select on Advance search in Invoice Registration Type All
        And User can able to click on Advance search in search icon
        And User can able to click on Invoice Registration Hyperlink to View
        And User can able to Verify on Deduction Details for Hold Amount 
        And User can able to verify on DataBase to Deduction Hold Amount 
        And User can able to click on close to Invoice Registration View page
        Then User can able to Sign out
    
    Scenario: Bill Deducation to Approved
	
        Given User can able to Approved Bill Deduction 
        When User can able to click to Filter Icon 
        And User can able to declared lasted Bill Number for Filter 
        And User can able to click on Bill Number view
        And User can able to Bill Approved
        Then User can able to Sign out
    
    Scenario: Scruttiny page to verify on Deduction Details for Bill Hold Amount

        Given User can able to Eip40 Login Function for Sub Contractor
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Sub Contractor in Advance search       
        And User can able to selected on Invoice Registration Type to Sub Contractor    
        And User can able to declared on Accounting Center Sub Contractor in Advance search        
        And User can able to click on Advance search on search icon	
        And User can able to Edit Scrutinize Material
        And User can verify on get Work Order No 
        And User can able to verfiy on Deduction Details for Hold Amount
        And User can able to verify on DataBase to Deduction Hold Amount Scrutinized
        And User can able to Submit Scrutinize
        And User can able to Handled Popup
        And User can able to Validation on Data Base DS Code
        Then User can able to Sign out