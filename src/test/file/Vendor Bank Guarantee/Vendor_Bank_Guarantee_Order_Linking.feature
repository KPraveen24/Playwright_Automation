@Account_Payable @VBG_Order_Against_Linked @VBG
Feature: Vendor Bank Guarantee (Order Against (Work Order) BG Creation)
    
    Scenario: Vendor Bank Guarantee Linking for Order Against (POD) Against

        Given User can able to Login Function on Vendor BG Scrutiny III Line Order Against Linking POD
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on Order toggle button
        And User can able to click on Advance search icon
        And User can able to select Document Number in Advance search to POD
        And User can able to declared Document Number in Advance search POD Linking
        And User can able to click on search icon
        And User can able to click on Filter icon for VBG
        And User can able to declared BG Type in Filter POD Linking
        And User can able to click on Link icon for Order Against for BG
        And User can able to declared on Required BG Type for POD Linking
        And User can able to click on declared on VBGR Number
        And User can able to declare Utilized Amount in Link Order
        And User can able to Add for Link BG Number        
        And User can able to click on Linked Submit icon
        And User can able to Handel on Ok Button for Link Order
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line
    
    Scenario: Vendor Bank Guarantee Linking for Order Against (WOD) Against

        Given User can able to Login Function on Vendor BG Scrutiny III Line Order Against Linking WOD
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Vendor Bank Guarantee
        And User can able to click on ForAction icon for Vendor Bank Guarantee
        And User can able to click on Order toggle button
        And User can able to click on Advance search icon
        And User can able to select Document Number in Advance search
        And User can able to declared Document Number in Advance search WOD Linking
        And User can able to click on search icon 
        And User can able to click on Filter icon for VBG
        And User can able to declared BG Type in Filter
        And User can able to click on Link icon for Order Against for BG
        And User can able to declared on Required BG Type for WOD Linking
        And User can able to click on declared on VBGR Number Order
        And User can able to declare Utilized Amount in Link Order 
        And User can able to Add for Link BG Number
        And User can able to click on Linked Submit icon
        And User can able to Handel on Ok Button for Link Order
        And User can able to verify on Database for Vendor Bank Guarantee Details
        Then User can able to sign out on Vendor BG Scrutiny III Line