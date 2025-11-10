@Account_Payable @VFS 
Feature: Vendor Finance System For Purchase Order (Supplier)

  Description :  Running Vendor Finance System For Purchase Order (Supplier)
  @Link
  Scenario: VFS Link order to create  For Purchase Order

    Given User can able to Login Treasury Creator on Vendor Finance System
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to Click on Toggle button for Order
    And User can able to Click on Advance search icon
    And User can able to Select on Order Type for Advance search
    And User can able to declared on Order Number for Advance search
    And User can able to Click on Advance search to search Icon
    And User can able to Click on Filter Icon for Vendor Finance System
    And User can able to List out to Purchase Order and check on Hold or UnHold
    And User can able to List out to Purchase Order to Link Order
    And User can able to Select on VFS Bank to Linked in Order Number
    And User can able to Handel to Alert Box
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out 
 
 Scenario: VFS Link Order to Approve for Purchase Order 
  
    Given User can able to Login IC Treasury Manager On Vendor Finance System
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to select to VFS Reference no 
    And User can able to Approve for Link Order to Bank based on Level IC Treasury Manager
    And User can able to Handel on Alert Box For Vendor Finance Finance
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System 
    Then User can able to Sign out
    
    Given User can able to Login HQ - Treasury Approver on Vendor Finance System
    And User can able to VSF Link Order Number Get
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to select to VFS Reference no 
    And User can able to Approve for Link Order to Bank based on Level HQ - Treasury Approver
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out

  Scenario: VFS Link order to create to Edit For Reject Purchase Order
  
    Description :  As a EIP User i should be able to Creation to Edit VFS For Purchase Order

    Given User can able to Login Treasury Creator on Vendor Finance System
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to Click on Toggle button for Order
    And User can able to Click on Advance search icon
    And User can able to Select on Order Type for Advance search
    And User can able to declared on Order Number for Advance search
    And User can able to Click on Advance search to search Icon
    And User can able to Click on Filter Icon for Vendor Finance System
    And User can able to List out to Purchase Order and check on Hold or UnHold
    And User can able to List out to Purchase Order to Link Order
    And User can able to Select on VFS Bank to Linked in Order Number
    And User can able to Handel to Alert Box
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out 


  Scenario: VFS Link Order to Reject  for Purchase Order 
  
    Given User can able to Login IC Treasury Manager On Vendor Finance System
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to select to VFS Reference no 
    And User can able to Approve for Link Order to Bank based on Level IC Treasury Manager
    And User can able to Handel on Alert Box For Vendor Finance Finance
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System 
    Then User can able to Sign out
    
    Given User can able to Login HQ - Treasury Approver on Vendor Finance System
    And User can able to VSF Link Order Number Get
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to select to VFS Reference no 
    And User can able to Reject for Link Order to Bank based on Level HQ - Treasury Approver
    And User can able to Handel on Alert Box For Vendor Finance Finance
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out

  Scenario: VFS Link Order to Edit
  
    Given User can able to Login Treasury for Rejected VFS Number to Resubmit
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to select to VFS Reference no 
    And User can able to Click on Filter Icon for Vendor Finance System
    And User can able to declared on Filter in Document Number for Vendor Finance System
    And User can able to Verify on Filter Status for Vendor Finance System
    And User can able to Edit the Link Order 
    And User can able to Click on Submit on Vendor Finance System
    And User can able to Handel to Alert Box 
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System 
    Then User can able to Sign out

  Scenario: VFS Link Order Edit to Approve for Purchase Order 
  
    Given User can able to Login IC Treasury Manager On Vendor Finance System
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to select to VFS Reference no 
    And User can able to Approve for Link Order to Bank based on Level IC Treasury Manager
    And User can able to Handel on Alert Box For Vendor Finance Finance
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System 
    Then User can able to Sign out
    
    Given User can able to Login HQ - Treasury Approver on Vendor Finance System
    And User can able to VSF Link Order Number Get
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to select to VFS Reference no 
    And User can able to Approve for Link Order to Bank based on Level HQ - Treasury Approver
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out

  Scenario: VFS Link order to create to cancel For Purchase Order

    Given User can able to Login Treasury Creator on Vendor Finance System
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to Click on Toggle button for Order
    And User can able to Click on Advance search icon
    And User can able to Select on Order Type for Advance search
    And User can able to declared on Order Number for Advance search
    And User can able to Click on Advance search to search Icon
    And User can able to Click on Filter Icon for Vendor Finance System
    And User can able to List out to Purchase Order and check on Hold or UnHold
    And User can able to List out to Purchase Order to Link Order
    And User can able to Select on VFS Bank to Linked in Order Number
    And User can able to Handel to Alert Box
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out  
  
  Scenario: VFS Link Order to Cancel
  
    Given User can able to Login Treasury for cancel for Vendor Finance System
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to select to VFS Reference no 
    And User can able to Click on Filter Icon for Vendor Finance System
    And User can able to declared on Filter in Document Number for Vendor Finance System
    And User can able to Verify on Filter Status Cancel for Vendor Finance System
    And User can able to cancel the Link Order 
    And User can able to Handel to Alert Box
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out 
  
  Scenario: VFS Bank creation 
  
    Given User can able to Login Treasury Creator on Vendor Finance System
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able click to Add to VFS Bank Account 
    And User can able clik on Bank Name or IFSC Code 
    And User can able to Decleare Bank Name and Branch Name 
    And User can able to Add to Bank Details for Payee Name 
    And User can able to Add to Bank Details for Currency 
    And User can able to Add to Bank Details for Account Number 
    And User can able to Add to Bank Details for Original Limit
    And User can able to click on ADD Icon
    And User can able to click on submit to VFS Bank Created
    And User can able to Handel to Alert Box for Bank Creation
    Then User can able to Sign out
   
  Scenario: VFS Export to Bank create
  
    Given User can able to Login Treasury Creator for Export to Bank
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to click on Export to Bank 
    And User can able to Decleare to Due Date 
    And User can able to click to Export to Bank 
    And User can able to Validate to Alert Box for Export to Bank
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System Export to Bank
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out
 
  Scenario: VFS Export to Bank Approve 
  
    Given User can able to Login Treasury Ic Manager for Export to Bank Approval
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance 
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to click on Export to Bank 
    And User can able to select to VFS Reference Mouse over to Approve
    And User can able to select to VFS Export to Bank Approve
    And User can able to Validate to Alert Box for Export to Bank
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System Export to Bank
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out

    Scenario: VFS Export to Bank create for Rejection
  
    Given User can able to Login Treasury Creator for Export to Bank
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to click on Export to Bank 
    And User can able to Decleare to Due Date 
    And User can able to click to Export to Bank 
    And User can able to Validate to Alert Box for Export to Bank
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System Export to Bank
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out

    Scenario: VFS Export to Bank Reject 
  
    Given User can able to Login Treasury Ic Manager for Export to Bank Approval
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance 
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to click on Export to Bank 
    And User can able to select to VFS Reference Mouse over to Approve
    And User can able to select to VFS Export to Bank Reject
    And User can able to Validate to Alert Box for Export to Bank
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System Export to Bank
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out
  @VFS
  Scenario: VFS Acceptance by Bank for Approval
  
    Given User able to Login Treasury Creator for Vendor Finance System Acceptance
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance 
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to click on Accetance by Bank 
    And User can able to select to Acceptance Reference Number Check Box
    And User can able to Decleare to Due Date  for Acceptance 
    And User can able to Approve to Acceptance by bank
    And User can able to Validate to Alert Box for Export to Bank
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System Acceptance
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out

  Scenario: VFS Acceptance by Bank for Rejection
  
    Given User able to Login Treasury Creator for Vendor Finance System Acceptance
    When User can able to Navigated on Menu to Finance
    And User can able to Navigated on Finance to Treasury
    And User can able to Navigated on Treasury to Vendor Finance 
    And User can able to VFS Link to Toggle button to click on VFS Link
    And User can able to click on Accetance by Bank 
    And User can able to select to Acceptance Reference Number Check Box
    And User can able to Decleare to Due Date  for Acceptance 
    And User can able to Reject to Acceptance by bank
    And User can able to Validate to Alert Box for Export to Bank
    And User can able to Validated on DS Code and DS Code Description for Vendor Finance System Acceptance
    And User can able to Validated on Data Insert on Data Base for Vendor Finance System
    Then User can able to Sign out
  
 
  