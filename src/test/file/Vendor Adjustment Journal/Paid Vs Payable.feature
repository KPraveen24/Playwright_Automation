@smoke @VAJ @Account_Payable @VAJ_Creation_Cancellation
Feature: Invoice process Request Creation to Vendor adjustment journal (Paid Vs Payable)

Background:
  Given Navigate to Test Enviroment


  Scenario: Creation of Vendor adjustment journal for Paid Vs Payable

    Given Check whether the user able Navigate to landing Page
    And Verify whether user able to click on Hamburger Icon
    And User able to Click on Finance menu from the landing page
    And User able to Click on Accounts Payable sub menu from finance
    And User able to Click on Invoice Process sub menu from accounts payable
    And User able to Click on Vendor Adjustment Journal  menu
    And User able to Click on Refresh icon from vaj page
    And User able to Click on Create icon from vaj page
    And User able to Click on Paid vs Payment icon from selection box
    And User able to Fill on Accounting centre autocomplete box from invoice cart
    And User able to  Click on Accounting centre name shown below from the autocomplete box
    And User able to Click on Vendor autocomplete box from invoce cart
    And User able to Fill on Vendor autocomplete box
    And User able to  Click on Vendor name shown below 
    And User able to Click on Document text box
    And User able to Fill the name on Document text box
    And User able to Click on Search icon in the invoice cart
    And User able to doubleclick the selected id 
    And User able to click on Post option button
    And User able to click on Cart button 
    And User able to Fill on Payable Vendor autocomplete box
    And User able to  Click on Payable Vendor name shown below
    And User able to Click on Payable Document text box
    And User able to Fill the name on Payable Document text box
    And User able to Click on Search icon for payable ID from the cart menu
    And User able to doubleclick the selected Payable id
    And User able to click on post option button below
    And User able to Click the Maximize option for paid text box 
    And User able to Click the Adjustable box for paid text box
    And User able to Fill the Adjustable paid amount from the amount box
    And User able to Click the narration text box
    And User able to Fill the narration text box
    And User able to Click the Minimize button for paid text box
    And User able to Click the Maximize option for payable box
    And User able to Click the Adjustable payable amount 
    And User able to Fill the Adjustable payable amount 
    And User able to Click the narration for payable text box
    And User able to Fill the narration for payable text box
    And User able to Click the Minimize payable button for paid
    And User able to Click the remark option text box
    And User able to Fill the remark option text box
    And User able to Click save as draft option button
    And User able to Click save as OK option
    And User able to Click on refresh icon again from the vaj page
    #And User able to Click on JV no text box icon
    #And User able to Fill on JV no text box icon
    And User able to Click on tablular input box 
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
 
  Scenario: Creation of Vendor Adjustment Journal by Rejection

    Given Check whether the user able Navigate to landing Page
    And Verify whether user able to click on Hamburger Icon
    And User able to Click on Finance menu from the landing page
    And User able to Click on Accounts Payable sub menu from finance
    And User able to Click on Invoice Process sub menu from accounts payable
    And User able to Click on Vendor Adjustment Journal  menu
    And User able to Click on Refresh icon from vaj page
    And User able to Click on Create icon from vaj page
    And User able to Click on Paid vs Payment icon from selection box
    And User able to Fill on Accounting centre autocomplete box from invoice cart
    And User able to  Click on Accounting centre name shown below from the autocomplete box
    And User able to Click on Vendor autocomplete box from invoce cart
    And User able to Fill on Vendor autocomplete box
    And User able to  Click on Vendor name shown below 
    And User able to Click on Document text box
    And User able to Fill the name on Document text box
    And User able to Click on Search icon in the invoice cart
    And User able to doubleclick the selected id 
    And User able to click on Post option button
    And User able to click on Cart button 
    And User able to Fill on Payable Vendor autocomplete box
    And User able to  Click on Payable Vendor name shown below
    And User able to Click on Payable Document text box
    And User able to Fill the name on Payable Document text box
    And User able to Click on Search icon for payable ID from the cart menu
    And User able to doubleclick the selected Payable id
    And User able to click on post option button below
    And User able to Click the Maximize option for paid text box 
    And User able to Click the Adjustable box for paid text box
    And User able to Fill the Adjustable paid amount from the amount box
    And User able to Click the narration text box
    And User able to Fill the narration text box
    And User able to Click the Minimize button for paid text box
    And User able to Click the Maximize option for payable box
    And User able to Click the Adjustable payable amount 
    And User able to Fill the Adjustable payable amount 
    And User able to Click the narration for payable text box
    And User able to Fill the narration for payable text box
    And User able to Click the Minimize payable button for paid
    And User able to Click the remark option text box
    And User able to Fill the remark option text box
    And User able to Click save as draft option button
    And User able to Click save as OK option
    And User able to Click on refresh icon again from the vaj page
    #And User able to Click on Filter icon from vaj page
    #And User able to Click on JV no text box icon
    #And User able to Fill on JV no text box icon
    And User able to Click on tablular input box 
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

 Scenario: Creation of Vendor adjustment journal Approval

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

@VAJ_Creation_both_LevelApproval
 Scenario: Creation of Vendor adjustment journal two level approval 
    Given Check whether the user able Navigate to landing Page
    And Verify whether user able to click on Hamburger Icon
    And User able to Click on Finance menu from the landing page
    And User able to Click on Accounts Payable sub menu from finance
    And User able to Click on Invoice Process sub menu from accounts payable
    And User able to Click on Vendor Adjustment Journal  menu
    And User able to Click on Refresh icon from vaj page
    And User able to Click on Create icon from vaj page
    And User able to Click on Paid vs Payment icon from selection box
    And User able to Fill on Accounting centre autocomplete box from invoice cart
    And User able to  Click on Accounting centre name shown below from the autocomplete box
    And User able to Click on Vendor autocomplete box from invoce cart
    And User able to Fill on Vendor autocomplete box
    And User able to  Click on Vendor name shown below 
    And User able to Click on Document text box
    And User able to Fill the name on Document text box
    And User able to Click on Search icon in the invoice cart
    And User able to doubleclick the selected id 
    And User able to click on Post option button
    And User able to click on Cart button 
    And User able to Fill on Payable Vendor autocomplete box
    And User able to  Click on Payable Vendor name shown below
    And User able to Click on Payable Document text box
    And User able to Fill the name on Payable Document text box
    And User able to Click on Search icon for payable ID from the cart menu
    And User able to doubleclick the selected Payable id
    And User able to click on post option button below
    And User able to Click the Maximize option for paid text box 
    And User able to Click the Adjustable box for paid text box
    And User able to Fill the Adjustable paid amount from the amount box
    And User able to Click the narration text box
    And User able to Fill the narration text box
    And User able to Click the Minimize button for paid text box
    And User able to Click the Maximize option for payable box
    And User able to Click the Adjustable payable amount 
    And User able to Fill the Adjustable payable amount 
    And User able to Click the narration for payable text box
    And User able to Fill the narration for payable text box
    And User able to Click the Minimize payable button for paid
    And User able to Click the remark option text box
    And User able to Fill the remark option text box
    And User able to Click save as draft option button
    And User able to Click save as OK option
    And User able to Click on refresh icon again from the vaj page
    #And User able to Click on Filter icon from vaj page
    #And User able to Click on JV no text box icon  
    #And User able to Fill on JV no text box icon
    And User able to Click on tablular input box 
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




   


    
    



    
    

