@Account_Payable 
Feature: Supply chain Managment Direct Purchase Material Receipt Note 

 Scenario: Material Receipt Note to Direct Purchase Creation
 
    Given User can able to Login Function to Direct Purchase Material Receipt Note in Department Job Creator
    When User can able to Navigated Menu from Supply chain Managment
    And User can able to Navigated SCM from Warehouse
    And User can able to Navigated Warehouse from Material Receipt Note
    And User can able to click on create and Selected to Direct Purchase
    And User can able to declared to Job and Warehouse 
    And User can able to declared to Required for General or P&M
    And User can able to declared to Consignor Details to Vendor Details
    And User can able to click on Material card from Material Details
    And User can able to declared to Material Category and Group
    And User can able to choose to item from material group and category
    And User can able to declared to MRN Quantiy 
    And User can able to declared to costpackage and WBS 
    And User can able to declared to Rate 
    And User can able to verify on HSN Number
    And User can able to Verify on TAX Amount
    And User can able to Verify on Total Amount
    And User can able to declared to DC Details Bill Number Bill Date and Batch Number
    And User can able to click on submit in Direct Purchase for Material Receipt Note
    Then User can able to Sign out
 @Direct 
 Scenario: Material Receipt Note to Direct Purchase Approval
    
    Given User can able to Login Function to Direct Purchase Material Receipt Note in Department Job Approver
    When User can able to click to Filter Icon from Direct Purchase
    And User can able to declared lasted Direct Purchase Number for Filter 
    And User can able to click on Direct Purchase Number view
    And User can able to Direct Purchase Approved
    Then User can able to Sign out
    