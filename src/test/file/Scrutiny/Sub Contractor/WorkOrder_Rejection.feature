 @Account_Payable @Scrutiny @WOD
Feature: Finance Scrutiny Rejected for Work Order (Subcontractor)
    
    Scenario: Scrutiny Rejected to Bill Deduction  for Work Order 
	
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
        And User can able to Rejection Scrutinizer
        And User can able to Deduction Rejection Scrutiny
        And User can able to Handled Popup
        And User can able to Validation on Data Base DS Code
        And User can able to Validation on Table from Scrutiny
        Then User can able to Sign out
    @RE 
   Scenario: Bill Deduction for Rejection to Edit and Submit
	
        Given Bill Deduction user can able to EIP40 Login
        When User can able to Navigated Menu from Supply chain Managment
        And User can able to Navigated SCM from Execution
        And User can able to Navigated Execution from Bill Creation
        And User can able to click on Inprogess tab
        And User can able to click on Advance Search Icon 
        And User can able to select on Document Type for Advance search on Bill Deduction
        And User can able to declared on Document Number for Advance search on Bill Deduction
        And User can able to click on Advance search on Bill Deduction Search Icon
        And User can able to click on Filter Icon
        And User can able to declared on filter in deduction Rejection  
        And User can able to click on Bill Deduction Icon  
        And User can able to declared Sub contractor Invoice Value entry 
        And User can able to declared Sub contractor Invoice Date 
        And User can able to declared on Payment Type
        And User can able to Submit to Bill Deduction
        And User can able to Handel for Alert box
        Then User can able to Sign out
 			
    Scenario: Bill Deducation for Rejection to Approved
	
        Given User can able to Approved Bill Deduction 
        When User can able to click to Filter Icon 
        And User can able to declared lasted Bill Number for Filter 
        And User can able to click on Bill Number view
        And User can able to Bill Approved
        Then User can able to Sign out
     
    Scenario: Scrutiny Rejected to Measurement for Work Order 
	
	    Given User can able to Eip40 Login Function for Sub Contractor
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number Sub Contractor in Advance search       
        And User can able to selected on Invoice Registration Type to Sub Contractor    
        And User can able to declared on Accounting Center Sub Contractor in Advance search        
        And User can able to click on Advance search on search icon	
	    And User can able to Click on Filter Icon
        And User can able to declared on Filter LR Number Sub Contractor
        And User can able to Edit Scrutinize Material
        And User can verify on get Work Order No 
        And User can able to Rejection Scrutinizer
        And User can able to Measurement Rejection Scrutiny
        And User can able to Handled Popup
        And User can able to Validation on Data Base DS Code
        And User can able to Validation on Table from Scrutiny	
        Then User can able to Sign out
    @WOD_Rejection_Scrutiny 
     Scenario: Scrutiny Measurement Rejection to Bill Creation
	
        Given Bill Creator user can able to EIP40 Login
        When User can able to Navigated Menu from Supply chain Managment
        And User can able to Navigated SCM from Execution
        And User can able to Navigated Execution from Bill Creation
        And User can able to click on ForAction tab
        And User can able to click on Advance Search Icon 
        And User can able to select on Document Type for Advance search on Bill Deduction
        And User can able to declared on Document Number for Advance search on Bill
        And User can able to click on Advance search on Bill Deduction Search Icon
        And User can able to click on Filter Icon
        And User can able to declared on status in filter
        And User can able to Rejection bill to edit
        And User can able to click on Measurment Details 
        And User can able to declared Approve Qty for Bill
        And User can able to select on Measurment Items 
        And User can able to declared in This Qty Change
        And User can able to save Measurement Approve Qty
        And User can able to close page for Measurment declared This Qty
        And User can able to click submit Measurment and Pop Handle 
        And User can able to Handled Popup
        Then User can able to Sign out

     Scenario: Scrutiny Measurement Rejection to Bill Deduction Creation
	
	    Given Bill Deduction user can able to EIP40 Login
        When User can able to Navigated Menu from Supply chain Managment
        And User can able to Navigated SCM from Execution
        And User can able to Navigated Execution from Bill Creation
        And User can able to click on Inprogess tab
        And User can able to click on Advance Search Icon 
        And User can able to select on Document Type for Advance search on Bill Deduction
        And User can able to declared on Document Number for Advance search on Bill Deduction Creation 
        And User can able to click on Advance search on Bill Deduction Search Icon
        And User can able to click on Filter Icon
        And User can able to declared on filter in deduction Rejection  
        And User can able to click on Bill Deduction Icon  
        And User can able to declared Sub contractor Invoice Value entry 
        And User can able to declared Sub contractor Invoice Date 
        And User can able to declared on Payment Type
        And User can able to Submit to Bill Deduction
        And User can able to Handel for Alert box
        Then User can able to Sign out

    Scenario: Measurement Rejection Bill Approved
	
        Given User can able to Approved Bill Deduction 
        When User can able to click to Filter Icon 
        And User can able to declared lasted Bill Number for Filter 
        And User can able to click on Bill Number view
        And User can able to Bill Approved
        Then User can able to Sign out
	
	