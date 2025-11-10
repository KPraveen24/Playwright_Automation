 @Account_Payable @Concessional_TDS_Smoke
Feature: Accounts Payable - Concessional TDS (Lower Tax Certificate)
  
  UserStory: FAS-ACP-Concessional TDS (300)

  Description : Concessional TDS to create on Lower Tax 

  Scenario: Login & Navigate to Concessional TDS in EIP 4.0

    Given User can able to Login Function HQ-SSC Scrutinizer -Lower Tax Certificate
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User should able to Navigate on Accounts Payable to Concessional TDS 
    Then User can able to Sign out
  
  Scenario: Concessional TDS to Create on Vendor (Lower Tax Certificate)

    Given User can able to Login Function HQ-SSC Scrutinizer -Lower Tax Certificate
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User should able to Navigate on Accounts Payable to Concessional TDS 
    And User can able to click Create button in Concessional TDS
    And User can able to choose Tan No in Certificate Addressed to in Concessional TDS
    And User can able to choose Treasury Center in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Authority in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Officer in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Office in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Address in Certificate Addressed to in Concessional TDS
    And User can able to input Certificate No in Certificate Details
    And User can able to Select Certificate Date in Certificate Details
    And User can able to Select Currency in Certificate Details
    And User can able to choose Value Limit in Certificate Details
    And User can able to select Category in Certificate Details
    And User can able to input valid PAN No in Certificate Details
    And User can able to capture Previous Certificate No in Certificate Details
    And User can able to capture Issued In Favour Of in Certificate Details
    And User can able to input Remark Details in Certificate Details
    And User can able to capture Tax Type in Tax Rate Details
    And User can able to input the Tax Percentage in Tax Rate Details
    And User can able to capture Effective From date in Tax Rate Details
    And User can able to capture Effective Upto date in Tax Rate Details
    And User can able to Submit the Created Details in Concessional TDS
    And User can able to Handel to Alert Popup to creation
    Then User can able to Sign out
    
    @Concessional_TDS_SaveAsDraft
  	Scenario: Concessional TDS to Save Draft on Vendor (Lower Tax Certificate)

    Given User can able to Login Function HQ-SSC Scrutinizer -Lower Tax Certificate
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User should able to Navigate on Accounts Payable to Concessional TDS 
    And User can able to click Create button in Concessional TDS
    And User can able to choose Tan No in Certificate Addressed to in Concessional TDS
    And User can able to choose Treasury Center in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Authority in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Officer in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Office in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Address in Certificate Addressed to in Concessional TDS
    And User can able to input Certificate No in Certificate Details
    And User can able to Select Certificate Date in Certificate Details
    And User can able to Select Currency in Certificate Details
    And User can able to choose Value Limit in Certificate Details
    And User can able to select Category in Certificate Details
    And User can able to input valid PAN No in Certificate Details
    And User can able to capture Previous Certificate No in Certificate Details
    And User can able to capture Issued In Favour Of in Certificate Details
    And User can able to input Remark Details in Certificate Details
    And User can able to capture Tax Type in Tax Rate Details
    And User can able to input the Tax Percentage in Tax Rate Details
    And User can able to capture Effective From date in Tax Rate Details
    And User can able to capture Effective Upto date in Tax Rate Details
    And User can able to Save As Draft a Created Details in Concessional TDS
    And User can able to Handel to Alert Popup to creation
    Then User can able to Sign out
    	
  Scenario: Concessional TDS to Create to Approval on Vendor (Lower Tax Certificate)

    Given User can able to Login Function HQ-SSC Scrutinizer -Lower Tax Certificate
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User should able to Navigate on Accounts Payable to Concessional TDS 
    And User can able to click Create button in Concessional TDS
    And User can able to choose Tan No in Certificate Addressed to in Concessional TDS
    And User can able to choose Treasury Center in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Authority in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Officer in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Office in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Address in Certificate Addressed to in Concessional TDS
    And User can able to input Certificate No in Certificate Details
    And User can able to Select Certificate Date in Certificate Details
    And User can able to Select Currency in Certificate Details
    And User can able to choose Value Limit in Certificate Details
    And User can able to select Category in Certificate Details
    And User can able to input valid PAN No in Certificate Details
    And User can able to capture Previous Certificate No in Certificate Details
    And User can able to capture Issued In Favour Of in Certificate Details
    And User can able to input Remark Details in Certificate Details
    And User can able to capture Tax Type in Tax Rate Details
    And User can able to input the Tax Percentage in Tax Rate Details
    And User can able to capture Effective From date in Tax Rate Details
    And User can able to capture Effective Upto date in Tax Rate Details
    And User can able to Submit the Created Details in Concessional TDS
    And User can able to Handel to Alert Popup to creation
    Then User can able to Sign out
 
    @Concessional_TDS_Create_Approve
    Scenario: Concessional TDS to Approval on Vendor (Lower Tax Certificate)
    
    Given User can able to Login Function on Approval Concessional TDS
    When User can able to click on Filter icon for workbench
    And User can able to click on decleared in Filter in Concessional TDS Number
    And User can able to Approved on Concessional TDS
    And User can able to Handel on Alert box
    Then User can able to Sign out 

  Scenario: Concessional TDS to Create to Rejected on Vendor (Lower Tax Certificate)

    Given User can able to Login Function HQ-SSC Scrutinizer -Lower Tax Certificate
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Accounts Payable
    And User should able to Navigate on Accounts Payable to Concessional TDS 
    And User can able to click Create button in Concessional TDS
    And User can able to choose Tan No in Certificate Addressed to in Concessional TDS
    And User can able to choose Treasury Center in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Authority in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Officer in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Office in Certificate Addressed to in Concessional TDS
    And User can able to choose Issuing Address in Certificate Addressed to in Concessional TDS
    And User can able to input Certificate No in Certificate Details
    And User can able to Select Certificate Date in Certificate Details
    And User can able to Select Currency in Certificate Details
    And User can able to choose Value Limit in Certificate Details
    And User can able to select Category in Certificate Details
    And User can able to input valid PAN No in Certificate Details
    And User can able to capture Previous Certificate No in Certificate Details
    And User can able to capture Issued In Favour Of in Certificate Details
    And User can able to input Remark Details in Certificate Details
    And User can able to capture Tax Type in Tax Rate Details
    And User can able to input the Tax Percentage in Tax Rate Details
    And User can able to capture Effective From date in Tax Rate Details
    And User can able to capture Effective Upto date in Tax Rate Details
    And User can able to Submit the Created Details in Concessional TDS
    And User can able to Handel to Alert Popup to creation
    Then User can able to Sign out 

    @Concessional_TDS_Create_Reject
    Scenario: Concessional TDS to Rejection on Vendor (Lower Tax Certificate)
    
    Given User can able to Login Function on Approval Concessional TDS
    When User can able to click on Filter icon for workbench
    And User can able to click on decleared in Filter in Concessional TDS Number
    And User can able to Rejected on Concessional TDS
    And User can able to Handel on Alert box for Rejected
    Then User can able to Sign out 
   
   
   
   
   
   
   
   
   
   
   
   
   
    