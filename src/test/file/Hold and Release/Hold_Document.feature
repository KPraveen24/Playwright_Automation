@Account_Payable @Document @Hold_Release 
Feature: Account Payable to Payment - Hold and Release (Hold on Document)
@HDR-Document
Scenario: Payment - Hold and Release (Hold on Document) to creation 

    Given User can able to Login Function on HQ-SSC Scrutinizer HDR-Document Creation
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User can able to Navigated on Accounts Payable to Payment - Hold and Release
    And User can able to verify create icon is enable or disable 
    And User can able to click on create icon
    And User can able to select on type of Payment Hold - Hold on Document
    And User can able to declared on Vendor code on cart for HDR - Document
    And User can able to declared on Job code on cart for HDR - Document
    And User can able to select on Document Type on cart for HDR - Document
    And User can able to declared on Document Number on cart for HDR - Document
    And User can able to click on search icon on cart 
    And User can able to selected Items on cart
    And User can able to click on post icon on cart
    And User can able to document attachment on HDR - Document
    And User can able to declared on Remark on HDR - Document 
    And User can able to click on submit icon to HDR - Document
    And User can able to handeled on Confirmation alert box to HDR - Document
    And User can able to handeled on Information alert box to HDR - Document
    And User can able to Verify on DS Code on Back End for HDR - Document
    Then User can able to Sign Out on HQ_SSC Scrutinizer

Scenario: Payment - Hold and Release (Hold on Document) to Approve 

    Given User can able to Login Function on HDR-Document Approver
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User can able to Navigated on Accounts Payable to Payment - Hold and Release
    And User can able to declare on Request Number for Advance search
    And User can able to Click on Advance Search on Search icon 
    And User can able to select on document
    And User can able to click on document approve icon
    And User can able to handeled on Confirmation alert box to HDR - Document
    And User can able to handeled on alert box to HDR - Document
    And User can able to Verify on DS Code on Back End for HDR - Document
    Then User can able to Sign Out on HQ_SSC Scrutinizer

Scenario: Payment - Hold and Release (Hold on Document) to creation 

    Given User can able to Login Function on HQ-SSC Scrutinizer HDR-Document Creation
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User can able to Navigated on Accounts Payable to Payment - Hold and Release
    And User can able to verify create icon is enable or disable 
    And User can able to click on create icon
    And User can able to select on type of Payment Hold - Hold on Document
    And User can able to declared on Vendor code on cart for HDR - Document
    And User can able to declared on Job code on cart for HDR - Document
    And User can able to select on Document Type on cart for HDR - Document
    And User can able to declared on Document Number on cart for HDR - Document
    And User can able to click on search icon on cart 
    And User can able to selected Items on cart
    And User can able to click on post icon on cart
    And User can able to document attachment on HDR - Document
    And User can able to declared on Remark on HDR - Document 
    And User can able to click on submit icon to HDR - Document
    And User can able to handeled on Confirmation alert box to HDR - Document
    And User can able to handeled on Information alert box to HDR - Document
    And User can able to Verify on DS Code on Back End for HDR - Document
    Then User can able to Sign Out on HQ_SSC Scrutinizer

Scenario: Payment - Hold and Release (Hold on Document) to Reject 

    Given User can able to Login Function on HDR-Document Approver
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User can able to Navigated on Accounts Payable to Payment - Hold and Release
    And User can able to declare on Request Number for Advance search
    And User can able to Click on Advance Search on Search icon 
    And User can able to select on document
    And User can able to click on document Reject icon
    And User can able to declare on Remark for Rejection 
    And User can able to handeled on Confirmation alert box to HDR - Document
    And User can able to handeled on alert box to HDR - Document
    And User can able to Verify on DS Code on Back End for HDR - Document
    Then User can able to Sign Out on HQ_SSC Scrutinizer

Scenario: Payment - Hold and Release (Hold on Document) to Edit and Create 

    Given User can able to Login Function on HDR-Document Rejected and Edit to Create
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User can able to Navigated on Accounts Payable to Payment - Hold and Release
    And User can able to declare on Request Number Reject for Advance search
    And User can able to Click on Advance Search on Search icon 
    And User can able to click on Edit icon
    And User can able to click on Save icon 
    And User can able to handeled on alert box to HDR - Document
    And User can able to Verify on DS Code on Back End for HDR - Document
    Then User can able to Sign Out on HQ_SSC Scrutinizer

Scenario: Payment - Hold and Release (Hold on Document) to Save Draft 

    Given User can able to Login Function on HQ-SSC Scrutinizer HDR-Document Creation
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User can able to Navigated on Accounts Payable to Payment - Hold and Release
    And User can able to verify create icon is enable or disable 
    And User can able to click on create icon
    And User can able to select on type of Payment Hold - Hold on Document
    And User can able to declared on Vendor code on cart for HDR - Document
    And User can able to declared on Job code on cart for HDR - Document
    And User can able to select on Document Type on cart for HDR - Document
    And User can able to declared on Document Number on cart for HDR - Document
    And User can able to click on search icon on cart 
    And User can able to selected Items on cart
    And User can able to click on post icon on cart
    And User can able to document attachment on HDR - Document
    And User can able to declared on Remark on HDR - Document 
    And User can able to click on Save draft icon to HDR - Document
    And User can able to handeled on Confirmation alert box to HDR - Document
    And User can able to handeled on alert box to HDR - Document
    And User can able to Verify on DS Code on Back End for HDR - Document
    Then User can able to Sign Out on HQ_SSC Scrutinizer

Scenario: Payment - Hold and Release (Hold on Document) to cancel 

    Given User can able to Login Function on HQ-SSC Scrutinizer HDR-Document cancel
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User can able to Navigated on Accounts Payable to Payment - Hold and Release
    And User can able to declare on Request Number cancel for Advance search
    And User can able to Click on Advance Search on Search icon 
    And User can able to click on cancel icon
    And User can able to declare on Remark for Rejection 
    And User can able to handel on cancel alert box
    And User can able to Verify on DS Code on Back End for HDR - Document
    Then User can able to Sign Out on HQ_SSC Scrutinizer

Scenario: Payment - Hold and Release (Hold on Document) to Trace 

    Given User can able to Login Function on HQ-SSC Scrutinizer HDR-Document cancel
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User can able to Navigated on Accounts Payable to Payment - Hold and Release
    And User can able to declare on Request Number cancel for Advance search
    And User can able to Click on Advance Search on Search icon 
    And User can able to click on Trace icon 
    And User can able to close on Trace alert box 
    Then User can able to Sign Out on HQ_SSC Scrutinizer

