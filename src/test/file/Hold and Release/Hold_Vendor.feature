@Account_Payable @Hold_Release 
Feature: Account Payable to Payment - Hold and Release (Hold on Vendor)

    Scenario: Payment - Hold and Release (Hold on Vendor) to creation 

        Given User can able to Login Function on HDR-Vendor Creation
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        And User can able to click on create icon
        And User can able to select on type of Payment Hold - Hold on Vendor
        And User can able to declared on Vendor code on cart for HDR - Vendor
        And User can able to click on search icon on cart 
        And User can able to selected Items on cart
        And User can able to click on post icon on cart
        And User can able to document attachment on HDR - Job
        And User can able to declared on Remark on HDR - Document 
        And User can able to click on submit icon to HDR - Document
        And User can able to handeled on Confirmation alert box to HDR - Document
        And User can able to handeled on Information alert box to HDR - Document
        And User can able to Verify on DS Code on Back End for HDR - Document
        Then User can able to Sign Out on HQ_SSC Scrutinizer

    Scenario: Payment - Hold and Release (Hold on Vendor) to Approve 

        Given User can able to Login Function on HDR-Document Approver
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        # And User can able to declare on Request Number for Advance search
        And User can able to Select on HDR - Category for HDR-Vendor
        And User can able to declare on Request Number for Advance search
        And User can able to Click on Advance Search on Search icon 
        And User can able to select on document
        And User can able to click on document approve icon
        And User can able to handeled on Confirmation alert box to HDR - Document
        And User can able to handeled on alert box to HDR - Document
        And User can able to Verify on DS Code on Back End for HDR - Document
        Then User can able to Sign Out on HQ_SSC Scrutinizer

    Scenario: Payment - Hold and Release (Hold on Vendor) to creation 

        Given User can able to Login Function on HDR-Vendor Creation
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        And User can able to click on create icon
        And User can able to select on type of Payment Hold - Hold on Vendor
        And User can able to declared on Vendor code on cart for HDR - Vendor
        And User can able to click on search icon on cart 
        And User can able to selected Items on cart
        And User can able to click on post icon on cart
        And User can able to document attachment on HDR - Job
        And User can able to declared on Remark on HDR - Document 
        And User can able to click on submit icon to HDR - Document
        And User can able to handeled on Confirmation alert box to HDR - Document
        And User can able to handeled on Information alert box to HDR - Document
        And User can able to Verify on DS Code on Back End for HDR - Document
        Then User can able to Sign Out on HQ_SSC Scrutinizer

    Scenario: Payment - Hold and Release (Hold on Vendor) to Reject 

        Given User can able to Login Function on HDR-Document Approver
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        # And User can able to declare on Request Number for Advance search
        And User can able to Select on HDR - Category for HDR-Vendor
        And User can able to declare on Request Number for Advance search
        And User can able to Click on Advance Search on Search icon 
        And User can able to select on document
        And User can able to click on document Reject icon
        And User can able to declare on Remark for Rejection 
        And User can able to handeled on Confirmation alert box to HDR - Document
        And User can able to handeled on alert box to HDR - Document
        And User can able to Verify on DS Code on Back End for HDR - Document
        Then User can able to Sign Out on HQ_SSC Scrutinizer

    Scenario: Payment - Hold and Release (Hold on Vendor) to Edit and Create 

        Given User can able to Login Function on HDR-Vendor Rejected and Edit to Create
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        # And User can able to declare on Request Number Reject for Advance search
        And User can able to Click on Advance Search on Search icon 
        And User can able to click on Edit icon
        And User can able to click on Save icon 
        And User can able to handeled on alert box to HDR - Document
        And User can able to Verify on DS Code on Back End for HDR - Document
        Then User can able to Sign Out on HQ_SSC Scrutinizer

    Scenario: Payment - Hold and Release (Hold on Vendor) to Save Draft 

        Given User can able to Login Function on HDR-Vendor Creation
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        And User can able to click on create icon
        And User can able to select on type of Payment Hold - Hold on Vendor
        And User can able to declared on Vendor code on cart for HDR - Vendor
        And User can able to click on search icon on cart 
        And User can able to selected Items on cart
        And User can able to click on post icon on cart
        And User can able to document attachment on HDR - Job
        And User can able to declared on Remark on HDR - Document 
        And User can able to click on Save draft icon to HDR - Document
        And User can able to handeled on Confirmation alert box to HDR - Document
        And User can able to handeled on alert box to HDR - Document
        And User can able to Verify on DS Code on Back End for HDR - Document
        Then User can able to Sign Out on HQ_SSC Scrutinizer

    Scenario: Payment - Hold and Release (Hold on Vendor) to cancel 

        Given User can able to Login Function on HQ-SSC Scrutinizer HDR-Vendor cancel
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        And User can able to selected on Category on HDR - Vendor
        And User can able to declare on HDR - Vendor Request Number cancel for Advance search
        And User can able to Click on Advance Search on Search icon 
        And User can able to click on cancel icon
        And User can able to declare on Remark for Rejection 
        And User can able to handel on cancel alert box
        And User can able to Verify on DS Code on Back End for HDR - Document
        Then User can able to Sign Out on HQ_SSC Scrutinizer
    @HDR_Vendor
    Scenario: Payment - Hold and Release (Hold on Vendor) to Trace 

        Given User can able to Login Function on HQ-SSC Scrutinizer HDR-Vendor cancel
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        And User can able to selected on Category on HDR - Vendor
        And User can able to declare on HDR - Vendor Request Number cancel for Advance search
        And User can able to Click on Advance Search on Search icon 
        And User can able to click on Trace icon 
        And User can able to close on Trace alert box 
        Then User can able to Sign Out on HQ_SSC Scrutinizer

