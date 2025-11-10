@VFS @Account_Payable 
Feature: Vendor Finance System Validation for Supplier or Sub Contractor
  
  Scenario: VFS All Linked to Validated and Verification
  
    Given User can able to Login Treasury Creator on Vendor Finance System Linked
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to click on All tab
    And User can able to Check on link
    And User can able to Click on Advance search icon
    And User can able to declared on VFS Number for Advance search for Link
    And User can able to Click on Advance search to search Icon
    And User can verfied to Document Attachment view
    And User can able check on work flow trace
    Then User can able to Sign out 

  Scenario: VFS Export to Bank to Validated and Verification

    Given User can able to Login Treasury Creator on Vendor Finance System Export to Bank
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to click on All tab
    And User can able to Check on Export to Bank
    And User can able to Click on Advance search icon
    And User can able to declared on VFS Number for Advance search for Export to Bank
    And User can able to Click on Advance search to search Icon
    And User can verfied to Document Attachment view
    And User can able check on work flow trace
    Then User can able to Sign out 

  Scenario: VFS Acceptance by Bank to Validated and Verification

    Given User can able to Login Treasury Creator on Vendor Finance System Acceptance by Bank
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to click on All tab
    And User can able to Check on Acceptance by
    And User can able to Click on Advance search icon
    And User can able to declared on VFS Number for Advance search for Acceptance by Bank
    And User can able to Click on Advance search to search Icon
    And User can verfied to Document Attachment view
    And User can able check on work flow trace
    Then User can able to Sign out 
  @Validation_VFS 
  Scenario: VFS Report to Validate and Verification
  
    Given User can able to Login Treasury Creator on Vendor Finance System
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to Click on Report
    And User can able to decleared on Bank
    And User can able to decleared on Date
    And User can able click on Go icon
    And User can able to View on VFS Report
    Then User can able to Sign out 
  
  Scenario: VFS Export to Bank Format Validate and Verification
  
    Given User can able to Login Treasury Creator on Vendor Finance System for Approval
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to click on Export to Bank
    And User can able to Selected on Bank
    And User can able to click on General or Bank
    And User can able to Selected Bank Format to Excel
    Then User can able to Sign out 
