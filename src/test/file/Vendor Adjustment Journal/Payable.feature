@smoke @Payable @Account_Payable @VAJ
Feature: Invoice process Request Creation to Vendor adjustment journal (payable)

Background:
  Given Navigate to Test Enviroment

  @VAJ_payableadjusment_Creation_Cancellation
  Scenario: Creation of Vendor adjustment journal for payable (cancel)feature

    Given Check whether the user able Navigate to landing Page
    And Verify whether user able to click on Hamburger Icon
    And User able to Click on Finance menu from the landing page
    And User able to Click on Accounts Payable sub menu from finance
    And User able to Click on Invoice Process sub menu from accounts payable
    And User able to Click on Vendor Adjustment Journal  menu
    And User able to Click on Refresh icon from vaj page
    And User able to Click on Create icon from vaj page
    And User able to Click on Payable Adjustment icon from selection box
    And User able to Fill on Accounting centre on Payable from invoice cart
    And User able to  Click on Accounting centre name shown below from the autocomplete box
    And User able to Click on Vendor autocomplete box from invoce cart
    And User able to Fill on Vendor on Payable
    And User able to  Click on Vendor name shown below 
    And User able to Click on Document text box
    And User able to Fill the name on Document Number for payable adjustment
    And User able to Click on Search icon in the invoice cart
    And User able to doubleclick the selected payable id
    And User able to click on Post option button
    And User able to Click the Drop down selection box from vendor details tabular box
    #And User able to Click the Gross amount from the drop down box 
    And User able to Click the Adjustable box for paid text box
    And User able to Fill the Adjustable paid amount from the amount box
    And User able to Click the narration text box for payable adjustment box
    And User able to Fill the narration text box for payable adjustment  box
    And User able to Click the remark option text box
    And User able to Fill the remark option text box
    And User able to Click save as draft option button
    And User able to Click save as OK option
    And User able to Click on refresh icon again from the vaj page
    And User able to Click on tablular input box from the desired jv no 
    And User able to Click on Edit icon from input box
    And User able to Click on View JV icon
    And User able to Click on Download excel icon
    And User able to Click on Close view icon
    And User able to Click on Submit icon
    And User able to Click on YES icon 
    And User able to Click on Ok icon
    And User able to Click on refresh icon from the vaj page
    And User able to Click on tab input box
    And User able to Click cancel icon
    And User able to Click the remark text box
    And User able to Fill the remark text box
    Then User able to Click Yes button for cancel option
 
 @VAJ_payableadjusment_Creation_1stlevelapproval
  Scenario: Creation of Vendor adjustment journal for payable feature
    Given Check whether the user able Navigate to landing Page
    And Verify whether user able to click on Hamburger Icon
    And User able to Click on Finance menu from the landing page
    And User able to Click on Accounts Payable sub menu from finance
    And User able to Click on Invoice Process sub menu from accounts payable
    And User able to Click on Vendor Adjustment Journal  menu
    And User able to Click on Refresh icon from vaj page
    And User able to Click on Create icon from vaj page
    And User able to Click on Payable Adjustment icon from selection box
    And User able to Fill on Accounting centre autocomplete box from invoice cart
    And User able to  Click on Accounting centre name shown below from the autocomplete box
    And User able to Click on Vendor autocomplete box from invoce cart
    And User able to Fill on Vendor autocomplete box
    And User able to  Click on Vendor name shown below 
    And User able to Click on Document text box
    And User able to Fill the name on Document text box for payable adjustment
    And User able to Click on Search icon in the invoice cart
    And User able to doubleclick the selected payable id
    And User able to click on Post option button
    And User able to Click the Drop down selection box from vendor details tabular box
    And User able to Click the Adjustable box for paid text box
    And User able to Fill the Adjustable paid amount from the amount box
    And User able to Click the narration text box for payable adjustment box
    And User able to Fill the narration text box for payable adjustment  box
    And User able to Click the remark option text box
    And User able to Fill the remark option text box
    And User able to Click save as draft option button
    And User able to Click save as OK option
    And User able to Click on refresh icon again from the vaj page
    And User able to Click on tablular input box from the desired jv no 
    And User able to Click on Edit icon from input box
    And User able to Click on View JV icon
    And User able to Click on Download excel icon
    And User able to Click on Close view icon
    And User able to Click on Submit icon
    And User able to Click on YES icon 
    And User able to Click on Ok icon
    And User able to Click on refresh icon from the vaj page
    And User able to Click on Profile drop Down panel
    And User able to Click sign out button from profile drop down panel
    #1st level approval hvs user
    And Check whether the user able Navigate to landing Page and sign in
    And User able to Click the ID input box 
    And User able to Click Approve from the input ID box
    And User able to Click the close tab from the workbench page for hvs user 
    And User able to Click on Profile drop Down panel for hvs user 
    And User able to Click sign out button for hvs for hvs user
    #2nd level rejection balaji user
    And Check whether the user able Navigate to landing Page and sign in for the next account
    And User able to Click the ID input box again
    And User able to Click remark text box from the workbench page for user balaji
    And User able to Fill remark text box from the workbench page for user balaji
    And User able to Click Reject option in the input ID box
    And User able to click Ok Button
    And User able to Click action taken button form the workbench page
    And User able to Click the rejected tab input box
    And User able to Click trace icon
    Then User able to Close trace tab 
    Then User able to Click on Profile drop Down panel for hvs user 
    Then User able to Click sign out button for hvs for hvs user 

 @VAJ_payableadjusment_Creation_2ndlevelapproval
   Scenario: Creation of Vendor adjustment journal two level approval 
    Given Check whether the user able Navigate to landing Page
    And Verify whether user able to click on Hamburger Icon
    And User able to Click on Finance menu from the landing page
    And User able to Click on Accounts Payable sub menu from finance
    And User able to Click on Invoice Process sub menu from accounts payable
    And User able to Click on Vendor Adjustment Journal  menu
    And User able to Click on Refresh icon from vaj page
    And User able to Click on the input ID tab for the rejected draft
    And User able to Click on the Edit icon for the rejected draft
    And User able to Click on Submit icon
    And User able to Click on YES icon 
    And User able to Click on Ok icon
    And User able to Click on refresh icon from the vaj page
    And User able to Click on Profile drop Down panel
    And User able to Click sign out button from profile drop down panel
    #1st level approval hvs user
    And Check whether the user able Navigate to landing Page and sign in
    And User able to Click the ID input box 
    And User able to Click Approve from the input ID box
    And User able to Click the close tab from the workbench page for hvs user 
    And User able to Click on Profile drop Down panel for hvs user 
    And User able to Click sign out button for hvs for hvs user
    #2nd level Approval balaji user
    And Check whether the user able Navigate to landing Page and sign in for the next account
    And User able to Click the ID input box again
    And User able to Click Approve option in the input ID box
    And User able to click Ok Button for Approval
    And User able to Click action taken button form the workbench page
    And User able to Click the Approved tab input box
    And User able to Click trace icon
    Then User able to Close trace tab 
    Then User able to Click on Profile drop Down panel for hvs user 
    Then User able to Click sign out button for hvs for hvs user 

