export class Control_Exceptions_Query {
    
    public static Query = {

        Details_FI01 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'FI01'
					order by CTED_Inserted_On desc`,

        Details_FI05 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'FI05'
					order by CTED_Inserted_On desc`,

        Details_FI06 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'FI06'
					order by CTED_Inserted_On desc`,

        Details_FI07 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'FI07'
					order by CTED_Inserted_On desc`,

        Details_FI08 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'FI08'
					order by CTED_Inserted_On desc`,

        Details_FI09 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'FI09'
					order by CTED_Inserted_On desc`,

        Details_FI10 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'FI10'
					order by CTED_Inserted_On desc`,

        Details_FI11 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'FI11'
					order by CTED_Inserted_On desc`,

        Details_FI12 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'FI12'
					order by CTED_Inserted_On desc`,

        Details_FI17 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'FI17'
					order by CTED_Inserted_On desc`,
                            
        Details_IC05 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'IC05'
					order by CTED_Inserted_On desc`,

        Details_IC15 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'IC15'
					order by CTED_Inserted_On desc`,

        Details_IC16 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'IC16'
					order by CTED_Inserted_On desc`,
        Details_FI20 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'FI20'
					order by CTED_Inserted_On desc`,
        Details_IC17 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'IC17'
					order by CTED_Inserted_On desc`,
        Details_IC23 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'IC23'
					order by CTED_Inserted_On desc`,
        Details_IC24 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'IC24'
					order by CTED_Inserted_On desc`,
        Details_IC25 : `select * from EIP40AC.COM.CTRL_T_Exceptions_Details where CTED_Inserted_On = getdate() and CTED_Code = 'IC25'
					order by CTED_Inserted_On desc`,
        
        Mater_Table_FI01 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = GETDATE()-90 where CME_Code = 'FI01'`,
        Mater_Table_FI05 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = GETDATE()-90 where CME_Code = 'FI05'`,
        Mater_Table_FI06 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = GETDATE()-90 where CME_Code = 'FI06'`,
        Mater_Table_FI07 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = GETDATE()-90 where CME_Code = 'FI07'`,
        Mater_Table_FI08 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = GETDATE()-90 where CME_Code = 'FI08'`,
        Mater_Table_FI09 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = GETDATE()-90 where CME_Code = 'FI09'`,
        Mater_Table_FI10 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = GETDATE()-90 where CME_Code = 'FI10'`,
        Mater_Table_FI11 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = DATEADD(YEAR, -5, GETDATE()) where CME_Code = 'FI11'`,
        Mater_Table_FI12 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = DATEADD(YEAR, -5, GETDATE()) where CME_Code = 'FI12'`,
        Mater_Table_FI17 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = GETDATE()-90 where CME_Code = 'FI17'`,
        Mater_Table_IC05 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = GETDATE()-90 where CME_Code = 'IC05'`,
        Mater_Table_IC15 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = DATEADD(YEAR, -5, GETDATE()) where CME_Code = 'IC15'`,
        Mater_Table_IC16 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = DATEADD(YEAR, -5, GETDATE()) where CME_Code = 'IC16'`,
        Mater_Table_FI20 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = Null where CME_Code = 'FI20'`,
        Mater_Table_IC17 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = Null where CME_Code = 'IC17'`,
        Mater_Table_IC23 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = GETDATE()-90 where CME_Code = 'IC23'`,
        Mater_Table_IC24 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = GETDATE()-90 where CME_Code = 'IC24'`,
        Mater_Table_IC25 : `update EIP40AC.COM.CTRL_M_Exceptions set CME_Cutoff_Date = GETDATE()-90 where CME_Code = 'IC25'`,
            

        Select_Master_Table_FI01 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'FI01'`,
        Select_Master_Table_FI05 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'FI05'`,
        Select_Master_Table_FI06 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'FI06'`,
        Select_Master_Table_FI07 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'FI07'`,
        Select_Master_Table_FI08 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'FI08'`,
        Select_Master_Table_FI09 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'FI09'`,
        Select_Master_Table_FI10 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'FI10'`,
        Select_Master_Table_FI11 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'FI11'`,
        Select_Master_Table_FI12 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'FI12'`,
        Select_Master_Table_FI17 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'FI17'`,
        Select_Master_Table_IC05 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'IC05'`,
        Select_Master_Table_IC15 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'IC15'`,
        Select_Master_Table_IC16 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'IC16'`,
        Select_Master_Table_FI20 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'FI20'`,
        Select_Master_Table_IC17 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'IC17'`,
        Select_Master_Table_IC23 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'IC23'`,
        Select_Master_Table_IC24 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'IC24'`,
        Select_Master_Table_IC25 : `select CME_Cutoff_Date ,* from EIP40AC.COM.CTRL_M_Exceptions where CME_Code = 'IC25'`,
        

    }

    public static Scheduler = {

        SP_FI01 : `Exec COM.FIN_SP_Control_Exceptions_FI01`,
        SP_FI05 : `Exec COM.FIN_SP_Control_Exceptions_FI05`,
        SP_FI06 : `Exec COM.FIN_SP_Control_Exceptions_FI06`,
        SP_FI07 : `Exec COM.FIN_SP_Control_Exceptions_FI07_FI08 @intDTCode = 30023, @strExceptionCode = 'FI07'`,
        SP_FI08 : `Exec COM.FIN_SP_Control_Exceptions_FI07_FI08  @intDTCode = 30024, @strExceptionCode = 'FI08'`,
        SP_FI09 : `Exec COM.FIN_SP_Control_Exceptions_FI09_FI10 @intDTCode = 30023, @strExceptionCode = 'FI09'`,
        SP_FI10 : `Exec COM.FIN_SP_Control_Exceptions_FI09_FI10  @intDTCode = 30024, @strExceptionCode = 'FI10'`,
        SP_FI11 : `Exec COM.FIN_SP_Control_Exceptions_FI11`,
        SP_FI12 : `Exec COM.FIN_SP_Control_Exceptions_FI12`,
        SP_FI17 : `Exec COM.FIN_SP_Control_Exceptions_FI17`,
        SP_IC05 : `Exec COM.FIN_SP_Control_Exceptions_IC05`,
        SP_IC15 : `Exec COM.FIN_SP_Control_Exceptions_IC15`,
        SP_IC16 : `Exec COM.FIN_SP_Control_Exceptions_IC16`,
        SP_FI20 : `Exec JCM.JCM_SP_Control_Exceptions_FI20`,
        SP_IC17 : `Exec JCM.JCM_SP_Control_Exceptions_IC17`,
        SP_IC23 : `Exec COM.FIN_SP_Control_Exceptions_IC23`,
        SP_IC24 : `Exec COM.FIN_SP_Control_Exceptions_IC24`,
        SP_IC25 : `Exec COM.FIN_SP_Control_Exceptions_IC25`,
        SP_Due_Date_FSI : `EXEC ##Testing_Get_FSI_Mismatched_DueDates_EBR`,
    }

