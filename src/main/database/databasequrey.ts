export class databasequrey {

public static LR_Number : String

public static Query = {

	Invoice_Registration : `select top 1 MUSER_Login_Name,HMRN_PO_Number,HMRN_Job_Code,HMRN_BA_Code,HMRN_MRN_Number
	  from EIP40SCM.WHS.WRH_H_MRN with (Nolock)
		inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = HMRN_Job_Code  
		inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) ON LFRDO_FR_Code = LUJFR_FR_Code
							and LFRDO_DT_Code = 30023 and LFRDO_DOPT_Code = 'c' 
		and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
		INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID And MUSER_ISActive = 'Y'
		where HMRN_Invoice_Registration_Tag = 'N' and HMRN_DS_Code = 3 and HMRN_Company_Code = 1
		and HMRN_PO_Number is not null and HMRN_PO_Number <> ''
		and hmrn_mrn_date >= '01-Jan-2023'
		and HMRN_Reversed_Value is NULL
		and not exists (select * from EIP40FIN.ACP.FAS_D_Ledger_Register_Vendor with (Nolock)
		where DLRV_MRN_Number = HMRN_MRN_Number and HMRN_Company_Code = DLRV_Company_Code)
		and Not exists (select * from eip40glm.mdm.BAM_Vendor_Master where BVM_Vendor_code = MUSER_Reference_ID) `,

	Invoice_Registration_Edit_Cancel : `select top 1 MUSER_Login_Name,HLRV_PO_Number
	  from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
	  inner join EIP40FIN.ACP.FAS_H_Ledger_Register_Vendor with (Nolock) on HLRV_LR_Number = TLREG_LR_Number
		inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
		inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) ON LFRDO_FR_Code = LUJFR_FR_Code
							and LFRDO_DT_Code = 30023 and LFRDO_DOPT_Code = 'c' 
		and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
		INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID And MUSER_ISActive = 'Y'
		where TLREG_DS_Code in (1,41) and TLREG_LR_Date >= '01-Jan-2023' order by TLREG_Updated_On desc `,

	Invoice_Registration_Advance_Creation : `		
		IF OBJECT_ID('tempdb..#Filtered_PO') IS NOT NULL
			DROP TABLE #Filtered_PO;

		IF OBJECT_ID('tempdb..#Temp_PO_Details') IS NOT NULL
			DROP TABLE #Temp_PO_Details;
		SELECT 
			HPO_PO_Number,
			HPO_Job_Code,
			HPO_PO_Date,
			HPO_PO_Net_Value,
			HPO_Currency_Code
		INTO #Filtered_PO
		FROM EIP40SCM.PRC.ord_H_purchase_orders WITH (NOLOCK)
		WHERE 
			HPO_PO_Date >= '2020-01-01'
			AND HPO_PO_Net_Value > 1000 
			AND HPO_Currency_Code = 72
			AND HPO_Company_Code = 1;			

		SELECT TOP 1 
			HPO.HPO_PO_Number, 
			HPO.HPO_Job_Code
		INTO #Temp_PO_Details
		FROM #Filtered_PO HPO
		INNER JOIN EIP40SCM.WHS.WRH_H_MRN MRN WITH (NOLOCK)
			ON HPO.HPO_PO_Number = MRN.HMRN_PO_Number
			AND MRN.HMRN_DS_Code = 3
			AND MRN.HMRN_Company_Code = 1
		INNER JOIN EIP40SCM.PRC.ORD_D_PO_Payment_Terms PT WITH (NOLOCK)
			ON HPO.HPO_PO_Number = PT.DPOPT_PO_Number 
		INNER JOIN EIP40GLM.MDM.GEM_M_Transaction_Details MTD WITH (NOLOCK)
			ON MTD.MTD_Trans_Type_Code = PT.DPOPT_Ref_Date_Type_Code 
			AND MTD.MTD_Trans_Detail_Code = PT.DPOPT_Ref_Date_Type_Detail_Code
		INNER JOIN eip40glm.MDM.GEM_M_PT_Events EV WITH (NOLOCK)
			ON EV.MPTE_Event_Code = PT.DPOPT_Event_Code
		INNER JOIN eip40glm.MDM.GEM_M_PT_Event_Category CAT WITH (NOLOCK)
			ON EV.MPTE_Event_Category_Code = CAT.MPTEC_Event_Category_Code
		WHERE 
			CAT.MPTEC_Is_Advance_Category = 'Y'
			AND NOT EXISTS (
				SELECT 1
				FROM EIP40FIN.ACP.FAS_H_Ledger_Register_Vendor HLRV WITH (NOLOCK)
				INNER JOIN EIP40FIN.ACP.FAS_T_Ledger_register TLREG WITH (NOLOCK)
					ON TLREG.TLREG_LR_Number = HLRV.HLRV_LR_Number
					AND TLREG.TLREG_DS_Code <> 8
				WHERE HLRV.HLRV_PO_Number = HPO.HPO_PO_Number
			);

		SELECT TOP 1 
			U.MUSER_Login_Name,
			TPD.HPO_PO_Number
		FROM #Temp_PO_Details TPD
		INNER JOIN eip40awm.ACS.ACS_L_User_Job_Functional_Roles UR WITH (NOLOCK)
			ON UR.LUJFR_Job_Code = TPD.HPO_Job_Code
			AND UR.LUJFR_ISActive = 'Y'
		INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations DO WITH (NOLOCK)
			ON DO.LFRDO_FR_Code = UR.LUJFR_FR_Code
			AND DO.LFRDO_DT_Code = 30023 
			AND DO.LFRDO_DOPT_Code = 'C' 
			AND DO.LFRDO_ISActive = 'Y'
		INNER JOIN eip40awm.ACS.ACS_M_Users U WITH (NOLOCK)
			ON U.MUSER_User_ID = UR.LUJFR_User_ID
			AND U.MUSER_ISActive = 'Y'
			AND U.MUSER_Company_Code = 1
		LEFT JOIN eip40glm.mdm.BAM_Vendor_Master VM WITH (NOLOCK)
			ON VM.BVM_Vendor_code = U.MUSER_Reference_ID
		WHERE VM.BVM_Vendor_code IS NULL
 				`,

	Invoice_Registration_Installation_Creation : `						
				IF OBJECT_ID('tempdb..#Temp_PO_Details') IS NOT NULL
					DROP TABLE #Temp_PO_Details;

				IF OBJECT_ID('tempdb..#ExcludedPOs') IS NOT NULL
					DROP TABLE #ExcludedPOs;

				SELECT DISTINCT HLRV.HLRV_PO_Number
				INTO #ExcludedPOs
				FROM EIP40FIN.ACP.FAS_H_Ledger_Register_Vendor HLRV WITH (NOLOCK)
				INNER JOIN EIP40FIN.ACP.FAS_T_Ledger_register TLREG WITH (NOLOCK)
					ON TLREG.TLREG_LR_Number = HLRV.HLRV_LR_Number
				WHERE TLREG.TLREG_DS_Code <> 8;

				SELECT TOP 1 
					HPO.HPO_PO_Number, 
					HPO.HPO_Job_Code, 
					MTD.MTD_Trans_Type_Desc
				INTO #Temp_PO_Details
				FROM (
					SELECT HPO_PO_Number, HPO_Job_Code, HPO_PO_Date
					FROM EIP40SCM.PRC.ord_H_purchase_orders WITH (NOLOCK)
					WHERE 
						HPO_PO_Date >= '2022-01-01'
						AND HPO_PO_Net_Value > 1000
						AND HPO_Currency_Code = 72
				) HPO
				INNER JOIN EIP40SCM.WHS.WRH_H_MRN MRN WITH (NOLOCK)
					ON HPO.HPO_PO_Number = MRN.HMRN_PO_Number
					AND MRN.HMRN_DS_Code = 3
				INNER JOIN EIP40SCM.PRC.ORD_D_PO_Payment_Terms DPT WITH (NOLOCK)
					ON HPO.HPO_PO_Number = DPT.DPOPT_PO_Number
				INNER JOIN EIP40GLM.MDM.GEM_M_Transaction_Details MTD WITH (NOLOCK)
					ON MTD.MTD_Trans_Type_Code = DPT.DPOPT_Ref_Date_Type_Code
					AND MTD.MTD_Trans_Detail_Code = DPT.DPOPT_Ref_Date_Type_Detail_Code
				INNER JOIN eip40glm.MDM.GEM_M_PT_Events EVT WITH (NOLOCK)
					ON EVT.MPTE_Event_Code = DPT.DPOPT_Event_Code
				INNER JOIN eip40glm.MDM.GEM_M_PT_Event_Category CAT WITH (NOLOCK)
					ON EVT.MPTE_Event_Category_Code = CAT.MPTEC_Event_Category_Code
				LEFT JOIN #ExcludedPOs Ex
					ON Ex.HLRV_PO_Number = HPO.HPO_PO_Number
				WHERE 
					CAT.MPTEC_Is_Advance_Category = 'I'
					AND Ex.HLRV_PO_Number IS NULL
				ORDER BY HPO.HPO_PO_Date DESC;

				SELECT TOP 1 
					U.MUSER_Login_Name,
					TPD.HPO_PO_Number,
					TPD.MTD_Trans_Type_Desc
				FROM #Temp_PO_Details TPD
				INNER JOIN eip40awm.ACS.ACS_L_User_Job_Functional_Roles UR WITH (NOLOCK)
					ON UR.LUJFR_Job_Code = TPD.HPO_Job_Code
					AND UR.LUJFR_ISActive = 'Y'
				INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations DO WITH (NOLOCK)
					ON DO.LFRDO_FR_Code = UR.LUJFR_FR_Code
					AND DO.LFRDO_DT_Code = 30023
					AND DO.LFRDO_DOPT_Code = 'C'
					AND DO.LFRDO_ISActive = 'Y'
				INNER JOIN eip40awm.ACS.ACS_M_Users U WITH (NOLOCK)
					ON U.MUSER_User_ID = UR.LUJFR_User_ID
					AND U.MUSER_ISActive = 'Y'
				LEFT JOIN eip40glm.mdm.BAM_Vendor_Master BVM WITH (NOLOCK)
					ON BVM.BVM_Vendor_code = U.MUSER_Reference_ID
				WHERE BVM.BVM_Vendor_code IS NULL;
				`,

    Invoice_Registration_DS_Code : `select top 1 TLREG_DS_Code from eip40fin.acp.fas_t_ledger_register order by TLREG_Updated_On desc`,

	Invoice_Registration_View : `select top 1 MUSER_Login_Name, TLREG_LR_Number  from eip40fin.acp.fas_t_ledger_register
	inner join EIP40AWM.ACS.ACS_M_Users on MUSER_User_ID = TLREG_Inserted_By
	order by TLREG_Updated_On desc`,

	Invoice_Registration_Inprogress_View : `select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_Job_Code  from eip40fin.acp.fas_t_ledger_register
	inner join EIP40AWM.ACS.ACS_M_Users on MUSER_User_ID = TLREG_Inserted_By
	Where TLREG_DS_Code in (4,19) and MUSER_Login_Name <> 'FASPRJ' and TLREG_Company_Code = 1
	and Not Exists (select * from eip40glm.mdm.BAM_Vendor_Master where BVM_Vendor_code = MUSER_Reference_ID)
	order by TLREG_Updated_On desc `,

	Invoice_Registration_Disbursed_View : `select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_Job_Code  from eip40fin.acp.fas_t_ledger_register
	inner join EIP40AWM.ACS.ACS_M_Users on MUSER_User_ID = TLREG_Inserted_By
	where TLREG_DS_Code = 7 and MUSER_Login_Name <> 'FASPRJ' and TLREG_Company_Code = 1
	order by TLREG_Updated_On desc`,

	Invoice_Registration_Rejection_View : `select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_Job_Code  from eip40fin.acp.fas_t_ledger_register
	inner join EIP40AWM.ACS.ACS_M_Users on MUSER_User_ID = TLREG_Inserted_By
	where TLREG_DS_Code = 13 and MUSER_Login_Name <> 'FASPRJ' and TLREG_Company_Code = 1
	order by TLREG_Updated_On desc`,

	Invoice_Registration_Partly_Created_View : `DROP TABLE IF EXISTS #TEMP_EBR_JOURNAL_CREATED_BILL_CANCEL_REJECTED,#TEMP 
		SELECT HBILL_COMPANY_CODE,B.HWO_BA_CODE, HLRV_WO_NUMBER WO_NUMBER, DLRV_WO_BILL_NUMBER BILL_NUMBER, HBILL_BILL_DATE BILL_DATE, TLREG_LR_NUMBER EBR_NUMBER, TLREG_LR_DATE EBR_DATE,
					  TLREG_DS_CODE EBR_DS_CODE, MDOCS_DESCRIPTION EBR_STATUS, HBILL_DS_CODE BILL_DS_CODE, DMS_DESCRIPTION BILL_STATUS,HLRV_INVOICE_AMOUNT,
					  HBILL_DT_CODE, TLREG_GROSS_AMOUNT,B.HWO_WOT_CODE,MUSER_Login_Name,
					  ROW_NUMBER() OVER (PARTITION BY DLRV_WO_BILL_NUMBER ORDER BY DLRV_WO_BILL_NUMBER,  TLREG_LR_DATE DESC) EBR_CREATED_SLNO
			   INTO #TEMP_EBR_JOURNAL_CREATED_BILL_CANCEL_REJECTED
			   FROM EIP40FIN.ACP.FAS_T_LEDGER_REGISTER A
					  INNER JOIN EIP40FIN.ACP.FAS_H_LEDGER_REGISTER_VENDOR ON HLRV_LR_NUMBER = TLREG_LR_NUMBER 
					  INNER JOIN EIP40FIN.ACP.FAS_D_LEDGER_REGISTER_VENDOR ON DLRV_LR_NUMBER = HLRV_LR_NUMBER
					  INNER JOIN EIP40SCM.WOM.SER_H_BILLS ON HBILL_BILL_NUMBER = DLRV_WO_BILL_NUMBER AND HBILL_DS_CODE IN (16)
					  INNER JOIN EIP40SCM.WOM.ORD_H_WORK_ORDERS B ON HWO_WO_NUMBER = HBILL_WO_NUMBER
					  INNER JOIN EIP40FIN.COM.GEN_M_DOCUMENT_STATUS ON MDOCS_DT_CODE = TLREG_DT_CODE AND MDOCS_DS_CODE = TLREG_DS_CODE
					  INNER JOIN EIP40SCM.COM.DOC_M_STATUS ON DMS_DT_CODE = HBILL_DT_CODE AND DMS_DS_CODE = HBILL_DS_CODE
					  Inner Join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on 	LUJFR_Job_Code = TLREG_Job_Code
					  inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
					  INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
					  where TLREG_Company_Code = 1
					  And LFRDO_DT_Code = 30024 and LFRDO_DOPT_Code = 'c' and LFRDO_FR_Code = '1034'
					  and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y' and MUSER_ISActive = 'Y'
					  order by TLREG_Inserted_On desc
					 SELECT DISTINCT top 1 EBR_NUMBER,MUSER_Login_Name INTO #TEMP
						FROM #TEMP_EBR_JOURNAL_CREATED_BILL_CANCEL_REJECTED A
						WHERE EBR_CREATED_SLNO = 1
							AND EBR_DS_CODE IN (46)
			 		SELECT * FROM #TEMP`,

	Invoice_Registration_PVC_EBR_View : `select top 1 MUSER_Login_Name,TLREG_LR_Number from EIP40FIN.ACP.FAS_T_Ledger_Register
	Inner Join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) 	
		on LUJFR_Job_Code = TLREG_Job_Code
		AND TLREG_Company_Code = 1
		and LUJFR_ISActive = 'Y'
	inner join Eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) 
		on LUJFR_FR_Code = LFRDO_FR_Code
		and LFRDO_ISActive = 'Y' 
	INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) 
		ON MUSER_User_ID = LUJFR_User_ID
		AND MUSER_ISActive = 'Y'
	where LFRDO_DT_Code = 30022 
		and LFRDO_DOPT_Code = 'V' 
		AND TLREG_LR_Number like '%PVC%'
		AND TLREG_ISLocked = 'N'
		Order by TLREG_Updated_On desc`,

	Invoice_Registration_Direct_Purchase_EBR_View : `select top 1 MUSER_Login_Name,TLREG_LR_Number from EIP40FIN.ACP.FAS_T_Ledger_Register
	inner join EIP40FIN.ACP.FAS_H_Ledger_Register_Vendor with (Nolock)
		on TLREG_LR_Number = HLRV_LR_Number
		and HLRV_Company_Code =1
	Inner Join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) 	
		on LUJFR_Job_Code = TLREG_Job_Code
		AND TLREG_Company_Code = 1
		and LUJFR_ISActive = 'Y'
	inner join Eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) 
		on LUJFR_FR_Code = LFRDO_FR_Code
		and LFRDO_ISActive = 'Y' 
	INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) 
		ON MUSER_User_ID = LUJFR_User_ID
		AND MUSER_ISActive = 'Y'
	where LFRDO_DT_Code = 30022 
		and LFRDO_DOPT_Code = 'V' 
		and HLRV_Order_Type_Code = 0
		AND TLREG_ISLocked = 'N'
		Order by TLREG_Updated_On desc`,

    Hold_and_Release : `select top 1 MUSER_Login_Name,tlreg_lr_number,tlreg_vendor_code,tlreg_job_code,tlreg_currency_code,TLREG_Updated_On,TLREG_DS_Code from eip40fin.acp.fas_t_ledger_register with (Nolock)
    INNER JOIN eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) 
			ON LUJFR_Job_Code = tlreg_job_code  
    inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock)
			ON LFRDO_FR_Code = LUJFR_FR_Code and LFRDO_DT_Code in (30142)
			and LFRDO_DOPT_Code = 'C' 
			and LFRDO_ISActive = 'Y' 
			and LUJFR_ISActive = 'Y'
    INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) 
		ON MUSER_User_ID = LUJFR_User_ID
    where tlreg_ds_code = 19 
	and tlreg_company_code = 1 
	and (tlreg_lr_number LIKE '%FPI%' OR tlreg_lr_number LIKE '%FSI%')  
    and TLREG_LR_Date >= '01-jan-2024' 
	and TLREG_Balance_Amount > 100 
    and not exists (select * from eip40fin.acp.FAS_T_Vendor_Payment_Hold where TLREG_LR_Number = TVPH_LR_Number and TVPH_DS_Code in (1,3,13,41))
       group by MUSER_Login_Name,tlreg_lr_number,tlreg_vendor_code,tlreg_job_code,tlreg_currency_code,TLREG_Updated_On,TLREG_DS_Code
       order by TLREG_Updated_On asc`,

    Hold_And_Release_Approver : `select top 1 TVPH_VPH_Number,TVPH_DS_Code,TVPH_DT_Code from eip40fin.acp.FAS_T_Vendor_Payment_Hold where TVPH_DS_Code in (1,2) order by TVPH_Updated_On desc `,

    Hold_And_Release_Reject : ` select top 1 MUSER_Login_Name,TVPH_VPH_Number from eip40fin.acp.FAS_T_Vendor_Payment_Hold with (Nolock)
    inner join EIP40AWM.ACS.ACS_M_Users with (Nolock) on TVPH_Inserted_By = MUSER_User_ID 
    where TVPH_DS_Code = 13 order by TVPH_Hold_On desc `,

    Hold_and_Release_Cancel : ` select top 1 MUSER_Login_Name,TVPH_VPH_Number from eip40fin.acp.FAS_T_Vendor_Payment_Hold with (Nolock)
   inner join EIP40AWM.ACS.ACS_M_Users with (Nolock) on TVPH_Inserted_By = MUSER_User_ID 
   where TVPH_DS_Code in (1,41) and TVPH_BR_Type_Code = 1 and TVPH_DT_Code = 30142 and TVPH_ISLocked = 'N' order by TVPH_Hold_On desc `,

   Hold_and_Release_Job_User_Creation : `declare @number varchar (30);
    select top 1 @Number = LUJFR_User_ID 
	 from  eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock)
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations b with (Nolock) ON b.LFRDO_FR_Code = LUJFR_FR_Code
	and b.LFRDO_DT_Code in( 30142) 
	and b.LFRDO_DOPT_Code = 'C' and b.LFRDO_ISActive = 'Y'
    INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID 	and MUSER_ISActive = 'Y' and MUSER_Company_Code = 1
    and not exists (select * from eip40fin.acp.FAS_T_Vendor_Payment_Hold where LUJFR_Job_Code = TVPH_Job_Code and TVPH_DS_Code in (1,3,13,41)) 
    where LUJFR_ISActive = 'Y' 
	select top 1 MUSER_Login_Name ,LUJFR_Job_Code from  eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock)
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations b with (Nolock) ON b.LFRDO_FR_Code = LUJFR_FR_Code
	and b.LFRDO_DT_Code in( 30143) 
	and b.LFRDO_DOPT_Code = 'C' and b.LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
    INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
    where not exists (select * from eip40fin.acp.FAS_T_Vendor_Payment_Hold where LUJFR_Job_Code = TVPH_Job_Code and TVPH_DS_Code in (1,3,13,41)) 
	and MUSER_ISActive = 'Y' and MUSER_User_ID = @Number
	and MUSER_Company_Code = 1 `,

	Hold_and_Release_Job_Cancel : `select top 1 MUSER_Login_Name,TVPH_VPH_Number from eip40fin.acp.FAS_T_Vendor_Payment_Hold with (Nolock)
   inner join EIP40AWM.ACS.ACS_M_Users with (Nolock) on TVPH_Inserted_By = MUSER_User_ID 
   where TVPH_DS_Code in (1,41) and TVPH_BR_Type_Code = 1 and TVPH_DT_Code = 30143 and TVPH_ISLocked = 'N' order by TVPH_Hold_On desc `,


    Hold_and_Release_Releasable_Deductions : ` Drop Table If Exists #Temp_Access_users
    select Distinct  LUJFR_User_ID UserId Into #Temp_Access_users
	 from  eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock)
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations b with (Nolock) ON b.LFRDO_FR_Code = LUJFR_FR_Code
	and b.LFRDO_DT_Code in( 30142) 
	and b.LFRDO_DOPT_Code = 'C' and b.LFRDO_ISActive = 'Y'
    INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID 	and MUSER_ISActive = 'Y' and MUSER_Company_Code = 1
    where LUJFR_ISActive = 'Y' 

	select top 1 MUSER_Login_Name ,TLREG_LR_Number,TLREG_Vendor_Code 
	from EIP40FIN.ACP.FAS_T_Ledger_Register 
	inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on TLREG_Job_Code = LUJFR_Job_Code
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations b with (Nolock) ON b.LFRDO_FR_Code = LUJFR_FR_Code
			and b.LFRDO_DT_Code in( 30146) 
			and b.LFRDO_DOPT_Code = 'C' and b.LFRDO_ISActive = 'Y' 
    INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
	--Inner Join #Temp_Access_users On MUSER_User_ID = UserId
    where not exists (select * from eip40fin.acp.FAS_T_Vendor_Payment_Hold where LUJFR_Job_Code = TVPH_Job_Code and TVPH_DS_Code in (1,3,13,41)) 
	and MUSER_ISActive = 'Y' 
	and MUSER_Company_Code = 1 and TLREG_LR_Date >= '01-jan-2023' and TLREG_Balance_Amount > 1
	and LUJFR_ISActive = 'Y'  and TLREG_DS_Code = 19
	And Exists(Select Top 1 'x' From #Temp_Access_users Where MUSER_User_ID = UserId) `,

    Hold_and_Release_Releasable_Deductions_Edit : ` Drop Table If Exists #Temp_Access_users
    select Distinct  LUJFR_User_ID UserId Into #Temp_Access_users
	 from  eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock)
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations b with (Nolock) ON b.LFRDO_FR_Code = LUJFR_FR_Code
	and b.LFRDO_DT_Code in( 30142) 
	and b.LFRDO_DOPT_Code = 'C' and b.LFRDO_ISActive = 'Y'
    INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID 	and MUSER_ISActive = 'Y' and MUSER_Company_Code = 1
    where LUJFR_ISActive = 'Y' 

	select top 1 MUSER_Login_Name ,TLREG_LR_Number,TLREG_Vendor_Code 
	from EIP40FIN.ACP.FAS_T_Ledger_Register 
	inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on TLREG_Job_Code = LUJFR_Job_Code
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations b with (Nolock) ON b.LFRDO_FR_Code = LUJFR_FR_Code
			and b.LFRDO_DT_Code in( 30146) 
			and b.LFRDO_DOPT_Code = 'C' and b.LFRDO_ISActive = 'Y' 
    INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
	--Inner Join #Temp_Access_users On MUSER_User_ID = UserId
    where not exists (select * from eip40fin.acp.FAS_T_Vendor_Payment_Hold where LUJFR_Job_Code = TVPH_Job_Code and TVPH_DS_Code in (3,13)) 
	and MUSER_ISActive = 'Y' 
	and MUSER_Company_Code = 1 and TLREG_LR_Date >= '01-jan-2023' and TLREG_Balance_Amount > 1
	and LUJFR_ISActive = 'Y'  and TLREG_DS_Code = 19
	And Exists(Select Top 1 'x' From #Temp_Access_users Where MUSER_User_ID = UserId) `,

    Hold_and_Release_Releasable_Cancel : ` select top 1 MUSER_Login_Name,TVPH_VPH_Number from eip40fin.acp.FAS_T_Vendor_Payment_Hold with (Nolock)
   inner join EIP40AWM.ACS.ACS_M_Users with (Nolock) on TVPH_Inserted_By = MUSER_User_ID 
   where TVPH_DS_Code in (1,41) and TVPH_BR_Type_Code = 1 and TVPH_DT_Code = 30146 and TVPH_ISLocked = 'N' order by TVPH_Hold_On desc `,

	Hold_And_Release_Vendor_Hold_Creation : ` Drop Table If Exists #Temp_Access_users
    select Distinct  LUJFR_User_ID UserId Into #Temp_Access_users
	 from  eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock)
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations b with (Nolock) ON b.LFRDO_FR_Code = LUJFR_FR_Code
	and b.LFRDO_DT_Code in( 30142) 
	and b.LFRDO_DOPT_Code = 'C' and b.LFRDO_ISActive = 'Y'
    INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID 	and MUSER_ISActive = 'Y' and MUSER_Company_Code = 1
    where LUJFR_ISActive = 'Y' 

	select top 1 MUSER_Login_Name ,TLREG_Vendor_Code 
	from EIP40FIN.ACP.FAS_T_Ledger_Register 
	inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on TLREG_Job_Code = LUJFR_Job_Code
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations b with (Nolock) ON b.LFRDO_FR_Code = LUJFR_FR_Code
			and b.LFRDO_DT_Code in( 30144) 
			and b.LFRDO_DOPT_Code = 'C' and b.LFRDO_ISActive = 'Y' 
    INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
	--Inner Join #Temp_Access_users On MUSER_User_ID = UserId
    where not exists (select * from eip40fin.acp.FAS_T_Vendor_Payment_Hold where TLREG_Vendor_Code = TVPH_Vendor_Code and TVPH_DS_Code in (1,3,13,41)) 
	and MUSER_ISActive = 'Y' 
	and MUSER_Company_Code = 1 
	and LUJFR_ISActive = 'Y' and TLREG_Vendor_Code like 'PI%'
	And Exists(Select Top 1 'x' From #Temp_Access_users Where MUSER_User_ID = UserId)`,

	Vendor_Hold_Cancel : `select top 1 MUSER_Login_Name,TVPH_VPH_Number from eip40fin.acp.FAS_T_Vendor_Payment_Hold with (Nolock)
   inner join EIP40AWM.ACS.ACS_M_Users with (Nolock) on TVPH_Inserted_By = MUSER_User_ID 
   where TVPH_DS_Code in (1,41) and TVPH_BR_Type_Code = 1 and TVPH_DT_Code = 30144 and TVPH_ISLocked = 'N' order by TVPH_Hold_On desc `,

	Release_Document_Creation : `select top 1 MUSER_Login_Name,TVPH_VPH_Number
	from eip40fin.acp.FAS_T_Vendor_Payment_Hold with (Nolock)
	inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on TVPH_Job_Code = LUJFR_Job_Code
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations b with (Nolock) ON b.LFRDO_FR_Code = LUJFR_FR_Code
			and b.LFRDO_DT_Code in( 30142) 
			and b.LFRDO_DOPT_Code = 'C' and b.LFRDO_ISActive = 'Y' 
    INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
    where not exists (select * from eip40fin.acp.FAS_T_Vendor_Payment_Hold where LUJFR_Job_Code = TVPH_Job_Code and TVPH_BR_Type_Code in (2)) 
	and MUSER_ISActive = 'Y' and TVPH_ISLocked = 'N' and TVPH_Inserted_On >= GETDATE()-360
	and MUSER_Company_Code = 1 and TVPH_BR_Type_Code = 1 and TVPH_DS_Code = 3
	and LUJFR_ISActive = 'Y' `,

	Release_Job_Creation : `SELECT TOP 1 
				MUSER_Login_Name, TVPH_VPH_Number
			FROM 
				eip40fin.acp.FAS_T_Vendor_Payment_Hold WITH (NOLOCK)
			INNER JOIN 
				eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (NOLOCK) 
				ON TVPH_Job_Code = LUJFR_Job_Code
			INNER JOIN 
				eip40awm.ACS.ACS_L_FR_Document_Operations b WITH (NOLOCK)
				ON b.LFRDO_FR_Code = LUJFR_FR_Code
				AND b.LFRDO_DT_Code IN (30143)
				AND b.LFRDO_DOPT_Code = 'C' 
				AND b.LFRDO_ISActive = 'Y'
			INNER JOIN 
				eip40awm.ACS.ACS_M_Users WITH (NOLOCK)
				ON MUSER_User_ID = LUJFR_User_ID
			WHERE 
				MUSER_ISActive = 'Y'
				AND TVPH_ISLocked = 'N'
				-- AND TVPH_Inserted_On >= GETDATE() - 360
				AND MUSER_Company_Code = 1
				AND TVPH_BR_Type_Code = 1
				AND TVPH_DS_Code = 3
				AND TVPH_DT_Code = 30143
				AND LUJFR_ISActive = 'Y'
			ORDER BY 
				TVPH_Inserted_On DESC;`,

		Release_Vendor_Creation : `SELECT TOP 1 
				MUSER_Login_Name, 
				TVPH_VPH_Number			
				FROM EIP40AWM.ACS.ACS_L_FR_Document_Operations LDO
				INNER JOIN EIP40AWM.ACS.ACS_L_User_Job_Functional_Roles UJFR
					ON LDO.LFRDO_FR_Code = UJFR.LUJFR_FR_Code
				INNER JOIN EIP40AWM.ACS.ACS_M_Users MU
					ON MU.MUSER_User_ID = UJFR.LUJFR_User_ID
				INNER JOIN EIP40FIN.ACP.FAS_T_Vendor_Payment_Hold VPH
					ON VPH.TVPH_Hold_By = UJFR.LUJFR_User_ID
					AND VPH.TVPH_Company_Code = 1
				INNER JOIN EIP40GLM.MDM.BAM_M_Business_Associates BA
					ON VPH.TVPH_Vendor_Code = BA.MBA_BA_Code and BA.MBA_Company_Code = 1
					And BA.MBA_ISActive = 'Y'
				WHERE 
					LDO.LFRDO_DT_Code = 30144
					AND LDO.LFRDO_DOPT_Code = 'C'
					AND LDO.LFRDO_ISActive = 'Y'
					AND MU.MUSER_ISActive = 'Y'
					AND VPH.TVPH_DT_Code = 30144 
					AND VPH.TVPH_BR_Type_Code = 1 
					AND VPH.TVPH_DS_Code = 3
					AND BA.MBA_Status in (1,6)
				ORDER BY VPH.TVPH_Updated_On DESC `,

	Release_Releaseable_Deduction : `SELECT TOP 1 
			MUSER_Login_Name, 
			TLREG_LR_Number,
			TLRAB_ND_Code,
			MDTA_Description
		FROM 
			EIP40FIN.ACP.FAS_T_Ledger_Register LR WITH (NOLOCK)
		INNER JOIN 
			EIP40FIN.ACP.FAS_T_Ledger_Register_Gross_Amount_Break_UP GR WITH (NOLOCK)
			ON LR.TLREG_LR_Number = GR.TLRAB_LR_Number 
			AND LR.TLREG_Company_Code = GR.TLRAB_Company_Code
		INNER JOIN 
			EIP40FIN.ACP.FAS_T_Nature_Of_Document ND WITH (NOLOCK)
			ON ND.TNDOC_ND_Code = GR.TLRAB_ND_Code
		INNER JOIN 
			EIP40AWM.ACS.ACS_L_User_Job_Functional_Roles UJFR WITH (NOLOCK)
			ON LR.TLREG_Job_Code = UJFR.LUJFR_Job_Code
		INNER JOIN 
			EIP40AWM.ACS.ACS_M_Users U WITH (NOLOCK)
			ON GR.TLRAB_Inserted_By = U.MUSER_User_ID
		INNER JOIN 
			EIP40AWM.ACS.ACS_L_FR_Document_Operations DO WITH (NOLOCK)
			ON DO.LFRDO_FR_Code = '2916'
			AND DO.LFRDO_DOPT_Code = 'C'
			AND DO.LFRDO_DT_Code = '30146'
		INNER JOIN	EIp40AWM.ACS.ACS_L_FR_DT_Attribute_Operations
			ON DO.LFRDO_DT_Code = LFRAO_DT_Code
		INNER JOIN EIp40AWM.acs.acs_m_functional_roles 
			ON mfr_fr_code=lfrao_fr_code
		INNER JOIN EIp40AWM.acs.ACS_M_Document_Transaction_Attributes
			ON LFRAO_DTA_Code=MDTA_DTA_Code and MDTA_DT_Code=LFRAO_DT_Code 
		WHERE 
			GR.TLRAB_Balance_Amount > 0
			AND ND.TNDOC_ISActive = 'Y'
			AND ND.TNDOC_Is_Recoverable = 'Y'
			AND UJFR.LUJFR_ISActive = 'Y'
			AND U.MUSER_ISActive = 'Y'
			AND U.MUSER_AD_Authentication_Enabled = 'N'
			AND ISNUMERIC(U.MUSER_Reference_ID) = 1
			AND DO.LFRDO_ISActive = 'Y'
			AND LFRAO_DTA_Code = GR.TLRAB_ND_Code
			AND TLREG_DS_Code IN (19,7)
			AND NOT EXISTS (
				SELECT 1 
				FROM EIP40FIN.ACP.FAS_T_Ledger_Register_ND_Release_Request NR WITH (NOLOCK)
				WHERE 
					NR.TLNDR_LR_Number = LR.TLREG_LR_Number 
					AND NR.TLNDR_DS_Code <> 3
			)
		ORDER BY 
			GR.TLRAB_Updated_On DESC `,

	Hold_and_Release_Trace_Releaseable_Deduction : `DROP TABLE IF EXISTS #ForTheDayScrutinizedEBRs;

						SELECT 
							TLREG.TLREG_Company_Code,
							TLREG.TLREG_LR_Number,
							TLREG.TLREG_LR_Date,
							TLREG.TLREG_DT_Code,
							TLREG.TLREG_DS_Code,
							TLREG.TLREG_Gross_Amount,
							TLREG.TLREG_Paid_Amount,
							TLREG.TLREG_Received_Amount,
							TLREG.TLREG_Deduction_Amount,
							TLREG.TLREG_Balance_Amount,
							TLREG.TLREG_Adjusted_So_Far,
							TLREG.TLREG_Is_Hold,
							MAX(APP.TDAPR_Action_On) AS TDAPR_Action_On,
							MAX(APP.TDAPR_Action_By) AS TDAPR_Action_By
						INTO #ForTheDayScrutinizedEBRs
						FROM EIP40FIN.ACP.FAS_T_Ledger_Register TLREG WITH (NOLOCK)
						INNER JOIN EIP40FIN.COM.GEN_T_Document_Approvals APP WITH (NOLOCK)
							ON TLREG.TLREG_LR_Number = APP.TDAPR_Document_Reference_Number
							AND TLREG.TLREG_DT_Code = APP.TDAPR_DT_Code
						WHERE 
							APP.TDAPR_Action_On >= '2024-01-01' AND APP.TDAPR_Action_On < '2025-01-01'
							AND APP.TDAPR_DT_Code IN (30023, 30024)
							AND APP.TDAPR_DS_Code = 4
							AND TLREG.TLREG_DS_Code IN (4, 19, 7)
							AND TLREG.TLREG_LR_Number NOT LIKE '%PVC%'
							AND TLREG.TLREG_Company_Code = 1
						GROUP BY 
							TLREG.TLREG_Company_Code,
							TLREG.TLREG_LR_Number,
							TLREG.TLREG_LR_Date,
							TLREG.TLREG_DT_Code,
							TLREG.TLREG_DS_Code,
							TLREG.TLREG_Gross_Amount,
							TLREG.TLREG_Paid_Amount,
							TLREG.TLREG_Received_Amount,
							TLREG.TLREG_Deduction_Amount,
							TLREG.TLREG_Balance_Amount,
							TLREG.TLREG_Adjusted_So_Far,
							TLREG.TLREG_Is_Hold;

						-- Final Select with Join
						SELECT TOP 1 
							U.MUSER_Login_Name,
							B.TLRAB_LR_Number
						FROM #ForTheDayScrutinizedEBRs A
						INNER JOIN EIP40FIN.ACP.FAS_T_Ledger_Register_Gross_Amount_Break_UP B WITH (NOLOCK)
							ON A.TLREG_LR_Number = B.TLRAB_LR_Number
							AND B.TLRAB_Inserted_On > A.TDAPR_Action_On
						INNER JOIN EIP40AWM.ACS.ACS_M_Users U WITH (NOLOCK)
							ON B.TLRAB_Inserted_By = U.MUSER_User_ID
						WHERE 
							B.TLRAB_ND_Code NOT IN (1,71,51)
							AND B.TLRAB_Paid_Amount = 0.00
						ORDER BY B.TLRAB_Updated_On DESC `,

	Rlease_Document_Approval :`select top 1 TVPH_VPH_Number from EIP40FIN.ACP.FAS_T_Vendor_Payment_Hold where TVPH_BR_Type_Code = 2 and TVPH_DS_Code <> 3 order by TVPH_Updated_On desc `,

	Releasable_Deduction_Approval : `select top 1 TLNDR_Request_Number from EIP40FIN.ACP.FAS_T_Ledger_Register_ND_Release_Request where TLNDR_DS_Code <> 3 order by TLNDR_Updated_On desc`,

	Invoice_Number_Datebase : `SELECT DATENAME(NANOSECOND, GetDate()) AS DatePartString;`,

	Invoice_Deviation_Creation : `select top 1 MUSER_Login_Name,TLREG_LR_Number from eip40fin.acp.fas_t_ledger_register  with (Nolock)
		inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  and TLREG_Company_Code = '1'
		inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) ON LFRDO_FR_Code = LUJFR_FR_Code 
							and LFRDO_DT_Code = 30120 and LFRDO_DOPT_Code = 'C' 
							and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
		INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID and MUSER_ISActive = 'Y'
		where TLREG_LR_Date >= '01-Jan-2023' and TLREG_ISLocked = 'N' and TLREG_Company_Code = 1 and TLREG_Currency_Code = 72
		and TLREG_AC_Code = 'SZ000010' and TLREG_LR_Number <> '%PVC%' and TLREG_DS_Code not in (46,7)
		and not exists (select * from EIP40FIN.ACP.FAS_H_Document_Deviation where HFDD_Reference_Document_Number = TLREG_LR_Number)`,

	Invoice_Deviation_Approval : `select top 1 HFDD_Reference_Document_Number from EIP40FIN.ACP.FAS_H_Document_Deviation order by HFDD_Inserted_On desc`,

	VAJ_Creation_Paid_VS_Payable : `				
		if object_id('tempdb..#temp2') is not null drop table #temp2;

		-- Create and populate #temp2
		select top 500
			MCUR_Description,
			TLREG_AC_Code,
			TLREG_Vendor_Code,
			TLREG_LR_Number as Paid_LR_Number,
			'P' as tag 
		into #temp2
		from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
		inner join EIP40GLM.MDM.GEM_M_Currencies with (Nolock) 
			on MCUR_Currency_Code = TLREG_Currency_Code
		where TLREG_DS_Code = 7 
			and TLREG_Balance_Amount = 0 
			and TLREG_Paid_Amount > 1
			and TLREG_Company_Code = 1
			--and TLREG_LR_Date = GETDATE()-30 
			--order by TLREG_Inserted_On desc;

		-- Select and join with #temp2
		select top 1 
			a.*, 
		/* c.MCUR_Description, 
			b.TLREG_AC_Code,
			b.TLREG_Vendor_Code,*/
			b.TLREG_LR_Number as Balance_LR_Number, 
			'B' as tag 
		from EIP40FIN.ACP.FAS_T_Ledger_Register b with (Nolock)
		inner join EIP40GLM.MDM.GEM_M_Currencies c with (Nolock) 
			on MCUR_Currency_Code = b.TLREG_Currency_Code
		inner join #temp2 a 
			on a.TLREG_Vendor_Code = b.TLREG_Vendor_Code 
			and a.MCUR_Description = c.MCUR_Description
			and a.TLREG_AC_Code = b.TLREG_AC_Code
		where b.TLREG_Balance_Amount > 1 
			and b.TLREG_Paid_Amount = 0 
			and b.TLREG_DS_Code in (19 ,7) 
			and b.TLREG_Company_Code = 1
			--and b.TLREG_LR_Date = GETDATE()-30  
			--order by TLREG_Inserted_On desc;
			
		-- Drop the temporary table
		drop table #temp2 `,

	VAJ_Creation_Payable : `select top 1 MCUR_Description,TLREG_AC_Code,TLREG_Vendor_Code,TLREG_LR_Number from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
				inner join EIP40GLM.MDM.GEM_M_Currencies with (Nolock) on MCUR_Currency_Code = TLREG_Currency_Code
				where TLREG_DS_Code = 19 and TLREG_Balance_Amount > 1 and TLREG_Company_Code = 1 and TLREG_LR_Date > GETDATE()-365
				order by TLREG_Inserted_On asc `,	

	VAJ_Approval : `select top 1 HJR_JR_Number from EIP40FIN.TRN.FAS_H_Journal_Register where HJR_Reference_DT_Code = 30131 and HJR_DS_Code in (1,2) order by HJR_Inserted_On desc `,

	Concessional_User_Login : ` select top 1 MUSER_Login_Name  from eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) 	
			inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
			INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
			where LFRDO_DT_Code = 30014 and LFRDO_DOPT_Code = 'C'  and MUSER_Login_Name <> 'tskumar'
			and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y' 
			and MUSER_Company_Code = 1 and MUSER_ISActive = 'Y' `,

	Concessional_Pan_Number : `
					SELECT TOP 1 MBA_PAN_Number
					FROM EIP40GLM.MDM.BAM_M_Business_Associates WITH (NOLOCK)
					WHERE NOT EXISTS (
							SELECT 1
							FROM eip40fin.ACP.FAS_T_Vendor_Job_Lower_Tax_Details WITH (NOLOCK)
							WHERE TVJLD_PAN_Number = MBA_PAN_Number
						)
					AND MBA_ISActive = 'Y'
					AND MBA_Company_Code = 1
					AND MBA_PAN_Number IS NOT NULL
					AND LTRIM(RTRIM(MBA_PAN_Number)) <> ''
					ORDER BY MBA_BA_Code DESC `,

	Concessional_Request_Number : `select top 1 TVJLD_Request_Number from eip40fin.ACP.FAS_T_Vendor_Job_Lower_Tax_Details order by TVJLD_Inserted_On desc`,

	Common_Date_Previes : ` SELECT FORMAT(GETDATE() - 10, 'dd-MMM-yyyy') AS 'CurrentDATE' `,

	Common_Date_Future : ` SELECT FORMAT(GETDATE() + 360, 'dd-MMM-yyyy') AS 'CurrentDATE' `,

	Journal_Creation : `SELECT TOP 1 MUSER_Login_Name, TLREG_LR_Number 
		FROM EIP40FIN.ACP.FAS_T_Ledger_Register WITH (NOLOCK)
		INNER JOIN eip40fin.acp.fas_h_ledger_register_vendor WITH (NOLOCK) 
			ON TLREG_LR_Number = HLRV_LR_Number
		INNER JOIN eip40awm.ACS.ACS_L_User_Job_Functional_Roles LUJFR1 WITH (NOLOCK) 
			ON LUJFR1.LUJFR_Job_Code = TLREG_Job_Code  
		INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations LFRDO1 WITH (NOLOCK) 
			ON LUJFR1.LUJFR_FR_Code = LFRDO1.LFRDO_FR_Code
		INNER JOIN eip40awm.ACS.ACS_M_Users WITH (NOLOCK) 
			ON MUSER_User_ID = LUJFR1.LUJFR_User_ID
		WHERE LFRDO1.LFRDO_DT_Code = 30055
		-- Condition for FR Code 1614 and DOPT Code 'C'
		-- AND LUJFR1.LUJFR_FR_Code = 1614 
		AND LFRDO1.LFRDO_DOPT_Code = 'C'
		AND LFRDO1.LFRDO_ISActive = 'Y'
		AND LUJFR1.LUJFR_ISActive = 'Y'
		AND EXISTS (
			SELECT 1 
			FROM eip40awm.ACS.ACS_L_User_Job_Functional_Roles LUJFR2
			INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations LFRDO2 
				ON LUJFR2.LUJFR_FR_Code = LFRDO2.LFRDO_FR_Code
			WHERE LUJFR2.LUJFR_User_ID = LUJFR1.LUJFR_User_ID
				AND LUJFR2.LUJFR_FR_Code = 2916 
				AND LFRDO2.LFRDO_DOPT_Code = 'V'
				AND LFRDO2.LFRDO_ISActive = 'Y'
				AND LUJFR2.LUJFR_ISActive = 'Y'
		)
		-- Other conditions for ledger register and vendor details
		AND TLREG_Ds_Code = 4
		AND TLREG_LR_Number LIKE '%FPI%'
		AND HLRV_PT_Event_Code IN (1203)
		AND HLRV_Company_Code = 1
		AND HLRV_PO_Number IS NOT NULL
		AND TLREG_LR_Date >= '01-Jan-2023'
		AND TLREG_Currency_Code = 72
		AND TLREG_Balance_Amount > 0
		ORDER BY TLREG_Inserted_On DESC; `,

	Journals_FSI_Creator : `select top 1 MUSER_Login_Name, TLREG_LR_Number from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
			inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
			inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
			inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
			INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
			where LFRDO_DT_Code = 30056 and LFRDO_DOPT_Code = 'C' and LUJFR_FR_Code = 1032 
			and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
			and tlreg_Ds_Code = 4 and Tlreg_Lr_Number like '%FSI%'  and HLRV_Company_Code = 1
			and TLREG_LR_Date >= '01-Jan-2023' and Tlreg_balance_amount > 0
			order by TLREG_Inserted_On desc `,

	VGP_Creation : ` SELECT 
						MUSER_Login_Name,
						LUJFR_Job_Code,
						MBA_BA_Code
					INTO #TempResults
					FROM 
						EIP40GLM.MDM.GEM_M_Jobs WITH (NOLOCK)
						INNER JOIN EIP40GLM.MDM.BAM_M_Business_Associates WITH (NOLOCK) 
							ON MJOB_AB_Code = MBA_AB_Code 
							AND MJOB_ISActive = 'Y'
							AND MJOB_Main_Sub_Dept = 'M' 
							AND MJOB_Source_Tag = 'E'
						INNER JOIN eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (NOLOCK) 
							ON MJOB_Job_Code = LUJFR_Job_Code 
							AND LUJFR_ISActive = 'Y'
							AND MBA_Company_Code = 1 
							AND LUJFR_FR_Code = 2916
							AND MJOB_Job_Code LIKE 'LE%' 
							AND LUJFR_Valid_To > GETDATE()
						INNER JOIN EIP40GLM.MDM.GEM_L_Job_Performance_Param WITH (NOLOCK) 
							ON LUJFR_Job_Code = LJPP_Job_Code
							AND LJPP_Job_Classification_Code <> 3 
							AND LJPP_Operating_Group_Code NOT IN (6,8)
						INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations WITH (NOLOCK) 
							ON LUJFR_FR_Code = LFRDO_FR_Code 
							AND LFRDO_DT_Code = '30124'
						INNER JOIN eip40awm.ACS.ACS_M_Users WITH (NOLOCK) 
							ON MUSER_User_ID = LUJFR_User_ID 
							AND MUSER_Company_Code = 1
					WHERE 
						LFRDO_DT_Code IN (30124,30125)
						AND LFRDO_DOPT_Code = 'C'
						AND LFRDO_ISActive = 'Y'
						AND LUJFR_ISActive = 'Y'
						AND MUSER_ISActive = 'Y'
						AND MJOB_ISActive = 'Y'
						AND MBA_ISActive = 'Y'
						AND MUSER_Company_Code = 1;

					SELECT TOP 1
						T.MUSER_Login_Name,
						T.LUJFR_Job_Code,
						T.MBA_BA_Code
					FROM 
						#TempResults T
					WHERE 
						(
							SELECT COUNT(1)
							FROM eip40fin.trn.VGP_T_General_Payment_Request WITH (NOLOCK)
							WHERE TGPR_BA_Code = T.MBA_BA_Code
							AND TGPR_AC_Code IN ('SZ000010')
						) <= 19
						AND EXISTS (
							SELECT 1 
							FROM EIP40GLM.MDM.BAM_M_Bank_Book WITH (NOLOCK) 
							WHERE MBB_BA_Code = T.MBA_BA_Code
							AND MBB_IFSC_Code IS NOT NULL
							AND MBB_Company_Code = 1
						)
					GROUP BY 
						T.MUSER_Login_Name,
						T.LUJFR_Job_Code,
						T.MBA_BA_Code;

					DROP TABLE #TempResults;
`,

	VGP_Creation_VGS : ` SELECT 
		MUSER_Login_Name,
		LUJFR_Job_Code,
		MBA_BA_Code
	INTO #TempResults
	FROM 
		EIP40GLM.MDM.GEM_M_Jobs WITH (NOLOCK)
		INNER JOIN EIP40GLM.MDM.BAM_M_Business_Associates WITH (NOLOCK) ON MJOB_AB_Code = MBA_AB_Code and MJOB_ISActive = 'Y'
								and MJOB_Main_Sub_Dept = 'M' and MJOB_Source_Tag = 'E'
		INNER JOIN eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (NOLOCK) ON MJOB_Job_Code = LUJFR_Job_Code 
								and LUJFR_ISActive = 'Y'and MBA_Company_Code = 1 AND LUJFR_FR_Code = 2916
								and MJOB_Job_Code like 'LE%' and LUJFR_Valid_To > GETDATE()
		Inner join EIP40GLM.mdm.GEM_L_Job_Performance_Param WITH (NOLOCK) ON  LUJFR_Job_Code = LJPP_Job_Code
								and LJPP_Job_Classification_Code <> 3 and LJPP_Operating_Group_Code not in (6,8)
		INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations WITH (NOLOCK) ON LUJFR_FR_Code = LFRDO_FR_Code and LFRDO_DT_Code in (30124,30126)
		INNER JOIN eip40awm.ACS.ACS_M_Users WITH (NOLOCK) ON MUSER_User_ID = LUJFR_User_ID and MUSER_Company_Code = '1'
	WHERE 
		LFRDO_DT_Code in (30124,30126)
		AND LFRDO_DOPT_Code = 'C' 
		
		AND LFRDO_ISActive = 'Y' 
		AND LUJFR_ISActive = 'Y' 
		AND MUSER_ISActive = 'Y' 
		AND MJOB_ISActive = 'Y' 
		AND MBA_ISActive = 'Y'
		AND MUSER_Company_Code = 1;

	SELECT TOP 1 
		MUSER_Login_Name,
		LUJFR_Job_Code,
		MBA_BA_Code
	FROM 
		#TempResults
	WHERE 
		NOT EXISTS (
			SELECT 1 
			FROM eip40fin.trn.VGP_T_General_Payment_Request WITH (NOLOCK) 
			WHERE TGPR_BA_Code = MBA_BA_Code
			AND TGPR_AC_Code IN ('SZ000010')
		)
		AND EXISTS (
			SELECT 1 
			FROM EIP40GLM.MDM.BAM_M_Bank_Book WITH (NOLOCK) 
			WHERE MBB_BA_Code = MBA_BA_Code 
			AND MBB_IFSC_Code IS NOT NULL
			AND MBB_Company_Code = 1
		)
	GROUP BY 
		MUSER_Login_Name,
		LUJFR_Job_Code,
		MBA_BA_Code;

	DROP TABLE #TempResults `,
	
	VGP_Approval: `select top 1 TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request order by tgpr_inserted_on desc`,

	Scrutiny_FSI_Creation : `select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_AC_Code from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
	inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
	inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
	INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
	where LFRDO_DT_Code = 30024 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
	and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
	and tlreg_Ds_Code in (1,12) and Tlreg_Lr_Number like '%FSI%' and HLRV_Company_Code = 1
	and TLREG_LR_Date >= '01-Jan-2023' and TLREG_ISLocked = 'N'
	order by TLREG_Updated_On desc `,

	Scrutiny_FPI_Creation :`select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_AC_Code from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
	inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
	Inner Join eip40glm.MDM.GEM_M_PT_Events b On MPTE_Event_Code = HLRV_PT_Event_Code
	INNER JOIN eip40glm.MDM.GEM_M_PT_Event_Category as ctgy ON MPTE_Event_Category_Code = ctgy.MPTEC_Event_Category_Code
	inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
	INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
		where LFRDO_DT_Code = 30023 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
		and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y' and MPTEC_Is_Advance_Category = 'E'
		and tlreg_Ds_Code in (1,12) and Tlreg_Lr_Number like '%FPI%' and HLRV_Company_Code = 1
		and TLREG_LR_Date >= '01-Jan-2023'
		and TLREG_ISLocked = 'N' 
		order by TLREG_Updated_On desc `,

	Scrutiny_FPI_Creation_Advance :`select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_AC_Code from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
	inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
	Inner Join eip40glm.MDM.GEM_M_PT_Events b On MPTE_Event_Code = HLRV_PT_Event_Code
	INNER JOIN eip40glm.MDM.GEM_M_PT_Event_Category as ctgy ON MPTE_Event_Category_Code = ctgy.MPTEC_Event_Category_Code
	inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
	INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
		where LFRDO_DT_Code = 30023 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
		and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y' and MPTEC_Is_Advance_Category = 'Y'
		and tlreg_Ds_Code in (1,12) and Tlreg_Lr_Number like '%FPI%' and HLRV_Company_Code = 1
		and TLREG_LR_Date >= '01-Jan-2023' 
		and TLREG_ISLocked = 'N'
		order by TLREG_Updated_On desc `,

	Scrutiny_FPI_Creation_Installation :`
			SELECT TLREG_LR_Number, TLREG_AC_Code, TLREG_Updated_On, TLREG_LR_Date,TLREG_Job_Code
			INTO #TempTLREG
			FROM EIP40FIN.ACP.FAS_T_Ledger_Register WITH (NOLOCK)
			WHERE TLREG_LR_Date >= '2023-01-01' 
			AND TLREG_ISLocked = 'N'
			AND tlreg_Ds_Code IN (1, 12)
			AND TLREG_LR_Number LIKE '%FPI%'

			SELECT TOP 1 
				MUSER_Login_Name, 
				T.TLREG_LR_Number, 
				T.TLREG_AC_Code
			FROM #TempTLREG T
			INNER JOIN eip40fin.acp.fas_h_ledger_register_vendor V WITH (NOLOCK) 
				ON T.TLREG_LR_Number = V.HLRV_LR_Number
			INNER JOIN eip40glm.MDM.GEM_M_PT_Events B WITH (NOLOCK) 
				ON B.MPTE_Event_Code = V.HLRV_PT_Event_Code
			INNER JOIN eip40glm.MDM.GEM_M_PT_Event_Category C WITH (NOLOCK) 
				ON B.MPTE_Event_Category_Code = C.MPTEC_Event_Category_Code
			INNER JOIN eip40awm.ACS.ACS_L_User_Job_Functional_Roles UJFR WITH (NOLOCK) 
				ON UJFR.LUJFR_Job_Code = T.TLREG_Job_Code
			INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations DO WITH (NOLOCK) 
				ON UJFR.LUJFR_FR_Code = DO.LFRDO_FR_Code
			INNER JOIN eip40awm.ACS.ACS_M_Users U WITH (NOLOCK) 
				ON U.MUSER_User_ID = UJFR.LUJFR_User_ID
			WHERE DO.LFRDO_DT_Code = 30023 
			AND DO.LFRDO_DOPT_Code = 'S' 
			AND UJFR.LUJFR_FR_Code = 2916
			AND DO.LFRDO_ISActive = 'Y' 
			AND UJFR.LUJFR_ISActive = 'Y' 
			AND C.MPTEC_Is_Advance_Category = 'I'
			ORDER BY T.TLREG_Updated_On DESC

			DROP TABLE #TempTLREG `,

	Scrutiny_DP_Creation : ` WITH ActiveJobs AS (
					SELECT MJPMT_Job_Code, MJPMT_Payment_Centre
					FROM EIP40GLM.MDM.GEM_M_Job_Payment_Centres WITH (NOLOCK)
					WHERE MJPMT_ISActive = 'Y'
				)
				SELECT TOP 1
					U.MUSER_Login_Name,
					T.TLREG_LR_Number,
					T.TLREG_AC_Code,
					T.TLREG_DS_Code,
					F.LFRDO_DOPT_Code
				FROM EIP40FIN.ACP.FAS_T_Ledger_Register T WITH (NOLOCK)
				JOIN EIP40FIN.ACP.FAS_H_Ledger_Register_Vendor H WITH (NOLOCK)
					ON H.HLRV_LR_Number = T.TLREG_LR_Number
				JOIN eip40fin.acp.fas_d_ledger_register_vendor D WITH (NOLOCK)
					ON D.DLRV_LR_Number = T.TLREG_LR_Number
				JOIN EIP40SCM.WHS.wrh_h_mrn M WITH (NOLOCK)
					ON M.HMRN_MRN_Number = D.DLRV_MRN_Number
				JOIN ActiveJobs J 
					ON J.MJPMT_Job_Code = M.HMRN_Job_Code
				JOIN EIP40AWM.ACS.ACS_L_User_Job_Functional_Roles R WITH (NOLOCK)
					ON R.LUJFR_Job_Code = J.MJPMT_Job_Code
					AND R.LUJFR_FR_Code IN ('1034','1039')
					AND R.LUJFR_Job_Code IS NOT NULL
				JOIN EIP40AWM.ACS.ACS_L_FR_Document_Operations F WITH (NOLOCK)
					ON F.LFRDO_FR_Code = R.LUJFR_FR_Code
					AND F.LFRDO_DT_Code IN (30022,30023)
					AND F.LFRDO_DOPT_Code = 'S'
				JOIN eip40awm.ACS.ACS_M_Users U WITH (NOLOCK)
					ON U.MUSER_User_ID = R.LUJFR_User_ID
				WHERE
					H.HLRV_Order_Type_Code = 0
					AND T.TLREG_DS_Code IN (1,12)
					AND T.TLREG_Company_Code = 1
					AND T.TLREG_ISLocked = 'N'
					AND M.HMRN_Cash_Bank = 'C'
				ORDER BY T.TLREG_Updated_On DESC `,

	Scrutiny_DP_BPB_Creation : `WITH FilteredLedger AS (
						SELECT TLREG_LR_Number, TLREG_AC_Code, TLREG_Job_Code, TLREG_Updated_On
						FROM EIP40FIN.ACP.FAS_T_Ledger_Register WITH (NOLOCK)
						WHERE TLREG_Company_Code = 1
						AND TLREG_DS_Code IN (1,12)
						AND TLREG_ISLocked = 'N'
					)
					SELECT TOP 1
						H.HLRV_LR_Number,
						F.TLREG_AC_Code,
						U.MUSER_Login_Name
					FROM FilteredLedger F
					JOIN EIP40FIN.ACP.FAS_H_Ledger_Register_Vendor H WITH (NOLOCK)
						ON H.HLRV_LR_Number = F.TLREG_LR_Number
					JOIN eip40fin.acp.fas_d_ledger_register_vendor D WITH (NOLOCK)
						ON D.DLRV_LR_Number = F.TLREG_LR_Number
					JOIN EIP40SCM.WHS.wrh_h_mrn M WITH (NOLOCK)
						ON M.HMRN_MRN_Number = D.DLRV_MRN_Number
					JOIN EIP40AWM.ACS.ACS_L_User_Job_Functional_Roles R WITH (NOLOCK)
						ON R.LUJFR_Job_Code = F.TLREG_Job_Code
						AND R.LUJFR_FR_Code IN ('1034','1039')
					JOIN EIP40AWM.ACS.ACS_L_FR_Document_Operations FDO WITH (NOLOCK)
						ON FDO.LFRDO_FR_Code = R.LUJFR_FR_Code
						AND FDO.LFRDO_DT_Code = 30023
						AND FDO.LFRDO_DOPT_Code = 'S'
					JOIN eip40awm.ACS.ACS_M_Users U WITH (NOLOCK)
						ON U.MUSER_User_ID = R.LUJFR_User_ID
					WHERE
						H.HLRV_Order_Type_Code = 0
						AND M.HMRN_Cash_Bank = 'B'
					ORDER BY F.TLREG_Updated_On DESC `,

	Direct_Purchase_Approval : `SELECT top 1 HMRN_MRN_Number FROM EIP40SCM.WHS.WRH_H_MRN where HMRN_Receipt_Detail_Code = 12 order by HMRN_Inserted_On desc`,

	DS_Code : `select top 1 TLREG_DS_Code from EIP40FIN.ACP.FAS_T_Ledger_Register order by TLREG_Updated_On desc`,

	FPI_Rejection : `select top 1 MUSER_Login_Name,TLREG_LR_Number from eip40fin.acp.fas_t_ledger_register
			Inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on tlreg_job_code = LUJFR_Job_Code 
			inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
			INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
			where LFRDO_DT_Code = 30023
			and LFRDO_DOPT_Code = 'C' 
			And LFRDO_FR_Code = '1034'
			AND MUSER_User_ID <> '129038'
			and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
			and MUSER_ISActive = 'Y' and Tlreg_ds_code = '13'
			order by TLREG_Updated_On desc `,

	Bill_Number : `Select top 1 HBILL_Bill_Number from EIP40SCM.WOM.ser_h_bills 
	where Hbill_company_code = 1 and hbill_ds_code = 16 
	order by HBILL_Updated_On desc `,

	Bill_Measurement_Rejection : ` select top 1 Hbill_inserted_by,Hbill_Bill_Number  from EIP40FIN.ACP.FAS_D_Ledger_Register_Vendor 
					Inner Join Eip40fin.acp.fas_t_ledger_register on tlreg_lr_number = dlrv_lr_number
					inner join EIP40SCM.WOM.SER_H_Bills on DLRV_WO_Bill_Number = Hbill_Bill_Number
					Inner join EIP40SCM.COM.DOC_T_Document_Trace with (Nolock) on DTDT_Document_Number = Hbill_Bill_Number
					where tlreg_ds_code = 46 and HBILL_DS_Code = 13 and TLREG_Company_Code = 1
					and DTDT_DS_Code = 13 
					order by tlreg_Updated_on desc `,

	Bill_Deduction_Rejection : ` select top 1 DTDT_Action_By, DLRV_WO_Bill_Number from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
					inner join EIP40FIN.ACP.FAS_D_Ledger_Register_Vendor with (Nolock)  on DLRV_LR_Number = TLREG_LR_Number
					inner join EIP40SCM.WOM.ser_h_bills with (Nolock) on Hbill_Bill_Number = DLRV_WO_Bill_Number
					Inner join EIP40SCM.COM.DOC_T_Document_Trace with (Nolock) on DTDT_Document_Number = Hbill_Bill_Number
					where TLREG_DS_Code = 46 and TLREG_Company_Code = 1 and HBILL_DS_Code = 42
					and DTDT_DS_Code = 16 
					order by TLREG_Updated_On desc`,

	VFS_DS_Code : `select top 1 HVF_DS_Code from EIP40FIN.TRE.TRE_H_Vendor_Finance order by HVF_Inserted_On desc`,

	VFS_Export_Bank_DS_Code : `select top 1 DVF_DS_Code from EIP40FIN.TRE.TRE_D_Vendor_Finance where DVF_DT_Code = '30164' order by HVF_Inserted_On desc`,

	VFS_Acceptance_Bank_DS_Code : `select top 1 DVF_DS_Code from EIP40FIN.TRE.TRE_D_Vendor_Finance where DVF_DT_Code = '30165' order by HVF_Inserted_On desc`,

	VFS_Link_Approval : `select top 1 HVF_VFS_Number from EIP40FIN.TRE.TRE_H_Vendor_Finance where HVF_DS_Code in (1,2) order by HVF_Inserted_On desc`,

	VFS_Export_Bank_Approval : `select top 1 DVF_VFS_Link_Number from EIP40FIN.TRE.TRE_D_Vendor_Finance Where DVF_DT_Code = 30164 and DVF_DS_Code = 1 order by HVF_Inserted_On desc`,

	VFS_Creation : `SELECT TOP 1 
			U.MUSER_Login_Name,
			PT.DPOPT_PO_Number
		FROM EIP40SCM.PRC.ORD_D_PO_Payment_Terms PT WITH (NOLOCK)
		JOIN EIP40SCM.PRC.ORD_H_Purchase_Orders PO WITH (NOLOCK) 
			ON PO.HPO_PO_Number = PT.DPOPT_PO_Number
		JOIN EIP40AWM.ACS.ACS_L_User_Job_Functional_Roles R WITH (NOLOCK) 
			ON R.LUJFR_Job_Code = PO.HPO_Job_Code  
		JOIN EIP40AWM.ACS.ACS_L_FR_Document_Operations DO WITH (NOLOCK) 
			ON R.LUJFR_FR_Code = DO.LFRDO_FR_Code
		JOIN EIP40AWM.ACS.ACS_M_Users U WITH (NOLOCK) 
			ON U.MUSER_User_ID = R.LUJFR_User_ID
		WHERE 
			DO.LFRDO_DT_Code IN (30160,30161,30162,30164,30165)
			AND DO.LFRDO_DOPT_Code = 'C' 
			AND R.LUJFR_FR_Code = 4239 
			AND DO.LFRDO_ISActive = 'Y' 
			AND R.LUJFR_ISActive = 'Y' 
			AND PO.HPO_DS_Code = 3 
			AND PT.DPOPT_Mode_Code = 21 
			AND PO.HPO_Company_Code = 1 
			AND NOT EXISTS (
				SELECT 1 
				FROM EIP40FIN.TRE.TRE_H_Vendor_Finance VF 
				WHERE VF.HVF_Reference_Order_Number = PO.HPO_PO_Number
			)
			AND NOT EXISTS (
				SELECT 1 
				FROM EIP40FIN.ACP.FAS_T_Vendor_Payment_Hold PH 
				WHERE PH.TVPH_Vendor_Code = PO.HPO_BA_Code 
				  OR PH.TVPH_Order_Number = PO.HPO_PO_Number
			)
		ORDER BY PO.HPO_Inserted_On DESC; `,

	VFS_Rejected_Edit : `select top 1 HVF_Inserted_By  from EIP40FIN.TRE.TRE_H_Vendor_Finance where HVF_DS_Code = 13 order by HVF_Inserted_On desc`,

	VFS_Cancel : `select top 1 HVF_Inserted_By  from EIP40FIN.TRE.TRE_H_Vendor_Finance where HVF_DS_Code = 1 order by HVF_Inserted_On desc`,

	VFS_WO  : `SELECT TOP 1 
				U.MUSER_Login_Name,
				PT.DWOPT_WO_Number
			FROM 
				EIP40SCM.WOM.ORD_D_WO_Payment_Terms PT WITH (NOLOCK)
			INNER JOIN 
				EIP40SCM.WOM.ORD_H_Work_Orders WO WITH (NOLOCK)
				ON WO.HWO_WO_Number = PT.DWOPT_WO_Number
			INNER JOIN 
				EIP40AWM.ACS.ACS_L_User_Job_Functional_Roles R WITH (NOLOCK)
				ON R.LUJFR_Job_Code = WO.HWO_Job_Code
			INNER JOIN 
				EIP40AWM.ACS.ACS_L_FR_Document_Operations DO WITH (NOLOCK)
				ON DO.LFRDO_FR_Code = R.LUJFR_FR_Code
			INNER JOIN 
				EIP40AWM.ACS.ACS_M_Users U WITH (NOLOCK)
				ON U.MUSER_User_ID = R.LUJFR_User_ID
			WHERE 
				DO.LFRDO_DT_Code IN (30160, 30161, 30162, 30164, 30165)
				AND DO.LFRDO_DOPT_Code = 'C'
				AND DO.LFRDO_ISActive = 'Y'
				AND R.LUJFR_FR_Code = 4239
				AND R.LUJFR_ISActive = 'Y'
				AND WO.HWO_DS_Code = 3
				AND PT.DWOPT_Mode_Code = 21
				AND WO.HWO_Company_Code = 1
				AND NOT EXISTS (
					SELECT 1 
					FROM EIP40FIN.TRE.TRE_H_Vendor_Finance VF
					WHERE VF.HVF_Reference_Order_Number = WO.HWO_WO_Number
				)

				AND NOT EXISTS (
					SELECT 1 
					FROM EIP40FIN.ACP.FAS_T_Vendor_Payment_Hold PH 
					WHERE PH.TVPH_Vendor_Code = WO.HWO_BA_Code 
					  OR PH.TVPH_Order_Number = WO.HWO_WO_Number
				)

			ORDER BY 
				WO.HWO_Inserted_On DESC `,

	VFS_Approval : `select top 1 MUSER_Login_Name from EIP40FIN.TRE.TRE_H_Vendor_Finance with (Nolock)
		inner join EIP40FIN.TRE.TRE_D_Vendor_Finance with (Nolock)
			on DVF_VFS_Number = HVF_VFS_Number
		inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) 
			ON LUJFR_Job_Code = HVF_Job_Code  
		inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) 
			on LUJFR_FR_Code = LFRDO_FR_Code
		INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) 
			ON MUSER_User_ID = LUJFR_User_ID
		where LFRDO_DT_Code in (30164) 
		and LFRDO_DOPT_Code = 'A' 
		and LFRDO_ISActive = 'Y' 
		and LUJFR_ISActive = 'Y' 
		And DVF_DT_Code = 30164
		and DVF_DS_Code = 3
		order by DVF_Updated_On desc `,

	VFS_All_Tab_Linked : `SELECT TOP 1 
			U.MUSER_Login_Name,
			VF.HVF_VFS_Number
		FROM EIP40FIN.TRE.TRE_H_Vendor_Finance VF  WITH (NOLOCK)
		JOIN EIP40AWM.ACS.ACS_L_User_Job_Functional_Roles R WITH (NOLOCK) 
			ON R.LUJFR_Job_Code = VF.HVF_Job_Code  
		JOIN EIP40AWM.ACS.ACS_L_FR_Document_Operations DO WITH (NOLOCK) 
			ON R.LUJFR_FR_Code = DO.LFRDO_FR_Code
		JOIN EIP40AWM.ACS.ACS_M_Users U WITH (NOLOCK) 
			ON U.MUSER_User_ID = R.LUJFR_User_ID
			and U.MUSER_User_ID = VF.HVF_Inserted_By
		WHERE 
			DO.LFRDO_DT_Code IN (30160,30161,30162,30164,30165)
			AND DO.LFRDO_DOPT_Code = 'V' 
			AND R.LUJFR_FR_Code = 4239 
			AND DO.LFRDO_ISActive = 'Y' 
			AND R.LUJFR_ISActive = 'Y' 	
			AND VF.HVF_Company_Code = 1
			group by U.MUSER_Login_Name,VF.HVF_VFS_Number,VF.HVF_Inserted_On
			ORDER BY VF.HVF_Inserted_On DESc`,

	VFS_ALL_Tab_Export_Bank : `SELECT TOP 1 
			U.MUSER_Login_Name,
			VF.HVF_VFS_Number
		FROM EIP40FIN.TRE.TRE_H_Vendor_Finance VF  WITH (NOLOCK)
		Join EIP40FIN.TRE.TRE_D_Vendor_Finance DF With (Nolock)
			on VF.HVF_VFS_Number = DF.DVF_VFS_Number
		JOIN EIP40AWM.ACS.ACS_L_User_Job_Functional_Roles R WITH (NOLOCK) 
			ON R.LUJFR_Job_Code = VF.HVF_Job_Code  
		JOIN EIP40AWM.ACS.ACS_L_FR_Document_Operations DO WITH (NOLOCK) 
			ON R.LUJFR_FR_Code = DO.LFRDO_FR_Code
		JOIN EIP40AWM.ACS.ACS_M_Users U WITH (NOLOCK) 
			ON U.MUSER_User_ID = R.LUJFR_User_ID
			and U.MUSER_User_ID = DF.DVF_Inserted_By
		WHERE 
			DO.LFRDO_DT_Code IN (30160,30161,30162,30164,30165)
			AND DO.LFRDO_DOPT_Code = 'V' 
			AND R.LUJFR_FR_Code = 4239 
			AND DO.LFRDO_ISActive = 'Y' 
			AND R.LUJFR_ISActive = 'Y' 	
			AND VF.HVF_Company_Code = 1
			AND DF.DVF_DT_Code = 30164 
			AND Not Exists (select * from EIP40FIN.TRE.TRE_D_Vendor_Finance DVF
				where DVF.DVF_DT_Code = 30165 and DVF.DVF_VFS_Number = VF.HVF_VFS_Number)
			group by U.MUSER_Login_Name,VF.HVF_VFS_Number,DF.DVF_Inserted_On
			ORDER BY DF.DVF_Inserted_On DESC `,

	VFS_All_Tab_Acceptance_Bank : `SELECT TOP 1 
			U.MUSER_Login_Name,
			VF.HVF_VFS_Number
		FROM EIP40FIN.TRE.TRE_H_Vendor_Finance VF  WITH (NOLOCK)
		Join EIP40FIN.TRE.TRE_D_Vendor_Finance DF With (Nolock)
			on VF.HVF_VFS_Number = DF.DVF_VFS_Number
		JOIN EIP40AWM.ACS.ACS_L_User_Job_Functional_Roles R WITH (NOLOCK) 
			ON R.LUJFR_Job_Code = VF.HVF_Job_Code  
		JOIN EIP40AWM.ACS.ACS_L_FR_Document_Operations DO WITH (NOLOCK) 
			ON R.LUJFR_FR_Code = DO.LFRDO_FR_Code
		JOIN EIP40AWM.ACS.ACS_M_Users U WITH (NOLOCK) 
			ON U.MUSER_User_ID = R.LUJFR_User_ID
			and U.MUSER_User_ID = DF.DVF_Inserted_By
		WHERE 
			DO.LFRDO_DT_Code IN (30160,30161,30162,30164,30165)
			AND DO.LFRDO_DOPT_Code = 'V' 
			AND R.LUJFR_FR_Code = 4239 
			AND DO.LFRDO_ISActive = 'Y' 
			AND R.LUJFR_ISActive = 'Y' 	
			AND VF.HVF_Company_Code = 1
			AND DF.DVF_DT_Code = 30165 
			group by U.MUSER_Login_Name,VF.HVF_VFS_Number,VF.HVF_Inserted_On
			ORDER BY VF.HVF_Inserted_On DESc`,

	Deduction_Payment_Scrutiny : `select * from eip40fin.acp.FAS_T_Ledger_Register_Vendor_Bill_Break_Up with (Nolock)
	inner join EIP40FIN.ACP.FAS_T_Ledger_Register_Gross_Amount_Break_UP with (Nolock) on TLRAB_LR_Number = TLRVB_LR_Number
	inner join EIP40FIN.ACP.FAS_L_Debit_Credit_Note_Breakup with (Nolock) on LDCNB_Source_Document_Number = TLRVB_LR_Number
	where TLRVB_LR_Number = '${databasequrey.LR_Number}' order by TLRVB_Updated_On desc`,

	Advance_FPI :` SELECT TOP 1 
					MUSER_Login_Name, 
					TLREG_LR_Number,
					TLREG_AC_Code
				FROM EIP40FIN.ACP.FAS_T_Ledger_Register WITH (NOLOCK)
				INNER JOIN eip40fin.acp.fas_h_ledger_register_vendor WITH (NOLOCK) 
					ON TLREG_LR_Number = HLRV_LR_Number
				INNER JOIN eip40glm.MDM.GEM_M_PT_Events b 
					ON MPTE_Event_Code = HLRV_PT_Event_Code
				INNER JOIN eip40glm.MDM.GEM_M_PT_Event_Category AS ctgy 
					ON MPTE_Event_Category_Code = ctgy.MPTEC_Event_Category_Code
				INNER JOIN eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (NOLOCK) 
					ON LUJFR_Job_Code = TLREG_Job_Code  
				INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations WITH (NOLOCK) 
					ON LUJFR_FR_Code = LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users WITH (NOLOCK) 
					ON MUSER_User_ID = LUJFR_User_ID
				WHERE LFRDO_DT_Code = 30023 
					AND LFRDO_DOPT_Code = 'S' 
					AND LUJFR_FR_Code = 2916
					AND LFRDO_ISActive = 'Y' 
					AND LUJFR_ISActive = 'Y' 
					AND MPTEC_Is_Advance_Category = 'Y'
					AND TLREG_DS_Code IN (1, 12) 
					AND TLREG_LR_Number LIKE '%FPI%'
					AND HLRV_Company_Code = 1
					AND TLREG_LR_Date >= '2023-01-01'
					AND TLREG_ISLocked = 'N'
					AND MUSER_ISActive = 'Y'
				ORDER BY TLREG_Inserted_On DESC `,

	Install_FPI :` select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_AC_Code from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
	inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
	Inner Join eip40glm.MDM.GEM_M_PT_Events b On MPTE_Event_Code = HLRV_PT_Event_Code
	INNER JOIN eip40glm.MDM.GEM_M_PT_Event_Category as ctgy ON MPTE_Event_Category_Code = ctgy.MPTEC_Event_Category_Code
	inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
	INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
	where LFRDO_DT_Code = 30023 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
	and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y' and MPTEC_Is_Advance_Category = 'I'
	and tlreg_Ds_Code in (1,12) and Tlreg_Lr_Number like '%FPI%' and HLRV_Company_Code = 1
	and TLREG_LR_Date >= '01-Jan-2023'  and TLREG_ISLocked = 'N'
	order by TLREG_Inserted_On desc `,

	Execution_FPI : ` select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_AC_Code from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
	inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
	Inner Join eip40glm.MDM.GEM_M_PT_Events b On MPTE_Event_Code = HLRV_PT_Event_Code
	INNER JOIN eip40glm.MDM.GEM_M_PT_Event_Category as ctgy ON MPTE_Event_Category_Code = ctgy.MPTEC_Event_Category_Code
	inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
	inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
	INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
	where LFRDO_DT_Code = 30023 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
	and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y' and MPTEC_Is_Advance_Category = 'E'
	and tlreg_Ds_Code in (1,12) and Tlreg_Lr_Number like '%FPI%' and HLRV_Company_Code = 1
	and TLREG_LR_Date >= '01-Jan-2023' and TLREG_Balance_Amount > 1000 and TLREG_ISLocked = 'N'
	order by TLREG_Inserted_On desc `,

	VGP_Edit_cancel : `select top 1 MUSER_Login_Name from EIP40FIN.TRN.VGP_T_General_Payment_Request with (Nolock)
	INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = TGPR_Updated_By
	where TGPR_DS_Code in (1,41) and TGPR_Company_Code = 1 and MUSER_Company_Code = 1
	and MUSER_ISActive = 'Y' order by TGPR_Inserted_On desc `,

	VGP_Table : `select top 1 * from eip40fin.trn.VGP_T_General_Payment_Request order by tgpr_updated_on desc`,

	VGP_Cancel_User : `select top 1 MUSER_Login_Name,TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request 
	inner join eip40awm.acs.ACS_M_Users on TGPR_Inserted_By = muser_user_id
	where tgpr_ds_code in (1,41) and TGPR_DT_Code = 30125 order by tgpr_updated_on desc `,

	VGS_Cancel_User : `select top 1 MUSER_Login_Name,TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request 
	inner join eip40awm.acs.ACS_M_Users on TGPR_Inserted_By = muser_user_id
	where tgpr_ds_code in (1,41) and TGPR_DT_Code = 30126 order by tgpr_updated_on desc`,

	VGP_Approved_User : ` select top 1 MUSER_Login_Name,TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request 
	inner join eip40awm.acs.ACS_M_Users on TGPR_Inserted_By = muser_user_id
	where tgpr_ds_code in (3) and tgpr_dt_code = 30125 order by tgpr_updated_on desc `,

	VGS_Approved_User : ` select top 1 MUSER_Login_Name,TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request 
	inner join eip40awm.acs.ACS_M_Users on TGPR_Inserted_By = muser_user_id
	where tgpr_ds_code in (3) and tgpr_dt_code = 30126 order by tgpr_updated_on desc `,

	VGP_Rejected_User : ` select top 1 MUSER_Login_Name,TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request 
	inner join eip40awm.acs.ACS_M_Users on TGPR_Inserted_By = muser_user_id
	where tgpr_ds_code in (13) and tgpr_dt_code = 30125 order by tgpr_updated_on desc `,

	VGS_Rejected_User : ` select top 1 MUSER_Login_Name,TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request 
	inner join eip40awm.acs.ACS_M_Users on TGPR_Inserted_By = muser_user_id
	where tgpr_ds_code in (13) and tgpr_dt_code = 30126 order by tgpr_updated_on desc `,

	VGP_All_Tab_Approver : `select top 1 MUSER_Login_Name,TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request 
	inner join eip40awm.acs.ACS_M_Users on TGPR_Inserted_By = muser_user_id
	where tgpr_ds_code in (2) and tgpr_dt_code = 30125 order by tgpr_updated_on desc`,

	VGP_All_Tab_Draft : `select top 1 MUSER_Login_Name,TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request 
	inner join eip40awm.acs.ACS_M_Users on TGPR_Inserted_By = muser_user_id
	where tgpr_ds_code in (41) and tgpr_dt_code = 30125 order by tgpr_updated_on desc`,

	VGP_All_Tab_create : `select top 1 MUSER_Login_Name,TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request 
	inner join eip40awm.acs.ACS_M_Users on TGPR_Inserted_By = muser_user_id
	where tgpr_ds_code in (1) and tgpr_dt_code = 30125 order by tgpr_updated_on desc`,

	VGS_All_Tab_Approver : `select top 1 MUSER_Login_Name,TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request 
	inner join eip40awm.acs.ACS_M_Users on TGPR_Inserted_By = muser_user_id
	where tgpr_ds_code in (2) and tgpr_dt_code = 30126 order by tgpr_updated_on desc`,

	VGS_All_Tab_Draft : `select top 1 MUSER_Login_Name,TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request 
	inner join eip40awm.acs.ACS_M_Users on TGPR_Inserted_By = muser_user_id
	where tgpr_ds_code in (41) and tgpr_dt_code = 30126 order by tgpr_updated_on desc`,

	VGS_All_Tab_create : `select top 1 MUSER_Login_Name,TGPR_Request_Number from eip40fin.trn.VGP_T_General_Payment_Request 
	inner join eip40awm.acs.ACS_M_Users on TGPR_Inserted_By = muser_user_id
	where tgpr_ds_code in (1) and tgpr_dt_code = 30126 order by tgpr_updated_on desc`,

	Bill_Deduction_Creation : `select top 1 HBILL_Job_Code,HBILL_Bill_Number from eip40scm.wom.ser_h_bills 
		where Hbill_DS_code = 1 and HBILL_Inserted_On >= getdate() -360
		And Hbill_company_code = 1 and HBill_Bill_Type_Code = 'RB' And HBILL_ISLocked = 'N'
		And Not exists (select * from eip40scm.wom.SER_T_Work_Order_Bill_Deductions where HBILL_Bill_Number = TWOBD_Bill_Number)`,

	Partially_Created_EBR : `DROP TABLE IF EXISTS #TEMP_EBR_JOURNAL_CREATED_BILL_CANCEL_REJECTED,#TEMP 
		SELECT HBILL_COMPANY_CODE,B.HWO_BA_CODE, HLRV_WO_NUMBER WO_NUMBER, DLRV_WO_BILL_NUMBER BILL_NUMBER, HBILL_BILL_DATE BILL_DATE, TLREG_LR_NUMBER EBR_NUMBER, TLREG_LR_DATE EBR_DATE,
					  TLREG_DS_CODE EBR_DS_CODE, MDOCS_DESCRIPTION EBR_STATUS, HBILL_DS_CODE BILL_DS_CODE, DMS_DESCRIPTION BILL_STATUS,HLRV_INVOICE_AMOUNT,
					  HBILL_DT_CODE, TLREG_GROSS_AMOUNT,B.HWO_WOT_CODE,
					  ROW_NUMBER() OVER (PARTITION BY DLRV_WO_BILL_NUMBER ORDER BY DLRV_WO_BILL_NUMBER,  TLREG_LR_DATE DESC) EBR_CREATED_SLNO
			   INTO #TEMP_EBR_JOURNAL_CREATED_BILL_CANCEL_REJECTED
			   FROM EIP40FIN.ACP.FAS_T_LEDGER_REGISTER A
					  INNER JOIN EIP40FIN.ACP.FAS_H_LEDGER_REGISTER_VENDOR ON HLRV_LR_NUMBER = TLREG_LR_NUMBER 
					  INNER JOIN EIP40FIN.ACP.FAS_D_LEDGER_REGISTER_VENDOR ON DLRV_LR_NUMBER = HLRV_LR_NUMBER
					  INNER JOIN EIP40SCM.WOM.SER_H_BILLS ON HBILL_BILL_NUMBER = DLRV_WO_BILL_NUMBER AND HBILL_DS_CODE IN (16)
					  INNER JOIN EIP40SCM.WOM.ORD_H_WORK_ORDERS B ON HWO_WO_NUMBER = HBILL_WO_NUMBER
					  INNER JOIN EIP40FIN.COM.GEN_M_DOCUMENT_STATUS ON MDOCS_DT_CODE = TLREG_DT_CODE AND MDOCS_DS_CODE = TLREG_DS_CODE
					  INNER JOIN EIP40SCM.COM.DOC_M_STATUS ON DMS_DT_CODE = HBILL_DT_CODE AND DMS_DS_CODE = HBILL_DS_CODE
					  where TLREG_Company_Code = 1
					  order by TLREG_Inserted_On desc
					 SELECT DISTINCT top 1 EBR_NUMBER INTO #TEMP
						FROM #TEMP_EBR_JOURNAL_CREATED_BILL_CANCEL_REJECTED A
						WHERE EBR_CREATED_SLNO = 1
							AND EBR_DS_CODE IN (46)
			 SELECT * FROM #TEMP `,

	Scrutinized_FSI_EBR : ` Select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_AC_Code from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
				inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
				inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
				inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
				where LFRDO_DT_Code = 30024 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
				and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
				and tlreg_Ds_Code in (4) and Tlreg_Lr_Number like '%FSI%' and HLRV_Company_Code = 1
				and TLREG_LR_Date >= '01-Jan-2023' and TLREG_ISLocked = 'N'
				order by TLREG_Updated_On desc`,

	Scrutinized_FPI_EBR : ` Select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_AC_Code from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
				inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
				inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
				inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
				where LFRDO_DT_Code = 30023 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
				and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
				and tlreg_Ds_Code in (4) and Tlreg_Lr_Number like '%FPI%' and HLRV_Company_Code = 1
				and TLREG_LR_Date >= '01-Jan-2023' and TLREG_ISLocked = 'N'
				order by TLREG_Updated_On desc`,

	Create_Status_FSI_EBR : ` Select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_AC_Code from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
				inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
				inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
				inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
				where LFRDO_DT_Code = 30024 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
				and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
				and tlreg_Ds_Code in (1) and Tlreg_Lr_Number like '%FSI%' and HLRV_Company_Code = 1
				and TLREG_LR_Date >= '01-Jan-2023' and TLREG_ISLocked = 'N'
				order by TLREG_Updated_On desc`,

	Creation_Status_FPI_EBR : ` Select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_AC_Code from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
				inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
				inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
				inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
				where LFRDO_DT_Code = 30023 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
				and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
				and tlreg_Ds_Code in (1) and Tlreg_Lr_Number like '%FPI%' and HLRV_Company_Code = 1
				and TLREG_LR_Date >= '01-Jan-2023' and TLREG_ISLocked = 'N'
				order by TLREG_Updated_On desc`,
	
	Journal_Rejected_Status_FSI_EBR : ` Select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_AC_Code from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
				inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
				inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
				inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
				where LFRDO_DT_Code = 30024 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
				and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
				and tlreg_Ds_Code in (17) and Tlreg_Lr_Number like '%FSI%' and HLRV_Company_Code = 1
				and TLREG_LR_Date >= '01-Jan-2023' and TLREG_ISLocked = 'N'
				order by TLREG_Updated_On desc`,

	Journal_Rejected_Status_FPI_EBR : ` Select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_AC_Code from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
				inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
				inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
				inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
				where LFRDO_DT_Code = 30024 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
				and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
				and tlreg_Ds_Code in (17) and Tlreg_Lr_Number like '%FPI%' and HLRV_Company_Code = 1
				and TLREG_LR_Date >= '01-Jan-2023' and TLREG_ISLocked = 'N'
				order by TLREG_Updated_On desc`,

	Rejected_Status_FPI_EBR : ` Select top 1 MUSER_Login_Name, TLREG_LR_Number,TLREG_AC_Code from EIP40FIN.ACP.FAS_T_Ledger_Register with (Nolock)
				inner join eip40fin.acp.fas_h_ledger_register_vendor with (Nolock) on TLREG_LR_Number = HLRV_LR_Number
				inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
				inner join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
				where LFRDO_DT_Code = 30024 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
				and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
				and tlreg_Ds_Code in (13) and Tlreg_Lr_Number like '%FPI%' and HLRV_Company_Code = 1
				and TLREG_LR_Date >= '01-Jan-2023' and TLREG_ISLocked = 'N'
				order by TLREG_Updated_On desc`,

	Journal_Approved_Status : `SELECT TOP 1 MUSER_Login_Name, TLREG_LR_Number 
				FROM EIP40FIN.ACP.FAS_T_Ledger_Register WITH (NOLOCK)
				INNER JOIN eip40fin.acp.fas_h_ledger_register_vendor WITH (NOLOCK) 
					ON TLREG_LR_Number = HLRV_LR_Number
				INNER JOIN eip40awm.ACS.ACS_L_User_Job_Functional_Roles LUJFR1 WITH (NOLOCK) 
					ON LUJFR1.LUJFR_Job_Code = TLREG_Job_Code  
				INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations LFRDO1 WITH (NOLOCK) 
					ON LUJFR1.LUJFR_FR_Code = LFRDO1.LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users WITH (NOLOCK) 
					ON MUSER_User_ID = LUJFR1.LUJFR_User_ID
				WHERE LFRDO1.LFRDO_DT_Code = 30055
				-- Condition for FR Code 1614 and DOPT Code 'C'
				AND LUJFR1.LUJFR_FR_Code = 1614 
				AND LFRDO1.LFRDO_DOPT_Code = 'C'
				AND LFRDO1.LFRDO_ISActive = 'Y'
				AND LUJFR1.LUJFR_ISActive = 'Y'
				AND EXISTS (
					SELECT 1 
					FROM eip40awm.ACS.ACS_L_User_Job_Functional_Roles LUJFR2
					INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations LFRDO2 
						ON LUJFR2.LUJFR_FR_Code = LFRDO2.LFRDO_FR_Code
					WHERE LUJFR2.LUJFR_User_ID = LUJFR1.LUJFR_User_ID
						AND LUJFR2.LUJFR_FR_Code = 2916 
						AND LFRDO2.LFRDO_DOPT_Code = 'V'
						AND LFRDO2.LFRDO_ISActive = 'Y'
						AND LUJFR2.LUJFR_ISActive = 'Y'
				)
				AND TLREG_Ds_Code = 19
				AND TLREG_LR_Number LIKE '%FPI%'
				AND HLRV_PT_Event_Code IN (1203)
				AND HLRV_Company_Code = 1
				AND HLRV_PO_Number IS NOT NULL
				AND TLREG_LR_Date >= '01-Jan-2023'
				AND TLREG_Currency_Code = 72
				AND TLREG_Balance_Amount > 0
				ORDER BY TLREG_Inserted_On DESC `,

	Journal_Approved_Status_FSI : `SELECT TOP 1 
			MUSER_Login_Name, 
			TLREG_LR_Number 
		FROM EIP40FIN.ACP.FAS_T_Ledger_Register WITH (Nolock)
		INNER JOIN eip40fin.acp.fas_h_ledger_register_vendor WITH (Nolock) ON TLREG_LR_Number = HLRV_LR_Number
		INNER JOIN eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
		INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations WITH (Nolock) ON LUJFR_FR_Code = LFRDO_FR_Code
		INNER JOIN eip40awm.ACS.ACS_M_Users WITH (Nolock) ON MUSER_User_ID = LUJFR_User_ID
		WHERE LFRDO_DT_Code = 30056 
		  AND LFRDO_DOPT_Code = 'C' 
		  AND LUJFR_FR_Code = 1032 
		  AND LFRDO_ISActive = 'Y' 
		  AND LUJFR_ISActive = 'Y'
		  AND TLREG_DS_Code = 19 
		  AND TLREG_LR_Number LIKE '%FSI%' -- Changed from '%FSI%'
		  AND HLRV_Company_Code = 1
		  AND TLREG_LR_Date >= '2023-01-01' 
		  AND TLREG_Balance_Amount > 0
		ORDER BY TLREG_Inserted_On DESC `,

	Journal_Rejected_Status : `SELECT TOP 1 MUSER_Login_Name, TLREG_LR_Number 
				FROM EIP40FIN.ACP.FAS_T_Ledger_Register WITH (NOLOCK)
				INNER JOIN eip40fin.acp.fas_h_ledger_register_vendor WITH (NOLOCK) 
					ON TLREG_LR_Number = HLRV_LR_Number
				INNER JOIN eip40awm.ACS.ACS_L_User_Job_Functional_Roles LUJFR1 WITH (NOLOCK) 
					ON LUJFR1.LUJFR_Job_Code = TLREG_Job_Code  
				INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations LFRDO1 WITH (NOLOCK) 
					ON LUJFR1.LUJFR_FR_Code = LFRDO1.LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users WITH (NOLOCK) 
					ON MUSER_User_ID = LUJFR1.LUJFR_User_ID
				WHERE LFRDO1.LFRDO_DT_Code = 30055
				-- Condition for FR Code 1614 and DOPT Code 'C'
				AND LUJFR1.LUJFR_FR_Code = 1614 
				AND LFRDO1.LFRDO_DOPT_Code = 'C'
				AND LFRDO1.LFRDO_ISActive = 'Y'
				AND LUJFR1.LUJFR_ISActive = 'Y'
				AND EXISTS (
					SELECT 1 
					FROM eip40awm.ACS.ACS_L_User_Job_Functional_Roles LUJFR2
					INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations LFRDO2 
						ON LUJFR2.LUJFR_FR_Code = LFRDO2.LFRDO_FR_Code
					WHERE LUJFR2.LUJFR_User_ID = LUJFR1.LUJFR_User_ID
						AND LUJFR2.LUJFR_FR_Code = 2916 
						AND LFRDO2.LFRDO_DOPT_Code = 'V'
						AND LFRDO2.LFRDO_ISActive = 'Y'
						AND LUJFR2.LUJFR_ISActive = 'Y'
				)
				AND TLREG_Ds_Code = 17
				AND TLREG_LR_Number LIKE '%FPI%'
				AND HLRV_PT_Event_Code IN (1203)
				AND HLRV_Company_Code = 1
				AND HLRV_PO_Number IS NOT NULL
				AND TLREG_LR_Date >= '01-Jan-2023'
				AND TLREG_Currency_Code = 72
				AND TLREG_Balance_Amount > 0
				ORDER BY TLREG_Inserted_On DESC `,

	Journal_Rejected_Status_FSI : `SELECT TOP 1 
			MUSER_Login_Name, 
			TLREG_LR_Number 
		FROM EIP40FIN.ACP.FAS_T_Ledger_Register WITH (Nolock)
		INNER JOIN eip40fin.acp.fas_h_ledger_register_vendor WITH (Nolock) ON TLREG_LR_Number = HLRV_LR_Number
		INNER JOIN eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (Nolock) ON LUJFR_Job_Code = TLREG_Job_Code  
		INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations WITH (Nolock) ON LUJFR_FR_Code = LFRDO_FR_Code
		INNER JOIN eip40awm.ACS.ACS_M_Users WITH (Nolock) ON MUSER_User_ID = LUJFR_User_ID
		WHERE LFRDO_DT_Code = 30056 
		  AND LFRDO_DOPT_Code = 'C' 
		  AND LUJFR_FR_Code = 1032 
		  AND LFRDO_ISActive = 'Y' 
		  AND LUJFR_ISActive = 'Y'
		  AND TLREG_DS_Code = 17 
		  AND TLREG_LR_Number LIKE '%FSI%' 
		  AND HLRV_Company_Code = 1
		  AND TLREG_LR_Date >= '2023-01-01' 
		  AND TLREG_Balance_Amount > 0
		ORDER BY TLREG_Inserted_On DESC `,

	Vendor_Bank_Guarantee_Vendor_creation : `select top 1 MUSER_Login_Name,MBA_BA_Code,MJPMT_Payment_Centre from eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) 	
			inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code 
						and LFRDO_FR_Code = '22500005'
			inner join EIP40GLM.MDM.GEM_M_Job_Payment_Centres with (Nolock) on LUJFR_Job_Code = MJPMT_Payment_Centre
						and MJPMT_DT_Code = 30023 and MJPMT_ISActive = 'Y'
			INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
			inner join eip40glm.mdm.BAM_M_Business_Associates with (Nolock) on MUSER_Company_Code  = MBA_Company_Code and 
						MBA_ISActive = 'Y' and MBA_Company_Code = 1
			Inner join eip40glm.MDM.BAM_M_Partner_Status on MPS_Status_Code = MBA_Status
			where LFRDO_DT_Code = 30093 and LFRDO_DOPT_Code = 'c' 
			and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y' 
			and MUSER_ISActive = 'Y'
			and MUSER_Company_Code = '1'
			and MBA_ISActive = 'Y'
			and MBA_BA_Code like ('PI0%')
			and not exists (select * from EIP40FIN.bgm.VBG_T_Vendor_Bank_Guarantee_Register 
			where MBA_BA_Code = TVBGR_Vendor_Code and MBA_Company_Code = TVBGR_Company_Code)
			group by MUSER_Login_Name,MBA_BA_Code,MJPMT_Payment_Centre `,

	Vendor_Bank_Guarantee_table : `select top 1 * from EIP40FIN.BGM.VBG_T_Vendor_Bank_Guarantee_Register
			order by TVBGR_Updated_On desc `,

	Data_Time : `SELECT DATENAME(NANOSECOND, GetDate()) AS DatePartString;`,

	VBG_Acknowledge : `SELECT TOP 1 
				U.MUSER_Login_Name,
				VBGR.TVBGR_VBGR_Number
			FROM 
				eip40awm.ACS.ACS_L_FR_Document_Operations DO WITH (NOLOCK)
			INNER JOIN 
				EIP40FIN.BGM.VBG_T_Vendor_Bank_Guarantee_Register VBGR WITH (NOLOCK)
				ON VBGR.TVBGR_DT_Code = DO.LFRDO_DT_Code 
				AND VBGR.TVBGR_Company_Code = 1
			inner join 
					eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) 
					on LUJFR_FR_Code = DO.LFRDO_FR_Code 
					AND DO.LFRDO_FR_Code = '22500005'
					AND LUJFR_ISActive = 'Y'
					AND LUJFR_Job_Code = VBGR.TVBGR_AC_Code
			INNER JOIN 
				eip40awm.ACS.ACS_M_Users U WITH (NOLOCK)
				ON U.MUSER_User_ID = LUJFR_User_ID
			Inner Join 
				eip40awm.ACS.ACS_L_FR_DT_Attribute_Operations DTA 
					On LFRAO_DT_Code = VBGR.TVBGR_DT_Code
				Left join eip40awm.acs.ACS_M_Document_Transaction_Attributes on 
					LFRAO_DT_Code = MDTA_DT_Code and 
					LFRAO_DTA_Code = MDTA_DTA_Code
					And LFRAO_DT_Code = '30093'
					and LFRAO_FR_Code = '22500005'
					and LFRAO_ISActive = 'Y'
					AND LFRAO_DTA_Code = 43
					AND LFRAO_DOPT_Code = 'C'
			WHERE 
				DO.LFRDO_DT_Code = 30093 
				AND DO.LFRDO_DOPT_Code = 'C' 
				AND DO.LFRDO_ISActive = 'Y' 
				AND U.MUSER_ISActive = 'Y'
				AND U.MUSER_Company_Code = '1'
				AND VBGR.TVBGR_DS_Code = 1
				
				AND VBGR.TVBGR_ISLocked = 'N'
				AND Not EXISTS (
					SELECT 1 
					FROM EIP40GLM.MDM.BAM_Vendor_Master VM
					WHERE U.MUSER_Reference_ID = VM.BVM_Vendor_code
				)
				AND U.MUSER_Reference_ID <> U.MUSER_Login_Name
				AND U.MUSER_Login_Name NOT LIKE 'PI%'
			ORDER BY 
				VBGR.TVBGR_Inserted_On DESC`,

	VBG_Format_Verification : `select top 1 MUSER_Login_Name,TVBGR_VBGR_Number from eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) 										
			inner join EIP40FIN.BGM.VBG_T_Vendor_Bank_Guarantee_Register on TVBGR_DT_Code = LFRDO_DT_Code and TVBGR_Company_Code = 1
			INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = TVBGR_Inserted_By
			where LFRDO_DT_Code = 30093 and LFRDO_DOPT_Code = 'C' 
			and LFRDO_ISActive = 'Y' 
			and MUSER_ISActive = 'Y'
			and MUSER_Company_Code = '1'
			and TVBGR_DS_Code = 12
			and LFRDO_FR_Code = '22500005'
			and TVBGR_ISLocked = 'N'
			Order by TVBGR_Updated_On desc `,

	VBG_Scrutiny : `select top 1 MUSER_Login_Name,TVBGR_VBGR_Number from eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) 										
			inner join EIP40FIN.BGM.VBG_T_Vendor_Bank_Guarantee_Register on TVBGR_DT_Code = LFRDO_DT_Code and TVBGR_Company_Code = 1
			INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = TVBGR_Inserted_By
			where LFRDO_DT_Code = 30093 and LFRDO_DOPT_Code = 'c' 
			and LFRDO_ISActive = 'Y' 
			and MUSER_ISActive = 'Y'
			and MUSER_Company_Code = '1'
			and TVBGR_DS_Code = 43
			and LFRDO_FR_Code = '22500005'
			and TVBGR_ISLocked = 'N'
			Order by TVBGR_Updated_On desc `,

	VBG_Extension_letter_Generation : `select top 1 MUSER_Login_Name,TVBGR_VBGR_Number from eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) 	
			inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code 
						and LFRDO_FR_Code = '22500006'
			inner join EIP40GLM.MDM.GEM_M_Job_Payment_Centres with (Nolock) on LUJFR_Job_Code = MJPMT_Payment_Centre
						and MJPMT_DT_Code = 30023 and MJPMT_ISActive = 'Y'
			INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
			inner join EIP40FIN.bgm.VBG_T_Vendor_Bank_Guarantee_Register on TVBGR_AC_Code = MJPMT_Payment_Centre
			where LFRDO_DT_Code = 30093 and LFRDO_DOPT_Code = 'c' 
			and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y' 
			and MUSER_ISActive = 'Y'
			and MUSER_Company_Code = '1'
			and TVBGR_ISLocked = 'N'
			and TVBGR_DS_Code = 4
			order by TVBGR_Updated_On desc `,

	VBG_Amendment : `select top 1 MUSER_Login_Name,TVBGR_VBGR_Number from eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) 	
			inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code 
						and LFRDO_FR_Code = '22500006'
			inner join EIP40GLM.MDM.GEM_M_Job_Payment_Centres with (Nolock) on LUJFR_Job_Code = MJPMT_Payment_Centre
						and MJPMT_DT_Code = 30023 and MJPMT_ISActive = 'Y'
			INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
			inner join EIP40FIN.bgm.VBG_T_Vendor_Bank_Guarantee_Register on TVBGR_AC_Code = MJPMT_Payment_Centre
			where LFRDO_DT_Code = 30093 and LFRDO_DOPT_Code = 'c' 
			and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y' 
			and MUSER_ISActive = 'Y'
			and MUSER_Company_Code = '1'
			and TVBGR_ISLocked = 'N'
			and TVBGR_DS_Code = 39
			order by TVBGR_Updated_On desc `,

	VBG_Order_Against : ` WITH ActiveRoles AS (
			SELECT LUJFR_User_ID, LUJFR_Job_Code,LUJFR_FR_Code
			FROM eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (NOLOCK)
			WHERE LUJFR_FR_Code = '22500005' AND LUJFR_ISActive = 'Y'
		),
		ActiveDocs AS (
			SELECT *
			FROM eip40awm.ACS.ACS_L_FR_Document_Operations WITH (NOLOCK)
			WHERE LFRDO_FR_Code = '22500005'
			  AND LFRDO_DT_Code = 30093
			  AND LFRDO_DOPT_Code = 'C'
			  AND LFRDO_ISActive = 'Y'
		),
		ValidCentres AS (
			SELECT MJPMT_Payment_Centre
			FROM EIP40GLM.MDM.GEM_M_Job_Payment_Centres WITH (NOLOCK)
			WHERE MJPMT_DT_Code = 30023 AND MJPMT_ISActive = 'Y'
		)

		SELECT TOP 1 MUSER_Login_Name, 
		HWO_WO_Number,
		MBGT_Description
		FROM ActiveDocs D
		JOIN ActiveRoles R ON R.LUJFR_FR_Code = D.LFRDO_FR_Code
		JOIN ValidCentres C ON R.LUJFR_Job_Code = C.MJPMT_Payment_Centre
		JOIN eip40awm.ACS.ACS_M_Users U WITH (NOLOCK) ON U.MUSER_User_ID = R.LUJFR_User_ID
		JOIN EIP40SCM.wom.ord_h_work_orders W 
			ON W.HWO_Payment_Centre = C.MJPMT_Payment_Centre
		JOIN eip40scm.wom.ORD_D_WO_Payment_Terms T 
			ON T.DWOPT_WO_Number = W.HWO_WO_Number 
				AND W.HWO_Company_code = 1 
				and W.HWO_DS_Code = 3
				and (T.DWOPT_BG_Value > 0 OR T.DWOPT_BG_Percent > 0)
				and DWOPT_BG_TYPE_Code <> 0
				and DWOPT_Quantum_Code = 100
		LEFT JOIN EIP40GLM.MDM.GEM_M_BG_Type B	
			ON B.MBGT_BG_Type_Code = T.DWOPT_BG_TYPE_Detail_Code 
			AND B.MBGT_BG_Group_Code = 2
		WHERE U.MUSER_ISActive = 'Y'
		  AND U.MUSER_Company_Code = '1'
		  AND W.HWO_WO_Date >= '2024-01-01'
		  AND NOT EXISTS (
			  SELECT 1 FROM EIP40FIN.BGM.VBG_L_Vendor_BG_LR 
			  WHERE LBGLR_Job_Code = W.HWO_Job_Code AND LBGLR_WO_Number = W.HWO_WO_Number
		) `,

	VBG_Order_Against_POD : `WITH ActiveRoles AS (
				SELECT LUJFR_User_ID, LUJFR_Job_Code, LUJFR_FR_Code
				FROM eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (NOLOCK)
				WHERE LUJFR_FR_Code = '22500005' 
				  AND LUJFR_ISActive = 'Y'
			),
			ActiveDocs AS (
				SELECT LFRDO_FR_Code, LFRDO_DT_Code, LFRDO_DOPT_Code
				FROM eip40awm.ACS.ACS_L_FR_Document_Operations WITH (NOLOCK)
				WHERE LFRDO_FR_Code = '22500005'
				  AND LFRDO_DT_Code = 30093
				  AND LFRDO_DOPT_Code = 'C'
				  AND LFRDO_ISActive = 'Y'
			),
			ValidCentres AS (
				SELECT MJPMT_Payment_Centre
				FROM EIP40GLM.MDM.GEM_M_Job_Payment_Centres WITH (NOLOCK)
				WHERE MJPMT_DT_Code = 30023 
				  AND MJPMT_ISActive = 'Y' 
				  AND MJPMT_Job_Code = MJPMT_Payment_Centre
			)

			SELECT TOP 1 
				U.MUSER_Login_Name, 
				T.DPOPT_PO_Number,
				MBGT_Description
			FROM ActiveDocs D
			JOIN ActiveRoles R ON R.LUJFR_FR_Code = D.LFRDO_FR_Code
			JOIN ValidCentres C ON R.LUJFR_Job_Code = C.MJPMT_Payment_Centre
			JOIN eip40awm.ACS.ACS_M_Users U WITH (NOLOCK) 
				ON U.MUSER_User_ID = R.LUJFR_User_ID
			JOIN EIP40SCM.PRC.ORD_D_Purchase_Order_Terms W WITH (NOLOCK) 
				ON W.DPOT_Payment_Center_Code = C.MJPMT_Payment_Centre
			JOIN EIP40SCM.PRC.ORD_H_Purchase_Orders P WITH (NOLOCK) 
				ON P.HPO_PO_Number = W.DPOT_PO_Number 
				AND P.HPO_DS_Code = 3
			JOIN EIP40SCM.PRC.ORD_D_PO_Payment_Terms T WITH (NOLOCK) 
				ON T.DPOPT_PO_Number = W.DPOT_PO_Number 
				AND W.DPOT_Company_Code = 1
				AND T.DPOPT_BG_Percent > 0
				AND DPOPT_Quantum_Code = 100
				AND DPOPT_BG_Type_Code <> 0
			LEFT JOIN EIP40GLM.MDM.GEM_M_BG_Type B WITH (NOLOCK) 
				ON B.MBGT_BG_Type_Code = T.DPOPT_BG_TYPE_Detail_Code 
				AND B.MBGT_BG_Group_Code = 1
				AND B.MBGT_ISActive = 'Y' 
				AND B.MBGT_Company_Code = 1
			WHERE U.MUSER_ISActive = 'Y'
			  AND U.MUSER_Company_Code = '1'
			  AND P.HPO_PO_Date >= '2024-01-01'
			  AND NOT EXISTS (
				  SELECT 1 
				  FROM EIP40FIN.BGM.VBG_L_Vendor_BG_LR WITH (NOLOCK)
				  WHERE LBGLR_Job_Code = P.HPO_Job_Code 
					AND LBGLR_PO_Number = P.HPO_PO_Number
			  ) `,

	VBG_Linking_For_Vendor_Another_POD_Order : `WITH ActiveRoles AS (
				SELECT LUJFR_User_ID, LUJFR_Job_Code, LUJFR_FR_Code
				FROM eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (NOLOCK)
				WHERE LUJFR_FR_Code = '22500005' 
				  AND LUJFR_ISActive = 'Y'
			),
			ActiveDocs AS (
				SELECT LFRDO_FR_Code, LFRDO_DT_Code, LFRDO_DOPT_Code
				FROM eip40awm.ACS.ACS_L_FR_Document_Operations WITH (NOLOCK)
				WHERE LFRDO_FR_Code = '22500005'
				  AND LFRDO_DT_Code = 30093
				  AND LFRDO_DOPT_Code = 'C'
				  AND LFRDO_ISActive = 'Y'
			),
			ValidCentres AS (
				SELECT MJPMT_Payment_Centre
				FROM EIP40GLM.MDM.GEM_M_Job_Payment_Centres WITH (NOLOCK)
				WHERE MJPMT_DT_Code = 30023 
				  AND MJPMT_ISActive = 'Y' 
				  AND MJPMT_Job_Code = MJPMT_Payment_Centre
			),
			FinalResult AS (
				SELECT DISTINCT
					U.MUSER_Login_Name,
					P.HPO_PO_Number,
					TVBGR.TVBGR_VBGR_Number,
					MBGT_Description
				FROM ActiveDocs D
				JOIN ActiveRoles R ON R.LUJFR_FR_Code = D.LFRDO_FR_Code
				JOIN ValidCentres C ON R.LUJFR_Job_Code = C.MJPMT_Payment_Centre
				JOIN eip40awm.ACS.ACS_M_Users U WITH (NOLOCK) 
					ON U.MUSER_User_ID = R.LUJFR_User_ID
				JOIN EIP40SCM.PRC.ORD_D_Purchase_Order_Terms W WITH (NOLOCK) 
					ON W.DPOT_Payment_Center_Code = C.MJPMT_Payment_Centre
				JOIN EIP40SCM.PRC.ORD_H_Purchase_Orders P WITH (NOLOCK) 
					ON P.HPO_PO_Number = W.DPOT_PO_Number 
					AND P.HPO_DS_Code = 3
				JOIN EIP40SCM.PRC.ORD_D_PO_Payment_Terms T WITH (NOLOCK) 
					ON T.DPOPT_PO_Number = P.HPO_PO_Number
					AND T.DPOPT_BG_Percent > 0
					AND W.DPOT_Company_Code = 1
				JOIN EIP40FIN.BGM.VBG_L_Vendor_BG_LR LBGLR WITH (NOLOCK)
					ON LBGLR.LBGLR_Job_Code = P.HPO_Job_Code 
				JOIN EIP40FIN.BGM.VBG_T_Vendor_Bank_Guarantee_Register TVBGR WITH (NOLOCK)
					ON TVBGR.TVBGR_VBGR_Number = LBGLR.LBGLR_VBGR_Number
					AND TVBGR.TVBGR_Vendor_Code = P.HPO_BA_Code
				LEFT JOIN EIP40GLM.MDM.GEM_M_BG_Type B WITH (NOLOCK) 
					ON B.MBGT_BG_Type_Code = T.DPOPT_BG_TYPE_Detail_Code 
					AND B.MBGT_BG_Group_Code = 1
					AND B.MBGT_ISActive = 'Y' 
					AND B.MBGT_Company_Code = 1
				WHERE 
					U.MUSER_ISActive = 'Y'
					AND U.MUSER_Company_Code = '1'
					AND P.HPO_PO_Date >= '2024-01-01'
					AND T.DPOPT_BG_TYPE_Detail_Code = TVBGR.TVBGR_BG_Type_Code
					AND TVBGR.TVBGR_Balance_Value > 10
					AND TVBGR.TVBGR_BG_Value <> TVBGR.TVBGR_Utilized_Value
					AND NOT EXISTS (
						SELECT 1
						FROM EIP40FIN.BGM.VBG_L_Vendor_BG_LR L2 WITH (NOLOCK)
						WHERE 
							L2.LBGLR_PO_Number = P.HPO_PO_Number
							AND L2.LBGLR_VBGR_Number = TVBGR.TVBGR_VBGR_Number
					)
					AND EXISTS (
						SELECT 1
						FROM EIP40FIN.BGM.VBG_L_Vendor_BG_LR L2 WITH (NOLOCK)
						JOIN EIP40FIN.BGM.VBG_T_Vendor_Bank_Guarantee_Register T2 WITH (NOLOCK)
							ON T2.TVBGR_VBGR_Number = L2.LBGLR_VBGR_Number
						JOIN EIP40SCM.PRC.ORD_D_PO_Payment_Terms PT2 WITH (NOLOCK)
							ON PT2.DPOPT_PO_Number = L2.LBGLR_PO_Number
						WHERE T2.TVBGR_Vendor_Code = TVBGR.TVBGR_Vendor_Code
						  AND T2.TVBGR_VBGR_Number = TVBGR.TVBGR_VBGR_Number
						  AND PT2.DPOPT_BG_TYPE_Detail_Code = T.DPOPT_BG_TYPE_Detail_Code
						  AND L2.LBGLR_PO_Number <> P.HPO_PO_Number
					)
			)

			SELECT TOP 1 * 
			FROM FinalResult
			ORDER BY HPO_PO_Number DESC;
					`,
				
	VBG_Linking_For_Vendor_Another_WOD_Order : `WITH ActiveRoles AS (
					SELECT LUJFR_User_ID, LUJFR_Job_Code, LUJFR_FR_Code
					FROM eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (NOLOCK)
					WHERE LUJFR_FR_Code = '22500005' 
					  AND LUJFR_ISActive = 'Y'
				),
				ActiveDocs AS (
					SELECT LFRDO_FR_Code, LFRDO_DT_Code, LFRDO_DOPT_Code
					FROM eip40awm.ACS.ACS_L_FR_Document_Operations WITH (NOLOCK)
					WHERE LFRDO_FR_Code = '22500005'
					  AND LFRDO_DT_Code = 30093
					  AND LFRDO_DOPT_Code = 'C'
					  AND LFRDO_ISActive = 'Y'
				),
				ValidCentres AS (
					SELECT MJPMT_Payment_Centre
					FROM EIP40GLM.MDM.GEM_M_Job_Payment_Centres WITH (NOLOCK)
					WHERE MJPMT_DT_Code = 30023 
					  AND MJPMT_ISActive = 'Y' 
					  AND MJPMT_Job_Code = MJPMT_Payment_Centre
				),
				FinalResult AS (
					SELECT DISTINCT
						U.MUSER_Login_Name,
						W.HWO_WO_Number,
						TVBGR.TVBGR_VBGR_Number,
						B.MBGT_Description
					FROM ActiveDocs D
					JOIN ActiveRoles R ON R.LUJFR_FR_Code = D.LFRDO_FR_Code
					JOIN ValidCentres C ON R.LUJFR_Job_Code = C.MJPMT_Payment_Centre
					JOIN eip40awm.ACS.ACS_M_Users U WITH (NOLOCK) 
						ON U.MUSER_User_ID = R.LUJFR_User_ID
					JOIN EIP40SCM.WOM.ORD_H_Work_Orders W WITH (NOLOCK) 
						ON W.HWO_Payment_Centre = C.MJPMT_Payment_Centre
					JOIN EIP40SCM.WOM.ORD_D_WO_Payment_Terms P WITH (NOLOCK) 
						ON W.HWO_WO_Number = P.DWOPT_WO_Number 
						AND W.HWO_DS_Code = 3
						AND W.HWO_Company_Code = 1
						AND P.DWOPT_BG_Percent > 0
					LEFT JOIN EIP40GLM.MDM.GEM_M_BG_Type B WITH (NOLOCK) 
						ON B.MBGT_BG_Type_Code = P.DWOPT_BG_TYPE_Detail_Code 
						AND B.MBGT_BG_Group_Code = 2
						AND B.MBGT_ISActive = 'Y' 
						AND B.MBGT_Company_Code = 1
					JOIN EIP40FIN.BGM.VBG_L_Vendor_BG_LR LBGLR WITH (NOLOCK)
						ON LBGLR.LBGLR_Job_Code = W.HWO_Job_Code 
					JOIN EIP40FIN.BGM.VBG_T_Vendor_Bank_Guarantee_Register TVBGR WITH (NOLOCK)
						ON TVBGR.TVBGR_VBGR_Number = LBGLR.LBGLR_VBGR_Number
						AND TVBGR.TVBGR_Vendor_Code = W.HWO_BA_Code
					WHERE 
						U.MUSER_ISActive = 'Y'
						AND U.MUSER_Company_Code = '1'
						AND W.HWO_WO_Date >= '2024-01-01'
						AND P.DWOPT_BG_TYPE_Detail_Code = TVBGR.TVBGR_BG_Type_Code
						AND TVBGR.TVBGR_Balance_Value > 10
						AND TVBGR.TVBGR_BG_Value <> TVBGR.TVBGR_Utilized_Value
						AND NOT EXISTS (
							SELECT 1
							FROM EIP40FIN.BGM.VBG_L_Vendor_BG_LR L2 WITH (NOLOCK)
							WHERE 
								L2.LBGLR_WO_Number = W.HWO_WO_Number
								AND L2.LBGLR_VBGR_Number = TVBGR.TVBGR_VBGR_Number
						)
				)

				SELECT TOP 1 * 
				FROM FinalResult
				ORDER BY HWO_WO_Number DESC; `,

	Employee_certification_Creation : `SELECT TOP 1 
					MUSER_Login_Name,
					TLREG_LR_Number
				FROM eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (NOLOCK)
				INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations WITH (NOLOCK) 
					ON LUJFR_FR_Code = LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users WITH (NOLOCK) 
					ON MUSER_User_ID = LUJFR_User_ID
				INNER JOIN EIP40FIN.ACP.FAS_T_Ledger_Register WITH (NOLOCK) 
					ON LUJFR_Job_Code = TLREG_Job_Code
				WHERE LFRDO_DT_Code = 30022
				  AND LFRDO_DOPT_Code = 'F'
				  AND LFRDO_ISActive = 'Y'
				  AND LUJFR_ISActive = 'Y'
				  AND MUSER_ISActive = 'Y'
				  AND TLREG_DS_Code = 1
				  AND LFRDO_FR_Code = 1034
				  AND LUJFR_FR_Code = 1034
				  AND TLREG_Company_Code = 1
				  AND TLREG_Employee_Certification = 'Q'
				GROUP BY MUSER_Login_Name, TLREG_LR_Number, TLREG_Updated_On
				ORDER BY TLREG_Updated_On DESC`,

	Scrutiny_ITR_Filing_Details_Verified_Creation :`SELECT TOP 1 
					MUSER_Login_Name,
					TLREG_LR_Number,
					TGFS_Return_Period
					FROM EIP40FIN.TAX.GST_T_GSTIN_Filing_Status G WITH (NOLOCK)
					JOIN EIP40FIN.ACP.FAS_D_Ledger_Register_Vendor_Bills D WITH (NOLOCK)
						ON D.DLRVB_BA_GSTIN_Number = G.TGFS_GST_Number
					JOIN EIP40FIN.ACP.FAS_T_Ledger_Register T WITH (NOLOCK)
						ON D.DLRVB_LR_Number = T.TLREG_LR_Number
					join EIP40FIN.ACP.FAS_H_Ledger_Register_Vendor H with (Nolock)
						on H.HLRV_LR_Number = T.TLREG_LR_Number
					join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) 
						ON LUJFR_Job_Code = TLREG_Job_Code  
					join eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) 
						on LUJFR_FR_Code = LFRDO_FR_Code
					JOIN eip40awm.ACS.ACS_M_Users with (Nolock)
						ON MUSER_User_ID = LUJFR_User_ID
					WHERE 
						G.TGFS_Year = '2025-2026'
						AND D.DLRVB_DT_Code = 30023
						AND H.HLRV_PT_Event_Code = 1203
						And G.TGFS_Return_Valid = 'Y'
						AND T.TLREG_DS_Code IN (1, 12, 17)
						AND T.TLREG_Company_Code = 1
						AND T.TLREG_ISLocked = 'N'
						AND LFRDO_DT_Code = 30023 and LFRDO_DOPT_Code = 'S' and LUJFR_FR_Code = 2916
						and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
							ORDER BY T.TLREG_Updated_On DESC `,

	Acknowledgement : `select top 1 MUSER_Login_Name, TLREG_LR_Number,hlrv_po_number,dlrvb_invoice_number,dlrvb_invoice_date from EIP40FIN.acp.fas_t_ledger_register with (nolock)
		inner join eip40fin.acp.fas_h_ledger_register_vendor with (nolock) on hlrv_lr_number = tlreg_lr_number
		inner join EIP40FIN.acp.FAS_D_Ledger_Register_Vendor_Bills on DLRVB_LR_Number= hlrv_lr_number
		inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on TLREG_Job_Code = LUJFR_Job_Code
		inner join Eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
		INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
		Inner Join EIP40FIN.COM.GEN_T_Document_Attachment with (Nolock) on TFADA_Document_Number = HLRV_LR_Number and TFADA_File_Name <> 'EIP_Logo.png'
			where LFRDO_DT_Code = 30023 and LFRDO_DOPT_Code = 'C' 
			and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
			and tlreg_ds_code in (1,43) and TLREG_LR_Number like '%FPI%' and TLREG_Company_Code = 1  
			and TLREG_DT_Code = 30023 and TLREG_Employee_Certification = 'N'
			order by TLREG_Updated_On desc`,

	Acknowledgement_Verified : `select top 1 MUSER_Login_Name, TLREG_LR_Number,hlrv_po_number,dlrvb_invoice_number,dlrvb_invoice_date from EIP40FIN.acp.fas_t_ledger_register with (nolock)
		inner join eip40fin.acp.fas_h_ledger_register_vendor with (nolock) on hlrv_lr_number = tlreg_lr_number
		inner join EIP40FIN.acp.FAS_D_Ledger_Register_Vendor_Bills on DLRVB_LR_Number= hlrv_lr_number
		inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on TLREG_Job_Code = LUJFR_Job_Code
		inner join Eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
		INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
		Inner Join EIP40FIN.COM.GEN_T_Document_Attachment with (Nolock) on TFADA_Document_Number = HLRV_LR_Number and TFADA_File_Name <> 'EIP_Logo.png'
			where LFRDO_DT_Code = 30023 and LFRDO_DOPT_Code = 'C' 
			and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
			and tlreg_ds_code in (12) and TLREG_LR_Number like '%FPI%' and TLREG_Company_Code = 1  
			and TLREG_DT_Code = 30023 and TLREG_Employee_Certification = 'N'
			order by TLREG_Updated_On desc`,

	Acknowledgement_Verified_SubContractor : `select top 1 MUSER_Login_Name, TLREG_LR_Number,HLRV_WO_Number,dlrvb_invoice_number,dlrvb_invoice_date from EIP40FIN.acp.fas_t_ledger_register with (nolock)
		inner join eip40fin.acp.fas_h_ledger_register_vendor with (nolock) on hlrv_lr_number = tlreg_lr_number
		inner join EIP40FIN.acp.FAS_D_Ledger_Register_Vendor_Bills on DLRVB_LR_Number= hlrv_lr_number
		inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on TLREG_Job_Code = LUJFR_Job_Code
		inner join Eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
		INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
		Inner Join EIP40FIN.COM.GEN_T_Document_Attachment with (Nolock) on TFADA_Document_Number = HLRV_LR_Number and TFADA_File_Name <> 'EIP_Logo.png'
			where LFRDO_DT_Code = 30024 and LFRDO_DOPT_Code = 'C' 
			and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
			and tlreg_ds_code in (12) and TLREG_LR_Number like '%FSI%' and TLREG_Company_Code = 1  
			and TLREG_DT_Code = 30024 and TLREG_Employee_Certification = 'N'
			order by TLREG_Updated_On desc `,

	Acknowledgement_SubContractor : `select top 1 MUSER_Login_Name, TLREG_LR_Number,HLRV_WO_Number,dlrvb_invoice_number,dlrvb_invoice_date from EIP40FIN.acp.fas_t_ledger_register with (nolock)
		inner join eip40fin.acp.fas_h_ledger_register_vendor with (nolock) on hlrv_lr_number = tlreg_lr_number
		inner join EIP40FIN.acp.FAS_D_Ledger_Register_Vendor_Bills on DLRVB_LR_Number= hlrv_lr_number
		inner join eip40awm.ACS.ACS_L_User_Job_Functional_Roles with (Nolock) on TLREG_Job_Code = LUJFR_Job_Code
		inner join Eip40awm.ACS.ACS_L_FR_Document_Operations with (Nolock) on LUJFR_FR_Code = LFRDO_FR_Code
		INNER JOIN eip40awm.ACS.ACS_M_Users with (Nolock) ON MUSER_User_ID = LUJFR_User_ID
		Inner Join EIP40FIN.COM.GEN_T_Document_Attachment with (Nolock) on TFADA_Document_Number = HLRV_LR_Number and TFADA_File_Name <> 'EIP_Logo.png'
			where LFRDO_DT_Code = 30024 and LFRDO_DOPT_Code = 'C' 
			and LFRDO_ISActive = 'Y' and LUJFR_ISActive = 'Y'
			and tlreg_ds_code in (1,42) and TLREG_LR_Number like '%FSI%' and TLREG_Company_Code = 1  
			and TLREG_DT_Code = 30024 and TLREG_Employee_Certification = 'N'
			order by TLREG_Updated_On desc `,

	EBR_Status : `select top 1 * from eip40fin.acp.fas_t_ledger_register order by TLREG_Updated_On desc`,


	Employee_Certified : `SELECT TOP 1 MUSER_Login_Name,
			 TLREG_LR_Number
				FROM eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (NOLOCK)
				INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations WITH (NOLOCK) 
					ON LUJFR_FR_Code = LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users WITH (NOLOCK) 
					ON MUSER_User_ID = LUJFR_User_ID
				INNER JOIN EIP40FIN.ACP.FAS_T_Ledger_Register WITH (NOLOCK) 
					ON LUJFR_Job_Code = TLREG_Job_Code
				WHERE LFRDO_DT_Code = 30022
				  AND LFRDO_DOPT_Code = 'F'
				  AND LFRDO_ISActive = 'Y'
				  AND LUJFR_ISActive = 'Y'
				  AND MUSER_ISActive = 'Y'
				  AND TLREG_DS_Code = 43
				  AND LFRDO_FR_Code = 1034
				  AND LUJFR_FR_Code = 1034
				  AND TLREG_Company_Code = 1
				  AND TLREG_Employee_Certification = 'Y'
				GROUP BY MUSER_Login_Name, TLREG_LR_Number, TLREG_Updated_On
				ORDER BY TLREG_Updated_On DESC`,

	Employee_Rejects : `SELECT TOP 1 MUSER_Login_Name,
			 TLREG_LR_Number
				FROM eip40awm.ACS.ACS_L_User_Job_Functional_Roles WITH (NOLOCK)
				INNER JOIN eip40awm.ACS.ACS_L_FR_Document_Operations WITH (NOLOCK) 
					ON LUJFR_FR_Code = LFRDO_FR_Code
				INNER JOIN eip40awm.ACS.ACS_M_Users WITH (NOLOCK) 
					ON MUSER_User_ID = LUJFR_User_ID
				INNER JOIN EIP40FIN.ACP.FAS_T_Ledger_Register WITH (NOLOCK) 
					ON LUJFR_Job_Code = TLREG_Job_Code
				WHERE LFRDO_DT_Code = 30022
				  AND LFRDO_DOPT_Code = 'F'
				  AND LFRDO_ISActive = 'Y'
				  AND LUJFR_ISActive = 'Y'
				  AND MUSER_ISActive = 'Y'
				  AND TLREG_DS_Code = 13
				  AND LFRDO_FR_Code = 1034
				  AND LUJFR_FR_Code = 1034
				  AND TLREG_Company_Code = 1
				  AND TLREG_Employee_Certification in ('Q')
				GROUP BY MUSER_Login_Name, TLREG_LR_Number, TLREG_Updated_On
				ORDER BY TLREG_Updated_On DESC`,




















 }
}

export function executeQuery(arg0: string, query_document: string) {
  throw new Error("Function not implemented.")
}
