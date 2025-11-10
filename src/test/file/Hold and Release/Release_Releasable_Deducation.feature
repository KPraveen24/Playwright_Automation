@Account_Payable @Hold_Release @Release_Releasable_Deducation 
Feature: Account Payable to Payment - Hold and Release (Release-Releasable Deduction)

Scenario: Payment - Hold and Release (Release-Releasable Deduction) to Creation 

    Given User can able to Login on Release to Releasable Deduction creator
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User can able to Navigated on Accounts Payable to Payment - Hold and Release 
    And User can able to Click on Inprogress Tab
    And User can able to select on request type to Release 
    And User can able to selected on Hold and Release Advance Search in Category for Releasable Deduction
    And User can able to declared on Advance search in Request Number Releasable Deduction Release
    And User can able to click on Search icon 
    And User can able to declared on Remark on Release to Job 
    And User can able to click on Release icon 
    And User can able to declare on Release Amount
    And User can able to Releasable Deduction Submit
    And User can able to handeled on Confirmation alert box 
    And User can able to handeled on Success alert box
    And User can able to verify on DS code for against Release document Number 
    Then User can able to sign out on Release

Scenario: Payment - Hold and Release (Release-Releasable Deduction) to Approval

    Given User can able to Login for Approval to Releasable Deduction Release Document
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User can able to Navigated on Accounts Payable to Payment - Hold and Release 
    And User can able to select on request type to Release 
    And User can able to selected on Hold and Release Advance Search in Category for Releasable Deduction
    And User can able to declared on Request Number on Advance search for Approval Releasable Deducation
    And User can able to Click on Advance Search on Search icon
    And User can able to Selected on Document Number
    And User can able to declared on Remark on Release to Job 
    And User can able to click on Approve icon 
    And User can able to handeled on Confirmation alert box
    And User can able to handeled on Success alert box
    And User can able to verify on DS code for against Release document Number 
    Then User can able to sign out on Release