@VAJ_payableadjusment_Creation_bothlevelapproval
  Scenario: Creation of Vendor adjustment journal for payable feature
    Given Check whether the user able Navigate to landing Page
    And Verify whether user able to click on Hamburger Icon
    And User able to Click on Finance menu from the landing page
    And User able to Click on Accounts Payable sub menu from finance
    And User able to Click on Invoice Process sub menu from accounts payable
    And User able to Click on Vendor Adjustment Journal  menu
    And User able to Click on Refresh icon from vaj page
    And User able to Click on Create icon from vaj page
    And User able to Click on Payable Adjustment icon from selection box
    And User able to Fill on Accounting centre autocomplete box from invoice cart
    And User able to  Click on Accounting centre name shown below from the autocomplete box
    And User able to Click on Vendor autocomplete box from invoce cart
    And User able to Fill on Vendor autocomplete box
    And User able to  Click on Vendor name shown below 
    And User able to Click on Document text box
    And User able to Fill the name on Document text box for payable adjustment
    And User able to Click on Search icon in the invoice cart
    And User able to doubleclick the selected payable id
    And User able to click on Post option button
    And User able to Click the Drop down selection box from vendor details tabular box
    And User able to Click the Adjustable box for paid text box
    And User able to Fill the Adjustable paid amount from the amount box
    And User able to Click the narration text box for payable adjustment box
    And User able to Fill the narration text box for payable adjustment  box
    And User able to Click the remark option text box
    And User able to Fill the remark option text box
    And User able to Click save as draft option button
    And User able to Click save as OK option
    And User able to Click on refresh icon again from the vaj page
    And User able to Click on tablular input box from the desired jv no 
    And User able to Click on Edit icon from input box
    And User able to Click on View JV icon
    And User able to Click on Download excel icon
    And User able to Click on Close view icon
    And User able to Click on Submit icon
    And User able to Click on YES icon 
    And User able to Click on Ok icon
    And User able to Click on refresh icon from the vaj page
    And User able to Click on Profile drop Down panel
    And User able to Click sign out button from profile drop down panel
    #1st level approval hvs user
    And Check whether the user able Navigate to landing Page and sign in
    And User able to Click the ID input box 
    And User able to Click Approve from the input ID box
    And User able to Click the close tab from the workbench page for hvs user 
    And User able to Click on Profile drop Down panel for hvs user 
    And User able to Click sign out button for hvs for hvs user
    #2nd level Approval balaji user
    And Check whether the user able Navigate to landing Page and sign in for the next account
    And User able to Click the ID input box again
    And User able to Click Approve option in the input ID box
    And User able to click Ok Button for Approval
    And User able to Click action taken button form the workbench page
    And User able to Click the Approved tab input box
    And User able to Click trace icon
    Then User able to Close trace tab
    Then User able to Click on Profile drop Down panel for hvs user 
    Then User able to Click sign out button for hvs for hvs user 
    




