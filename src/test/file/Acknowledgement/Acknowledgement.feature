 @Account_Payable @Acknowledgement
Feature: Accounts Payable to Acknowledgement (Invoice Register)
    
    Scenario: Supplier Invoice Register Number to create on Acknowledgement

        Given User can able to Login Function on HQ-SSC Scrutinizer
        When User can able to navigated on Menu to Finance
        And User can able to navigated on Finance to Accounts Payable
        And User can able to navigated on Accounts Payable to Invoice Process
        And User can able to navigated on Invoice Process to Acknowledgement
        And User can able to Verify on navigated Details 
        And User can able to select on Documnet Type on Advance Search
        And User can able to declared on Dcoument Number on Advance Search
        And User can able to select on Invoice Registration Type on Acknowledgement Supplier
        And User can able to click on search icon Advance Search
        And User can able to verify on Invoice Reg Number
        And User can able to verify on Order Number
        And User can able to verify on Vendor Invoice Number 
        And User can able to verify on Vendor Invoice Date
        And User can able to declared on Inward Number
        And User can able to Attached on Document Attachment
        And User can able to Acknowledge 
        And User can able to Handel on Acknowledged alert box
        And User can able to validated on Data Base on Acknowledged Number Details
        Then User can able to Sign Out on HQ_SSC Scrutinizer
    
    Scenario: Supplier Acknowledged Number to Verified 

        Given User can able to Login Function on HQ-SSC Scrutinizer to Verified
        When User can able to navigated on Menu to Finance
        And User can able to navigated on Finance to Accounts Payable
        And User can able to navigated on Accounts Payable to Invoice Process
        And User can able to navigated on Invoice Process to Acknowledgement
        And User can able to click on Acknowledgement icon
        # And User can able to click on Advance Search  
        And User can able to select on Documnet Type on Advance Search
        And User can able to declared on Acknowledged Number on Advance Search
        And User can able to select on Invoice Registration Type on Acknowledgement Supplier
        And User can able to click on search icon Advance Search
        And User can able to verify on Invoice Reg Number Acknowledged
        And User can able to click on Document View 
        And User can able to verify on Attached Document is present are Not 
        And User can able to close the Attachment view alert box
        Then User can able to Sign Out on HQ_SSC Scrutinizer 
    
    Scenario: Subcontractor Invoice Register Number to create on Acknowledgement

        Given User can able to Login Function on HQ-SSC Scrutinizer for Subcontractor
        When User can able to navigated on Menu to Finance
        And User can able to navigated on Finance to Accounts Payable
        And User can able to navigated on Accounts Payable to Invoice Process
        And User can able to navigated on Invoice Process to Acknowledgement
        And User can able to Verify on navigated Details 
        And User can able to select on Documnet Type on Advance Search
        And User can able to declared on Dcoument Number on Advance Search in Subcontractor
        And User can able to select on Invoice Registration Type on Acknowledgement Subcontractor
        And User can able to click on search icon Advance Search
        And User can able to verify on Invoice Reg Number in Subcontractor
        And User can able to verify on Order Number in Subcontractor
        And User can able to verify on Vendor Invoice Number in Subcontractor
        And User can able to verify on Vendor Invoice Date in Subcontractor
        And User can able to declared on Inward Number
        And User can able to Attached on Document Attachment
        And User can able to Acknowledge 
        And User can able to Handel on Acknowledged alert box
        And User can able to validated on Data Base on Acknowledged Number Details
        Then User can able to Sign Out on HQ_SSC Scrutinizer

    Scenario: Subcontractor Acknowledged Number to Verified 

        Given User can able to Login Function on HQ-SSC Scrutinizer to Verified Subcontractor
        When User can able to navigated on Menu to Finance
        And User can able to navigated on Finance to Accounts Payable
        And User can able to navigated on Accounts Payable to Invoice Process
        And User can able to navigated on Invoice Process to Acknowledgement
        And User can able to click on Acknowledgement icon
        # And User can able to click on Advance Search  
        And User can able to select on Documnet Type on Advance Search
        And User can able to declared on Acknowledged Number on Advance Search in Subcontractor
        And User can able to select on Invoice Registration Type on Acknowledgement Subcontractor
        And User can able to click on search icon Advance Search
        And User can able to verify on Invoice Reg Number Acknowledged in Subcontractor
        And User can able to click on Document View 
        And User can able to verify on Attached Document is present are Not 
        And User can able to close the Attachment view alert box
        Then User can able to Sign Out on HQ_SSC Scrutinizer 
    
    Scenario: Invoice Register Number verify on Vendor,Order and Registration Details for Acknowledgement document 

        Given User can able to Login Function on HQ-SSC Scrutinizer
        When User can able to navigated on Menu to Finance
        And User can able to navigated on Finance to Accounts Payable
        And User can able to navigated on Accounts Payable to Invoice Process
        And User can able to navigated on Invoice Process to Acknowledgement
        And User can able to select on Documnet Type on Advance Search
        And User can able to declared on Dcoument Number on Advance Search
        And User can able to select on Invoice Registration Type on Acknowledgement Supplier
        And User can able to click on search icon Advance Search
        And User can able to click on Invoice Register Number
        And User can able to Order Details field to Verify 
        And User can able to Verify the Vendor Details
        And User can able to Verify the Accounting center
        And User can able to Verify the Job Code
        And User can able to Verify the Order Number
        And User can able to Verify the Order Date
        And User can able to Verify the Currency
        And User can able to Verify the Order Amount
        And User can able to verify the Delivery End Date
        And User can able to Registration Details feild to Verify
        And User can able to Verify the Invoice Registration Number
        And User can able to Verify the Passed Invoice Amount
        And User can able to Verify the Eligible Amount
        And User can able to Verify the Invoice Amount
        And User can able to Verify the Advance Adjusted
        And User can able to Verify the Deduction Amount
        And User can able to Verify the Paid Amount
        And User can able to Verify the Balance Amount
        And User can able to Verify the Unadjusted General Payment
        And User can able to Verify the Adjusted General Payment
        And User can able to Verify the Received Amount
        And User can able to Verify the Hold Amount
        And User can able to Verify the Registration Amount
        And User can able to Verify the Registration Date
        And User can able to Verify the Due Date
        And User can able to Verify the Is Hold
        And User can able to Verify the VAJ Inprogress
        Then User can able to Sign Out on HQ_SSC Scrutinizer 

    Scenario: User can able verify on Invoice Register Number Details for Acknowledgement deocument

        Given User can able to Login Function on HQ-SSC Scrutinizer
        When User can able to navigated on Menu to Finance
        And User can able to navigated on Finance to Accounts Payable
        And User can able to navigated on Accounts Payable to Invoice Process
        And User can able to navigated on Invoice Process to Acknowledgement
        And User can able to select on Documnet Type on Advance Search
        And User can able to declared on Dcoument Number on Advance Search
        And User can able to select on Invoice Registration Type on Acknowledgement Supplier
        And User can able to click on search icon Advance Search
        And User can able to click on Invoice Register Number
        And User can able to click on Payment teams info icon 
        And User can able to Verify the Payment terms details
        And User can able to Verify the Invoice Detail
        And User can able to Verify the Bill Detail
        And User can able to Verify the Rate Component Detail
        And User can able to Verify the Deductions Detail
        And User can able to Verify the Action Trace
        And User can able to Verify the TAG Detail
        Then User can able to Sign Out on HQ_SSC Scrutinizer 

    Scenario: User can able to verify on (Subcontractor) Order View on Acknowledgement

        Given User can able to Login Function on HQ-SSC Scrutinizer
        When User can able to navigated on Menu to Finance
        And User can able to navigated on Finance to Accounts Payable
        And User can able to navigated on Accounts Payable to Invoice Process
        And User can able to navigated on Invoice Process to Acknowledgement
        And User can able to select on Documnet Type on Advance Search
        And User can able to declared on Dcoument Number on Advance Search in Subcontractor
        And User can able to select on Invoice Registration Type on Acknowledgement Subcontractor
        And User can able to click on search icon Advance Search
        And User can able to click on Order Number 
        And User can able to click on Expaned all collapse
        And User can able to verify the workflow
        And User can able to verify the Work Order Process Flow
        And User can able to verify the Work Order Essentials
        And User can able to verify the Item Details
        And User can able to verify the Payment Terms
        And User can able to verify the BG Details
        And User can able to verify the Stages
        And User can able to verify the Other Terms
        And User can able to verify the Special terms & Qualification
        And User can able to verify the Standard Deduction Details
        And User can able to verify the TAX Details
        And User can able to verify the Additional Details
        And User can able to verify the Material Link
        And User can able to verify the Asset Link
        And User can able to verify the Tax Registration Details
        And User can able to verify the Request Essentials Deductions
        And User can able to Order page closed 
        Then User can able to Sign Out on HQ_SSC Scrutinizer 

    Scenario: User can able to verify on (Supplier) Order View on Acknowledgement

        Given User can able to Login Function on HQ-SSC Scrutinizer
        When User can able to navigated on Menu to Finance
        And User can able to navigated on Finance to Accounts Payable
        And User can able to navigated on Accounts Payable to Invoice Process
        And User can able to navigated on Invoice Process to Acknowledgement
        And User can able to select on Documnet Type on Advance Search
        And User can able to declared on Dcoument Number on Advance Search
        And User can able to select on Invoice Registration Type on Acknowledgement Supplier
        And User can able to click on search icon Advance Search
        And User can able to click on Order Number 
        And User can able to verify the Process Flow
        And User can able to verify the PO Details
        And User can able to verify the Material List
        And User can able to verify the Payment Details
        And User can able to verify the Liquidity Damage
        And User can able to verify the Other Cost
        And User can able to verify the Defect Liability Period
        And User can able to verify the Additional Terms Conditions
        And User can able to verify the Tax Details
        And User can able to verify the Shipment Details
        And User can able to verify the Trade Details
        And User can able to verify the Essential Details
        And User can able to Order page closed 
        Then User can able to Sign Out on HQ_SSC Scrutinizer 