 @Account_Payable  @Scrutiny @Direct
Feature: Finance Scrutiny Creation for Direct Purchase Material Receipt Note 
	
     Scenario: Scrutiny Creation for Direct Purchase Material Receipt Note (Cash Purchase)

        Given User can able to Eip40 Login Function
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number in Advance search       
        And User can able to selected on Invoice Registration Type to Direct supplier
        And User can able to declared on Accounting Center in Advance search        
        And User can able to click on Advance search on search icon
        And  User can able to Click on Filter Icon 
        And User can able to declared on Filter Order No Direct Purchase MRN Number
        And User can able to declared on Filter Order type decoument
        And User can able to Edit Scrutinize Material
        And User can verify on get Work Order No 
        And User can able to Submit Scrutinize
        And User can able to Handled Popup
        And User can able to Validation on Data Base DS Code
        And User can able to Validation on Table from Scrutiny
        Then User can able to Sign out
    @BP
    Scenario: Scrutiny Creation for Direct Purchase Material Receipt Note (Bank Purchase)

        Given User can able to Eip40 Login Function Bank Purchase
        When User can able to Navigated on Menu to Finance
        And User can able to Navigated on Finance to Accounts Payable
        And User can able to Navigated on Accounts Payable to Invoice Process
        And User can able to Navigated on Invoice Process to Scrutiny
        And User can able to declared on LR Number in Advance search Bank Purchase       
        And User can able to selected on Invoice Registration Type to Direct supplier
        And User can able to declared on Accounting Center in Advance search Bank Purchase        
        And User can able to click on Advance search on search icon
        And  User can able to Click on Filter Icon 
        And User can able to declared on Filter Order No Direct Purchase MRN Number BPB
        And User can able to declared on Filter Order type decoument
        And User can able to Edit Scrutinize Material
        And User can verify on get Work Order No
        And User can able to attach on Invoice Copy for Bank Purchase
        And User can able to attach on Cheque Copy for Bank Purchase
        And User can able to attach on Pan Card Copy for Bank Purchase 
        And User can able to Submit Scrutinize
        And User can able to Handled Popup
        And User can able to Validation on Data Base DS Code
        And User can able to Validation on Table from Scrutiny
        Then User can able to Sign out