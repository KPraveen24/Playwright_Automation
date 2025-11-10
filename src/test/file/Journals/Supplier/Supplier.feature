 @Account_Payable 
Feature: Finance Journals Creation for Supplier (Purchase Order)
  @Journals
  Scenario: Journals Creation for Supplier (Purchase Order)
  
    Given User can able to Loging Function for Journals Creation in HQ-IC Accounts - Creator
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User can able to Navigated on Accounts Payable to Invoice Process
    And User can able to Navigated on Invoice Process to Journals
    # And User can able to click on Advance Search icon
    And User can able to select on Document Type
    And User can able to passing on latest created order number on purchase order
    And User can able to select on Supplier
    And User can able to click on search icon
    And User can able to verify on Invoice or Order Number
    And User can able to click on Journalize icon
    And User can able to verify on Vendor Details
    And User can able to verify on Order Details
    And User can able to verify on Registration Details
    And User can able to click on Approval
    And User can able to Journals confirmation and scccess alert box handled
    And User can able to verify on Database for Jounals
    Then User can able to Sign out

   Scenario: Journals Rejection  for Supplier (Purchase Order) 
   
    Given User can able to Loging Function for Journals Creation in HQ-IC Accounts - Creator
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User can able to Navigated on Accounts Payable to Invoice Process
    And User can able to Navigated on Invoice Process to Journals
    # And User can able to click on Advance Search icon
    And User can able to select on Document Type
    And User can able to passing on latest created order number on purchase order
    And User can able to select on Supplier 
    And User can able to click on search icon
    And User can able to verify on Invoice or Order Number
    And User can able to click on Journalize icon
    And User can able to verify on Vendor Details
    And User can able to verify on Order Details
    And User can able to verify on Registration Details
    And User can able to click on Reject icon for Journal
    And User can able to Rejection Journals for Reason 
    And User can able to Journals confirmation and scccess alert box handled
    And User can able to verify on Database for Jounals
    Then User can able to Sign out
  
  Scenario: Journals View on Credit and Debit Accounting center verification

      Given User can able to Loging Function for Journals Creation in HQ-IC Accounts - Creator
      When User can able to Navigated on Menu to Finance
      And User can able to Navigated on Finance to Accounts Payable
      And User can able to Navigated on Accounts Payable to Invoice Process
      And User can able to Navigated on Invoice Process to Journals
      And User can able to select on Document Type
      And User can able to passing on latest created order number on purchase order
      And User can able to select on Supplier 
      And User can able to click on search icon
      And User can able to verify on Invoice or Order Number
      And User can able to click on Journalize icon
      And User can able to verified on Journals Header for Journal Details
      And User can able to verfiy on Purchase Journal Details
      Then User can able to Sign out
  
  Scenario: Journals Rate Component Detail verification

      Given User can able to Loging Function for Journals Creation in HQ-IC Accounts - Creator
      When User can able to Navigated on Menu to Finance
      And User can able to Navigated on Finance to Accounts Payable
      And User can able to Navigated on Accounts Payable to Invoice Process
      And User can able to Navigated on Invoice Process to Journals
      And User can able to select on Document Type
      And User can able to passing on latest created order number on purchase order
      And User can able to select on Supplier 
      And User can able to click on search icon
      And User can able to verify on Invoice or Order Number
      And User can able to click on Journalize icon
      And User can able to verified on Journals Header for Rate Component Detail 
      And User can able to verify on Rate Component Detail
      Then User can able to Sign out