    public static Temp_SP = {

       SP : `USE EIP40FIN
                GO

                CREATE OR ALTER PROCEDURE ##Testing_Get_FSI_Mismatched_DueDates_EBR

                /*
                EXEC ##Testing_Get_FSI_Mismatched_DueDates_EBR
                */

                AS
                BEGIN
                    SET NOCOUNT ON

                    IF OBJECT_ID('tempdb..#MismatchedDueDates') IS NOT NULL
                        DROP TABLE #MismatchedDueDates;

                    CREATE TABLE #MismatchedDueDates (
                        HLRV_Company_Code VARCHAR(50),
                        HLRV_LR_Number VARCHAR(50),
                        HLRV_WO_Number VARCHAR(50),
                        DLRV_WO_Bill_Number VARCHAR(50),
                        HLRV_Due_Date DATE,
                        DWOPT_Credit_Code INT,
                        DWOPT_Ref_Date_Type_Detail_Code VARCHAR(50),
                        MTD_Trans_Type_Desc VARCHAR(100),
                        [WO Date] DATE,
                        [Bill Date] DATE,
                        [Bill To Date] DATE,
                        [Invoice Date] DATE,
                        HLRV_Inserted_Date DATE,
                        Correct_Due_Date DATE,
                        Match_Status VARCHAR(20)
                    );

                    INSERT INTO #MismatchedDueDates
                    SELECT DISTINCT
                        L.HLRV_Company_Code,
                        L.HLRV_LR_Number,
                        L.HLRV_WO_Number,
                        DV.DLRV_WO_Bill_Number,
                        L.HLRV_Due_Date,
                        P.DWOPT_Credit_Code,
                        P.DWOPT_Ref_Date_Type_Detail_Code,
                        TD.MTD_Trans_Type_Desc,
                        WO.HWO_WO_Date AS [WO Date],
                        B.HBILL_Bill_Date AS [Bill Date],
                        B.HBILL_To_Date AS [Bill To Date],
                        B.HBILL_Subcontractor_Invoice_Date AS [Invoice Date],
                        CONVERT(date, L.HLRV_Inserted_On) AS HLRV_Inserted_Date,

                        CASE 
                            WHEN TD.MTD_Trans_Type_Desc = 'WO Date'
                                THEN DATEADD(DAY, P.DWOPT_Credit_Code, WO.HWO_WO_Date)
                            WHEN TD.MTD_Trans_Type_Desc = 'Bill Date'
                                THEN DATEADD(DAY, P.DWOPT_Credit_Code, B.HBILL_Bill_Date)
                            WHEN TD.MTD_Trans_Type_Desc = 'Bill To Date'
                                THEN DATEADD(DAY, P.DWOPT_Credit_Code, B.HBILL_To_Date)
                            WHEN TD.MTD_Trans_Type_Desc = 'Invoice Date'
                                THEN DATEADD(DAY, P.DWOPT_Credit_Code, B.HBILL_Subcontractor_Invoice_Date)
                        END AS Correct_Due_Date,

                        CASE 
                            WHEN L.HLRV_Due_Date = 
                                CASE 
                                    WHEN TD.MTD_Trans_Type_Desc = 'WO Date'
                                        THEN DATEADD(DAY, P.DWOPT_Credit_Code, WO.HWO_WO_Date)
                                    WHEN TD.MTD_Trans_Type_Desc = 'Bill Date'
                                        THEN DATEADD(DAY, P.DWOPT_Credit_Code, B.HBILL_Bill_Date)
                                    WHEN TD.MTD_Trans_Type_Desc = 'Bill To Date'
                                        THEN DATEADD(DAY, P.DWOPT_Credit_Code, B.HBILL_To_Date)
                                    WHEN TD.MTD_Trans_Type_Desc = 'Invoice Date'
                                        THEN DATEADD(DAY, P.DWOPT_Credit_Code, B.HBILL_Subcontractor_Invoice_Date)
                                END
                            THEN 'MATCHED'
                            ELSE 'MISMATCHED'
                        END AS Match_Status

                    FROM EIP40SCM.WOM.ORD_D_WO_Payment_Terms P
                    INNER JOIN EIP40SCM.WOM.ORD_H_Work_Orders WO
                        ON WO.HWO_WO_Number = P.DWOPT_WO_Number
                    INNER JOIN eip40glm.MDM.GEM_M_PT_Events EV
                        ON EV.MPTE_Event_Code = P.DWOPT_Event_Code
                    INNER JOIN Eip40glm.MDM.GEM_M_Transaction_Types TT
                        ON TT.MTT_TT_Code = P.DWOPT_Ref_Date_Type_Code
                    INNER JOIN eip40glm.MDM.GEM_M_Transaction_Details TD
                        ON TD.MTD_Trans_Type_Code = TT.MTT_TT_Code
                    AND TD.MTD_Trans_Detail_Code = P.DWOPT_Ref_Date_Type_Detail_Code
                    INNER JOIN eip40scm.wom.ser_h_bills B
                        ON B.HBILL_WO_Number = P.DWOPT_WO_Number
                    INNER JOIN eip40scm.WOM.SER_T_Work_Order_Bill_Deductions BD
                        ON BD.TWOBD_Bill_Number = B.HBILL_Bill_Number
                    INNER JOIN Eip40fin.acp.FAS_H_Ledger_Register_Vendor L
                        ON L.HLRV_WO_Number = P.DWOPT_WO_Number
                        AND L.HLRV_PT_Event_Code = EV.MPTE_Event_Code
                        AND L.HLRV_PT_Credit_Days = P.DWOPT_Credit_Code
                    INNER JOIN eip40fin.acp.fas_d_ledger_register_vendor DV
                        ON DV.DLRV_LR_Number = L.HLRV_LR_Number
                        AND DV.DLRV_WO_Bill_Number = B.HBILL_Bill_Number
                    INNER JOIN eip40fin.acp.fas_t_ledger_register T
                        ON T.Tlreg_lr_number = L.Hlrv_lr_number

                    WHERE TLREG_LR_Date >= DATEADD(DAY, -2, GETDATE())
                    AND L.HLRV_Due_Date <> 
                            CASE 
                                WHEN TD.MTD_Trans_Type_Desc = 'WO Date'
                                    THEN DATEADD(DAY, P.DWOPT_Credit_Code, WO.HWO_WO_Date)
                                WHEN TD.MTD_Trans_Type_Desc = 'Bill Date'
                                    THEN DATEADD(DAY, P.DWOPT_Credit_Code, B.HBILL_Bill_Date)
                                WHEN TD.MTD_Trans_Type_Desc = 'Bill To Date'
                                    THEN DATEADD(DAY, P.DWOPT_Credit_Code, B.HBILL_To_Date)
                                WHEN TD.MTD_Trans_Type_Desc = 'Invoice Date'
                                    THEN DATEADD(DAY, P.DWOPT_Credit_Code, B.HBILL_Subcontractor_Invoice_Date)
                            END


                    SELECT *
                    FROM #MismatchedDueDates
                    WHERE Match_Status = 'MISMATCHED'
                    ORDER BY Match_Status DESC

                END
                GO `,
    }

}