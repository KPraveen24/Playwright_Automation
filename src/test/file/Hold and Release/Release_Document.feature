 @Account_Payable @Hold_Release 
Feature: Account Payable to Payment - Hold and Release (Release on Document)
    
    Scenario: Payment - Hold and Release (Release on Document) to creation 

        Given User can able to Login on Release to Document creator
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release 
        And User can able to Click on Inprogress Tab
        And User can able to declared on Request Number on Advance search
        And User can able to Click on Advance Search on Search icon
        And User can able to Selected on Document Number
        And User can able to declared on Remark on Release to Document 
        And User can able to click on Release icon 
        And User can able to handeled on Confirmation alert box
        And User can able to handeled on Success alert box
        And User can able to verify on DS code for against Release document Number 
        Then User can able to sign out on Release

    Scenario: Payment - Hold and Release (Release on Document) to Approval

        Given User can able to Login for Approval to Release Document
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release 
        And User can able to select on request type to Release 
        And User can able to declared on Request Number on Advance search for Approval
        And User can able to Click on Advance Search on Search icon
        And User can able to Selected on Document Number
        And User can able to declared on Remark on Release to Document 
        And User can able to click on Approve icon 
        And User can able to handeled on Confirmation alert box
        And User can able to handeled on Success alert box
        And User can able to verify on DS code for against Release document Number 
        Then User can able to sign out on Release
    @Release_Document
    Scenario: Payment - Hold and Release (Release Document) to Trace 

        Given User can able to Login on Release to Document creator
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Payment - Hold and Release
        And User can able to Click on Inprogress Tab
        And User can able to declared on Request Number on Advance search
        And User can able to Click on Advance Search on Search icon
        And User can able to click on Trace icon 
        And User can able to close on Trace alert box 
        Then User can able to sign out on Release