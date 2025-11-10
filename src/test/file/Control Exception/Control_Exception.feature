 @Account_Payable
Feature: Control Exceptions

  Scenario: Control Exceptions - Multiple EBR with same Invoice - Sub Contractor (FI01)

    Given Verify master table exceptions Cut Off Date to update
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI01
    Then Verify Data is stored in execption table

  Scenario: Control Exceptions - Vendor General VGS Or VGP Request Cancelled after Approval (FI05)

    Given Verify master table exceptions Cut Off Date to update FI05
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI05
    Then Verify Data is stored in execption table FI05

  Scenario: Control Exceptions - VAJ Authorized but Ledger Register(EBR) Balance not Updated (FI06)

    Given Verify master table exceptions Cut Off Date to update FI06
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI06
    Then Verify Data is stored in execption table FI06

  Scenario: Control Exceptions - Negative Deduction Reported in EBRs - Supply (FI07)

    Given Verify master table exceptions Cut Off Date to update FI07
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI07
    Then Verify Data is stored in execption table FI07
  
  Scenario: Control Exceptions - Negative Deduction Reported in EBRs - Services (FI08)

    Given Verify master table exceptions Cut Off Date to update FI08
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI08
    Then Verify Data is stored in execption table FI08
  
  Scenario: Control Exceptions - EBR Deduction Summary Vs Breakup Mismatch - Supply (FI09)

    Given Verify master table exceptions Cut Off Date to update FI09
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI09
    Then Verify Data is stored in execption table FI09

  Scenario: Control Exceptions - EBR Deduction Summary Vs Breakup Mismatch - Services (FI10)

    Given Verify master table exceptions Cut Off Date to update FI10
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI10
    Then Verify Data is stored in execption table FI10

  Scenario: Control Exceptions - Excess EBR Registered Cumulative check with PO Value Supply (FI11)

    Given Verify master table exceptions Cut Off Date to update FI11
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI11
    Then Verify Data is stored in execption table FI11
  
  Scenario: Control Exceptions - Excess EBR Registered Cumulative check with WO Value Services (FI12)

    Given Verify master table exceptions Cut Off Date to update FI12
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI12
    Then Verify Data is stored in execption table FI12
  
  Scenario: Control Exceptions - Invoice Registered but MRN is not tagged as Invoicing done (FI17)

    Given Verify master table exceptions Cut Off Date to update FI17
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI17
    Then Verify Data is stored in execption table FI17

  Scenario: Control Exceptions - Invoice Registered more than once against a MRN (IC05)

    Given Verify master table exceptions Cut Off Date to update IC05
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC05
    Then Verify Data is stored in execption table IC05

  Scenario: Control Exceptions - No. of EBRs where PJV Booked twice or more (IC15)

    Given Verify master table exceptions Cut Off Date to update IC15
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC15
    Then Verify Data is stored in execption table IC15

  Scenario: Control Exceptions - No of EBRs where SJV Booked twice or more (IC16)

    Given Verify master table exceptions Cut Off Date to update IC16
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC16
    Then Verify Data is stored in execption table IC16
  
  Scenario: Control Exceptions - No of indent issues where not Linked in COSTING Oct23 (IC17)

    Given Verify master table exceptions Cut Off Date to update IC17
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC17
    Then Verify Data is stored in execption table IC17

  Scenario: Control Exceptions - List of MRNs Direct Supply tag y and  not Linked in COSTING Module for the month and year (FI20)

    Given Verify master table exceptions Cut Off Date to update FI20
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI20
    Then Verify Data is stored in execption table FI20

  Scenario: Control Exceptions - Client Invoice Approved JV not generated for claim invoices (IC23)

    Given Verify master table exceptions Cut Off Date to update IC23
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC23
    Then Verify Data is stored in execption table IC23

  Scenario: Control Exceptions - Client Invoice Authorized JV not generated for certified invoices. (IC24)

    Given Verify master table exceptions Cut Off Date to update IC24
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC24
    Then Verify Data is stored in execption table IC24

  Scenario: Control Exceptions - Duplicate entries of the invoices, posted in the ledger (IC25)

    Given Verify master table exceptions Cut Off Date to update IC25
    When Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC25
    Then Verify Data is stored in execption table IC25
  @Control_Exception
   Scenario: Control Exceptions - Due Date Mismatch in FSI and EBR (Due Date FSI)

  #   Given Create Temp Store Procedure for Due Date Mismatch FSI
  #   Given Execute Scheduler in Multiple EBR with same Invoice Sub Contractor Due Date FSI
  

