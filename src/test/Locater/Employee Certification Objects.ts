
export default class Employee_Certification_Object {

public static LoginPage = {
  
      Otheruser: '//a[text()="Other User"]',
      Username: '#username',
      Password: '#password-field',
      Loginbutton: '#login-submit',
      User_Name : '//*[@class="user_name"]',
      Time_User_Login: '//*[@class="currentdatetime"]'
  
    };

    public static signout = {

        Home : '//*[@class="fa fa-home"]',
        signout_dropdown : '//*[@id="profiledropdownbtn"]',
        signout : '//*[text()="Sign Out"]',
    
      };
  
    public static Navigation = {

        Employee_Certification: '//*[text()="Employee Certification"]',

    };

    public static Advance_Search = {

        Document_clear : '(//*[@title="clear"])[1]',
        Document : '(//*[@id="ddlBRDocument"])[1]',
        Drop_down_select : '(//*[@class="mat-option-text"]/*)[1]',
        Document_No : '(//*[@id="txtCertificate"])',
        Job : '(//*[@id="ddlJobList"])',
        Vendor : '(//*[@id="ddlVendorList"])',
        search: '(//*[@id="btnAdd"])',
        Close : '(//*[@id="btnClose"])',
        Document_Type : '(//*[@id="ddlBRDocument1"])', 
        Invoice_Reg_Type : '(//*[@id="ddlBRDocument3"])',
        select : '(//*[@class="mat-option-text"]/*)[1]',  

      };

    public static Alert = {
        Header : '//h1',
        Details : '(//*//p)[3]',
        ok : '//*[text()="Ok"]',
        Yes : '//*[text()="Yes"]',
        };

    public static Function = {

        Certified : '(//*[@title="Employee Certification"])[2]',
        Tab_Employee_Certification : '(//*[text()=" Employee Certification "])',
        Tab_Rejects : '//*[text()=" Rejects "]',
        Invoice_Number: '(//*[@id="accountsPayableId42"])',
        MouseOver_Order_Number: '(//*[@class="eip-link"])',
        selectcheckbox : '(//*[@class="k-checkbox ng-star-inserted"])[1]',
        calendar : '(//*[contains(@class,"k-i-calendar")])[1]',
        Today : '(//*[contains(@class,"k-today")])[1]',
        Details_Header : '//*[contains(@class,"k-column-title")]',
        Details_Header_Matched : '//td//*[contains(@class,"ng-star-inserted")]',

    }
    }
