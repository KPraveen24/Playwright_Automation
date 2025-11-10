@Account_Payable  @Hold_Release 
Feature: Account Payable to Payment - Hold and Release ( Hold on Releasable Deductions )
    
    Scenario: Payment - Hold and Release ( Hold on Releasable Deductions ) to creation 

        Given User can able to Login Function on HQ-SSC Scrutinizer HDR- Releasable Deductions Creation
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        And User can able to verify create icon is enable or disable 
        And User can able to click on create icon
        And User can able to select on type of Payment Hold - Hold on Releasable Deductions
        And User can able to declared on Vendor code on cart for HDR - Releasable Deductions
        And User can able to declared on Currency on cart for HDR - Releasable Deductions
        And User can able to declared on Document Number on cart for HDR - Releasable Deductions
        And User can able to click on search icon on cart 
        And User can able to selected Items on cart
        And User can able to click on post icon on cart
        And User can able to select on Hold Type on Releasable Deductions
        And User can able to declared on Hold Value on Releasable Deductions
        And User can able to declared on Remark on HDR - Document 
        And User can able to document attachment on HDR - Releasable Deductions
        And User can able to click on submit icon to HDR - Document
        And User can able to handeled on Confirmation alert box to HDR - Document
        And User can able to handeled on Information alert box to HDR - Document
        And User can able to Verify on DS Code on Back End for HDR - Document
        Then User can able to Sign Out on HQ_SSC Scrutinizer
    
    @HDR_Releasable_Deductions
    Scenario: Payment - Hold and Release (Hold-Releasable Deductions) to Release Details 

        Given User can able to Login Function on HQ-SSC Scrutinizer HDR-Releasable Deductions
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        And User can able to click on All tab for Hold and Release 
        And User can able to Select on HDR - Category for HDR-Releasable Deductions All Tab
        And User can able to selected on Hold and Release Advance Search in Category for Releasable Deductions
        And User can able to declare on Request Number for Releasable Deductions for Hold
        # And User can able to selected on Hold and Release Advance Search in Category for Releasable Deductions       
        And User can able to Click on Advance Search on Search icon 
        And User can able to click on Deduction Details icon 
        And User can able to Verify Deduction Details Amount 
        Then User can able to Sign Out on HQ_SSC Scrutinizer
    
    Scenario: Payment - Hold and Release (Hold-Releasable Deductions) to Document Attachment View 

        Given User can able to Login Function on HQ-SSC Scrutinizer HDR-Releasable Deductions
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        And User can able to click on All tab for Hold and Release 
        And User can able to Select on HDR - Category for HDR-Releasable Deductions All Tab
        And User can able to selected on Hold and Release Advance Search in Category for Releasable Deductions
        And User can able to declare on Request Number for Releasable Deductions for Hold
        And User can able to Click on Advance Search on Search icon 
        And User can able to click on Document Attachment icon 
        And User can able to close on Document Attachment alert box 
        Then User can able to Sign Out on HQ_SSC Scrutinizer
    
    Scenario: Payment - Hold and Release (Hold-Releasable Deductions) to Trace 

        Given User can able to Login Function on HQ-SSC Scrutinizer HDR-Releasable Deductions
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        And User can able to click on All tab for Hold and Release 
        And User can able to Select on HDR - Category for HDR-Releasable Deductions All Tab
        And User can able to selected on Hold and Release Advance Search in Category for Releasable Deductions
        And User can able to declare on Request Number for Releasable Deductions for Hold
        And User can able to Click on Advance Search on Search icon 
        And User can able to click on Trace icon 
        And User can able to close on Trace alert box 
        Then User can able to Sign Out on HQ_SSC Scrutinizer

