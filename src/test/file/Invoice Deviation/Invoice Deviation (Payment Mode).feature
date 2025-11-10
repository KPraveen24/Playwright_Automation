@Smoke  @Invoice_Deviation @Account_Payable
Feature: Invoice Process Request Creation to Invoice Deviation with Payment Mode

  Background:
    Given Navigate to Test Environment

  Scenario: Creation and Cancellation of the Invoice Deviation Bill
    Given Check whether the user able Navigate to landing Page of Login Portal 
    And Verify whether user able to click on Hamburger Icon of the Header Page
    And User able to click on Finance on Access Based Menu
    And User able to click on Accounts Payable on Finance
    And User able to click on Invoice Process on Accounts Payable
    And User able to click on Invoice Deviation on Invoice Process
    And User able to click on Advance Search Icon on Invoice Deviation Page
    And User able to click on Number of Days on Details of Invoice Deviation Page
    And User able to fill on Number of Days on Details of Invoice Deviation Page
    And User able to click on Search Button on Details of Invoice Deviation Page
    And User able to click on Create Invoice Deviation Icon on Invoice Deviation Page
    And User able to click on Invoice Reg No for PM on Invoice Deviation
    And User able to fill on Invoice Reg No for PM on Invoice Deviation
    And User able to click on Download Excel Icon on Invoice Deviation
    And User able to click on Go Icon on Invoice Deviation
    And User able to click on Drop Down for PM on Deviation Details
    And User able to click on Payment Mode on Deviation Details
    And User able to click on Select Payment Mode Drop Down on Deviation Details
    # And User able to click on Cash on Deviation Details
    And User able to click on Remarks for PM on Deviation Details
    And User able to fill on Remarks for PM on Deviation Details
    And User able to click on Submit Icon on Deviation Details
    And User able to click on Ok Icon on Information Pop Up
    And User able to click on Filter Icon on Inoice Deviation
    And User able to click on Invoice RegNo Filter for PM on Inoice Deviation
    And User able to fill on Invoice RegNo Filter for PM on Inoice Deviation
    And User able to click on Filtered Row on Inoice Deviation
    And User able to click on Cancel Icon on Inoice Deviation
    And User able to click on Remarks Box for PM on Cancel Pop Up
    And User able to fill on Remarks Box for PM on Cancel Pop Up
    And User able to click on Yes Box on Cancel Pop Up
    Then User able to click on Ok Box on Success Page Pop Up
    And User able to click on Profile DropDown Icon of the Header Page
    And User able to click on Signout on Profile DropDown Pop Down

@Invoice_Deviation_Payment_Mode
  Scenario: Creation and Approval of the Invoice Deviation Bill
    Given Check whether the user able Navigate to landing Page of Login Portal 
    And Verify whether user able to click on Hamburger Icon of the Header Page
    And User able to click on Finance on Access Based Menu
    And User able to click on Accounts Payable on Finance
    And User able to click on Invoice Process on Accounts Payable
    And User able to click on Invoice Deviation on Invoice Process
    And User able to click on Advance Search Icon on Invoice Deviation Page
    And User able to click on Number of Days on Details of Invoice Deviation Page
    And User able to fill on Number of Days on Details of Invoice Deviation Page
    And User able to click on Search Button on Details of Invoice Deviation Page
    And User able to click on Create Invoice Deviation Icon on Invoice Deviation Page
    And User able to click on Invoice Reg No for PM1 on Invoice Deviation
    And User able to fill on Invoice Reg No for PM1 on Invoice Deviation
    And User able to click on Download Excel Icon on Invoice Deviation
    And User able to click on Go Icon on Invoice Deviation
    And User able to click on Drop Down for PM on Deviation Details
    And User able to click on Payment Mode on Deviation Details
    And User able to click on Select Payment Mode Drop Down on Deviation Details
    # And User able to click on Cash on Deviation Details
    And User able to click on Remarks for PM on Deviation Details
    And User able to fill on Remarks for PM on Deviation Details
    And User able to click on Submit Icon on Deviation Details
    And User able to click on Ok Icon on Information Pop Up
    And User able to click on Profile DropDown Icon of the Header Page
    And User able to click on Signout on Profile DropDown Pop Down
    And User able to login in Login Portal
    And Verify whether user able to click on Hamburger Icon of the Header Page
    And User able to click on Finance on Access Based Menu
    And User able to click on Accounts Payable on Finance
    And User able to click on Invoice Process on Accounts Payable
    And User able to click on Invoice Deviation on Invoice Process
    And User able to click on Approval Filter Icon
    And User able to fill on Approal Filter Invoice Number 
    And User able to click on Checkbox for PM on Invoice Deviation
    And User able to click on Remarks Icon for DD on Filtered Row
    And User able to fill on Remarks Icon for DD on Filtered Row
    And User able to click on Approve Icon on Invoice Deviation
    And User able to click on Yes Button for PM on Approval Pop Up
    Then User able to click on Ok for PM on Success Page Pop Up
    And User able to click on Profile DropDown Icon of the Header Page
    And User able to click on Signout on Profile DropDown Pop Down
    And User able to login in Login Portal
    And Verify whether user able to click on Hamburger Icon of the Header Page
    And User able to click on Finance on Access Based Menu
    And User able to click on Accounts Payable on Finance
    And User able to click on Invoice Process on Accounts Payable
    And User able to click on Invoice Deviation on Invoice Process
    And User able to click on Advance Search Icon on Invoice Deviation Page
    And User able to click on Advance search Request Number
    And User able to fill on Advance search Request Number
    And User able to click on Search Button on Details of Invoice Deviation Page      
    And User able to click on Checkbox for DD on Invoice Deviation
    And User able to click on Approve Icon on Invoice Deviation
    And User able to click on Yes Button for DD on Approval Pop Up
    Then User able to click on Ok for DD on Success Page Pop Up
    And User able to click on Profile DropDown Icon of the Header Page
    And User able to click on Signout on Profile DropDown Pop Down

