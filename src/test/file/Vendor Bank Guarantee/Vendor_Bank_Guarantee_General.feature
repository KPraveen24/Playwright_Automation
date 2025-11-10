@Account_Payable @VBG_A @VBG
Feature: Vendor Bank Guarantee (General BG Creation)
    
    Scenario: Vendor Bank Guarantee Creation for Vendor Against

        Given User can able to Login Function on Vendor BG Scrutiny III Line
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on creation icon 
        And User can able to declared on vendor code 
        And User can able to declared on Treasury Center
        And User can able to declare on IFSC Code or Bank Name for Issuing Branch
        And User can able to click on Use same for zonal branch check box to enable
        And User can able to declared on Contact Person for Issuing Branch
        And User can able to declared on Contact Number for Issuing Branch
        And User can able to declare on Banker Email ID for Issuing Branch
        And user can able to verify on IFSC Code or Bank Name for Zonal Branch
        And User can able to verify on Contact Person for Zonal Branch
        And User can able to verify on Contact Number for Zonal Branch
        And User can able to verify on Banker Email ID for Zonal Branch 
        And user can able to declared on BG Number
        And User can able to declared on BG Date
        And User can able to select on BG Type 
        And User can able to select on Currency 
        And User can able to declared on BG Amount
        And User can able to select on BG Valid From Date
        And User can able to select on BG Valid Upto Date
        And User can able to select on BG Claim Upto Date
        And User can able to declare on Remarks 
        And User can able to click on BG Add icon 
        And User can able to Handel Alert Popup for Add BG Details
        And User can able to click on BG Submit icon
        And User can able to Handel Alert Box 
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line
    
    Scenario: Vendor Bank Guarantee Creation for Vendor Against (Acknowledge)

        Given User can able to Login Function on Vendor BG Scrutiny III Line - Acknowledge
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on Acknowledge tab
        And User can able to click on Advance Search icon - VBG
        And User can able to declare BG Refernace Number in Advance Search
        And User can able to click on Seach icon from VBG
        And User can able to click on check box to BG Number Against
        And User can able to Attached to document for BG Copy
        And User can able to Acknowledge to VBG
        And User can able to Handel Alert Popup from Acknowledge
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line
    
    Scenario: Vendor Bank Guarantee Creation for Vendor Against (Verification)

        Given User can able to Login Function on Vendor BG Scrutiny III Line - Format Verification
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on Format Verification tab
        And User can able to click on Advance Search icon - VBG
        And User can able to declare BG Refernace Number Format Verification in Advance Search
        And User can able to click on Seach icon from VBG
        And User can able to click on Verification to BG Number Against
        And User can able to Approved to VBG
        And User can able to Handel Alert Popup from Acknowledge
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line
    
    Scenario: Vendor Bank Guarantee Creation for Vendor Against (Scrutiny)

        Given User can able to Login Function on Vendor BG Scrutiny III Line - Format Scrutiny
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on Format Scrutiny tab
        And User can able to click on Advance Search icon - VBG
        And User can able to declare BG Refernace Number Format Scrutiny in Advance Search
        And User can able to click on Seach icon from VBG
        And User can able to click on Bank icon from VBG Scrutiny 
        And User can able to declare on Bank Confirmation Refernace Number 
        And User can able to declare on Bank Confirmation Date
        And User can able to declare on Bank Remarks from VBG
        And User can able to click on BG Submit icon
        And User can able to Handel Alert Popup from Acknowledge
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line

    
    Scenario: Vendor Bank Guarantee Creation for Vendor Against (Extension letter Generation)

        Given User can able to Login Function on Vendor BG Scrutiny III Line - Extension letter Generation
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on Format Extension letter Generation tab
        And User can able to click on Advance Search icon - VBG
        And User can able to declare BG Refernace Number Format Extension letter Generation in Advance Search
        And User can able to click on Seach icon from VBG
        And User can able to click on check box to BG Number Against
        And User can able to Approved to VBG
        And User can able to Close to Extension letter Generation Copy
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line
        
    Scenario: Vendor Bank Guarantee Creation for Vendor Against

        Given User can able to Login Function on Vendor BG Scrutiny III Line
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on creation icon 
        And User can able to declared on vendor code 
        And User can able to declared on Treasury Center
        And User can able to declare on IFSC Code or Bank Name for Issuing Branch
        And User can able to click on Use same for zonal branch check box to enable
        And User can able to declared on Contact Person for Issuing Branch
        And User can able to declared on Contact Number for Issuing Branch
        And User can able to declare on Banker Email ID for Issuing Branch
        And user can able to verify on IFSC Code or Bank Name for Zonal Branch
        And User can able to verify on Contact Person for Zonal Branch
        And User can able to verify on Contact Number for Zonal Branch
        And User can able to verify on Banker Email ID for Zonal Branch 
        And user can able to declared on BG Number
        And User can able to declared on BG Date
        And User can able to select on BG Type 
        And User can able to select on Currency 
        And User can able to declared on BG Amount
        And User can able to select on BG Valid From Date
        And User can able to select on BG Valid Upto Date
        And User can able to select on BG Claim Upto Date
        And User can able to declare on Remarks 
        And User can able to click on BG Add icon 
        And User can able to Handel Alert Popup for Add BG Details
        And User can able to click on BG Submit icon
        And User can able to Handel Alert Box 
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line
    
    Scenario: Vendor Bank Guarantee Creation for Vendor Against (Acknowledge)

        Given User can able to Login Function on Vendor BG Scrutiny III Line - Acknowledge
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on Acknowledge tab
        And User can able to click on Advance Search icon - VBG
        And User can able to declare BG Refernace Number in Advance Search
        And User can able to click on Seach icon from VBG
        And User can able to click on check box to BG Number Against
        And User can able to Attached to document for BG Copy
        And User can able to Acknowledge to VBG
        And User can able to Handel Alert Popup from Acknowledge
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line
    
    Scenario: Vendor Bank Guarantee Creation for Vendor Against (Verification - Rejection)

        Given User can able to Login Function on Vendor BG Scrutiny III Line - Format Verification
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on Format Verification tab
        And User can able to click on Advance Search icon - VBG
        And User can able to declare BG Refernace Number Format Verification in Advance Search
        And User can able to click on Seach icon from VBG
        And User can able to click on Rejection to BG Number Against
        And User can able to declare Remarks for Format Verification
        And User can able to Approved to VBG
        And User can able to Handel Rejection Reason Popup
        And User can able to Handel Alert Popup from Acknowledge
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line

    Scenario: Vendor Bank Guarantee Creation for Vendor Against

        Given User can able to Login Function on Vendor BG Scrutiny III Line
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on creation icon 
        And User can able to declared on vendor code 
        And User can able to declared on Treasury Center
        And User can able to declare on IFSC Code or Bank Name for Issuing Branch
        And User can able to click on Use same for zonal branch check box to enable
        And User can able to declared on Contact Person for Issuing Branch
        And User can able to declared on Contact Number for Issuing Branch
        And User can able to declare on Banker Email ID for Issuing Branch
        And user can able to verify on IFSC Code or Bank Name for Zonal Branch
        And User can able to verify on Contact Person for Zonal Branch
        And User can able to verify on Contact Number for Zonal Branch
        And User can able to verify on Banker Email ID for Zonal Branch 
        And user can able to declared on BG Number
        And User can able to declared on BG Date
        And User can able to select on BG Type 
        And User can able to select on Currency 
        And User can able to declared on BG Amount
        And User can able to select on BG Valid From Date
        And User can able to select on BG Valid Upto Date
        And User can able to select on BG Claim Upto Date
        And User can able to declare on Remarks 
        And User can able to click on BG Add icon 
        And User can able to Handel Alert Popup for Add BG Details
        And User can able to click on BG Submit icon
        And User can able to Handel Alert Box 
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line
    
    Scenario: Vendor Bank Guarantee Creation for Vendor Against (Acknowledge - Rejection)

        Given User can able to Login Function on Vendor BG Scrutiny III Line - Acknowledge
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on Acknowledge tab
        And User can able to click on Advance Search icon - VBG
        And User can able to declare BG Refernace Number in Advance Search
        And User can able to click on Seach icon from VBG
        And User can able to click on check box to BG Number Against
        And User can able to Attached to document for BG Copy
        And User can able to declare Remarks for Format Verification
        And User can able to Cancelled or Rejected to VBG
        And User can able to Handel Rejection Reason Popup
        And User can able to Handel Alert Popup from Acknowledge
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line
    
    Scenario: Vendor Bank Guarantee Creation for Vendor Against (Amendment)

        Given User can able to Login Function on Vendor BG Scrutiny III Line - Amendment
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on Amendment tab
        And User can able to click on Advance Search icon - VBG
        And User can able to declare BG Refernace Number Amendment in Advance Search
        And User can able to click on Seach icon from VBG
        And User can able to click on Edit icon from Amendment
        And User can able to select on Valid Upto Date - Amendment
        And User can able to select on Claim Upto Date - Amendment
        And User can able toi select on Bank Confirm Date - Amendment
        And User can able to declare on Refernace Number for Amendment
        And User can able to declare on Bank Remarks from VBG - Amendment 
        And User can able to click on BG Submit icon
        And User can able to Handel Alert Popup from Acknowledge
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line

    