@IDpm_Creation_Rejection
  Scenario: Creation and Rejection of the Invoice Deviation Bill
   Given Check whether the user able Navigate to landing Page of Login Portal 
    And Verify whether user able to click on Hamburger Icon of the Header Page
    And User able to click on Finance on Access Based Menu
    And User able to click on Accounts Payable on Finance
    And User able to click on Invoice Process on Accounts Payable
    And User able to click on Invoice Deviation on Invoice Process
    And User able to click on Advance Search Icon on Invoice Deviation Page
    And User able to click on Number of Days on Details of Invoice Deviation Page
    And User able to fill on Number of Days on Details of Invoice Deviation Page
    And User able to click on Search Button on Details of Invoice Deviation Page
    And User able to click on Create Invoice Deviation Icon on Invoice Deviation Page
    And User able to click on Invoice Reg No for PM2 on Invoice Deviation
    And User able to fill on Invoice Reg No for PM2 on Invoice Deviation
    And User able to click on Download Excel Icon on Invoice Deviation
    And User able to click on Go Icon on Invoice Deviation
    And User able to click on Drop Down for PM on Deviation Details
    And User able to click on Payment Mode on Deviation Details
    And User able to click on Select Payment Mode Drop Down on Deviation Details
    # And User able to click on Cash on Deviation Details
    And User able to click on Remarks for PM on Deviation Details
    And User able to fill on Remarks for PM on Deviation Details
    And User able to click on Submit Icon on Deviation Details
    And User able to click on Ok Icon on Information Pop Up
    And User able to click on Profile DropDown Icon of the Header Page
    And User able to click on Signout on Profile DropDown Pop Down
    And User able to login in Login Portal
    And Verify whether user able to click on Hamburger Icon of the Header Page
    And User able to click on Finance on Access Based Menu
    And User able to click on Accounts Payable on Finance
    And User able to click on Invoice Process on Accounts Payable
    And User able to click on Invoice Deviation on Invoice Process
    And User able to click on Approval Filter Icon
    And User able to fill on Approal Filter Invoice Number 
    And User able to click on Checkbox for PM1 on Invoice Deviation
    And User able to click on Remarks Icon for PM on Filtered Row
    And User able to fill on Remarks Icon for PM on Filtered Row
    And User able to click on Reject Icon on Invoice Deviation
    And User able to click on Yes Button on Rejection Pop Up
    Then User able to click on Ok Button on Success Page Pop Up
    And User able to click on Profile DropDown Icon of the Header Page
    And User able to click on Signout on Profile DropDown Pop Down
