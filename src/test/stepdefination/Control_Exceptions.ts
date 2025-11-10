import { Given,setDefaultTimeout, Then, When } from "@cucumber/cucumber";
import * as sql from "../../main/database/database";
import * as Control_Exception_Sql from "../../main/database/Control_Excetion_databse";
import { Control_Exceptions_Query } from "../../main/database/Control_Excetion_Query";
import { fixture } from "../hooks/Pagefixture";
import * as testdata from "../../main/testdata/testdata.json";

setDefaultTimeout(180000);

Given('Verify master table exceptions Cut Off Date to update', async function () {
    
        await fixture.page.goto(testdata.Environment)
        await fixture.page.waitForTimeout(1000)
        const query_document = Control_Exceptions_Query.Query.Mater_Table_FI01
        const data_connection = await sql.executeQuery('AC', query_document);

        const query = Control_Exceptions_Query.Query.Select_Master_Table_FI01;
        const data_connection1 = await sql.executeQuery('AC', query);
        const recordset = data_connection1.recordset;

        if (recordset.length > 0) {
            const columns = Object.keys(recordset[0]);
            recordset.forEach((row: { [x: string]: any; }) => {
                columns.forEach(column => {
                    console.log(`${column}  :  ${row[column]}`);
                });
            });
        } else {
            console.log('No records found.');
        }

  });


  When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI01', async function () {
        
        const query_document = Control_Exceptions_Query.Scheduler.SP_FI01
        const data_connection = await Control_Exception_Sql.executeQuery('FAS', query_document);
        await fixture.page.waitForTimeout(100000)
        console.log('Executed Successfully')

  });

  Then('Verify Data is stored in execption table', async function () {
    
    const query = Control_Exceptions_Query.Query.Details_FI01;
    const data_connection = await sql.executeQuery('AC', query);
    const recordset = data_connection.recordset;

    if (recordset.length > 0) {
        const columns = Object.keys(recordset[0]);
        recordset.forEach((row: { [x: string]: any; }) => {
            columns.forEach(column => {
                console.log(`${column}  :  ${row[column]}`);
            });
        });
    } else {
        console.log('No records found.');
    }

  });


  Given('Verify master table exceptions Cut Off Date to update FI05', async function () {

        await fixture.page.goto(testdata.Environment)
        await fixture.page.waitForTimeout(1000)
        const query_document = Control_Exceptions_Query.Query.Mater_Table_FI05
        const data_connection = await sql.executeQuery('AC', query_document);

        const query = Control_Exceptions_Query.Query.Select_Master_Table_FI05
        const data_connection1 = await sql.executeQuery('AC', query);
        const recordset = data_connection1.recordset;

        if (recordset.length > 0) {
            const columns = Object.keys(recordset[0]);
            recordset.forEach((row: { [x: string]: any; }) => {
                columns.forEach(column => {
                    console.log(`${column}  :  ${row[column]}`);
                });
            });
        } else {
            console.log('No records found.');
        }
  });

  When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI05', async function () {

    const query_document = Control_Exceptions_Query.Scheduler.SP_FI05
    const data_connection = await sql.executeQuery('FAS', query_document);
    await fixture.page.waitForTimeout(100000)
    console.log('Executed Successfully')

  });

  Then('Verify Data is stored in execption table FI05', async function () {
      
    const query = Control_Exceptions_Query.Query.Details_FI05
    const data_connection = await sql.executeQuery('AC', query)
    const recordset = data_connection.recordset;

    if (recordset.length > 0) {
        const columns = Object.keys(recordset[0]);
        recordset.forEach((row: { [x: string]: any; }) => {
            columns.forEach(column => {
                console.log(`${column}  :  ${row[column]}`);
            });
        });
    } else {
        console.log('No records found.');
    }

  });

  Given('Verify master table exceptions Cut Off Date to update FI06', async function () {
        await fixture.page.goto(testdata.Environment)
        await fixture.page.waitForTimeout(1000)
        const query_document = Control_Exceptions_Query.Query.Mater_Table_FI06
        const data_connection = await sql.executeQuery('AC', query_document);

        const query = Control_Exceptions_Query.Query.Select_Master_Table_FI06
        const data_connection1 = await sql.executeQuery('AC', query);
        const recordset = data_connection1.recordset;

        if (recordset.length > 0) {
            const columns = Object.keys(recordset[0]);
            recordset.forEach((row: { [x: string]: any; }) => {
                columns.forEach(column => {
                    console.log(`${column}  :  ${row[column]}`);
                });
            });
        } else {
            console.log('No records found.');
        }
  });

  When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI06', async function () {
    const query_document = Control_Exceptions_Query.Scheduler.SP_FI06
    const data_connection = await sql.executeQuery('FAS', query_document);
    await fixture.page.waitForTimeout(100000)
    console.log('Executed Successfully')
  });

  Then('Verify Data is stored in execption table FI06', async function () {
      
    const query = Control_Exceptions_Query.Query.Details_FI06
    const data_connection = await sql.executeQuery('AC', query);
    const recordset = data_connection.recordset;

    if (recordset.length > 0) {
        const columns = Object.keys(recordset[0]);
        recordset.forEach((row: { [x: string]: any; }) => {
            columns.forEach(column => {
                console.log(`${column}  :  ${row[column]}`);
            });
        });
    } else {
        console.log('No records found.');
    }

  });

  Given('Verify master table exceptions Cut Off Date to update FI07', async function () {
        await fixture.page.goto(testdata.Environment)
        await fixture.page.waitForTimeout(1000)
        const query_document = Control_Exceptions_Query.Query.Mater_Table_FI07
        const data_connection = await sql.executeQuery('AC', query_document);

        const query = Control_Exceptions_Query.Query.Select_Master_Table_FI07
        const data_connection1 = await sql.executeQuery('AC', query);
        const recordset = data_connection1.recordset;

        if (recordset.length > 0) {
            const columns = Object.keys(recordset[0]);
            recordset.forEach((row: { [x: string]: any; }) => {
                columns.forEach(column => {
                    console.log(`${column}  :  ${row[column]}`);
                });
            });
        } else {
            console.log('No records found.');
        }
  });

  When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI07', async function () {
    const query_document = Control_Exceptions_Query.Scheduler.SP_FI07
    const data_connection = await sql.executeQuery('FAS', query_document);
    await fixture.page.waitForTimeout(100000)
    console.log('Executed Successfully')
    
  });

  Then('Verify Data is stored in execption table FI07', async function () {
      
    const query = Control_Exceptions_Query.Query.Details_FI07
    const data_connection = await sql.executeQuery('AC', query);
    const recordset = data_connection.recordset;

    if (recordset.length > 0) {
        const columns = Object.keys(recordset[0]);
        recordset.forEach((row: { [x: string]: any; }) => {
            columns.forEach(column => {
                console.log(`${column}  :  ${row[column]}`);
            });
        });
    } else {
        console.log('No records found.');
    }

  });

  Given('Verify master table exceptions Cut Off Date to update FI08', async function () {
        await fixture.page.goto(testdata.Environment)
        await fixture.page.waitForTimeout(1000)
        const query_document = Control_Exceptions_Query.Query.Mater_Table_FI08
        const data_connection = await sql.executeQuery('AC', query_document);

        const query = Control_Exceptions_Query.Query.Select_Master_Table_FI08
        const data_connection1 = await sql.executeQuery('AC', query);
        const recordset = data_connection1.recordset;

        if (recordset.length > 0) {
            const columns = Object.keys(recordset[0]);
            recordset.forEach((row: { [x: string]: any; }) => {
                columns.forEach(column => {
                    console.log(`${column}  :  ${row[column]}`);
                });
            });
        } else {
            console.log('No records found.');
        }
  });

  When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI08', async function () {

    const query_document = Control_Exceptions_Query.Scheduler.SP_FI08
    const data_connection1 = await sql.executeQuery('FAS', query_document);
    await fixture.page.waitForTimeout(100000)
    console.log('Executed Successfully')
    
  });

  Then('Verify Data is stored in execption table FI08', async function () {
      
    const query = Control_Exceptions_Query.Query.Details_FI08
    const data_connection = await sql.executeQuery('AC', query);
    const recordset = data_connection.recordset;

    if (recordset.length > 0) {
        const columns = Object.keys(recordset[0]);
        recordset.forEach((row: { [x: string]: any; }) => {
            columns.forEach(column => {
                console.log(`${column}  :  ${row[column]}`);
            });
        });
    } else {
        console.log('No records found.');
    }

  });

  Given('Verify master table exceptions Cut Off Date to update FI09', async function () {
        await fixture.page.goto(testdata.Environment)
        await fixture.page.waitForTimeout(1000)
        const query_document = Control_Exceptions_Query.Query.Mater_Table_FI09
        const data_connection = await sql.executeQuery('AC', query_document);

        const query = Control_Exceptions_Query.Query.Select_Master_Table_FI09
        const data_connection1 = await sql.executeQuery('AC', query);
        const recordset = data_connection1.recordset;

        if (recordset.length > 0) {
            const columns = Object.keys(recordset[0]);
            recordset.forEach((row: { [x: string]: any; }) => {
                columns.forEach(column => {
                    console.log(`${column}  :  ${row[column]}`);
                });
            });
        } else {
            console.log('No records found.');
        }
  });

  When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI09', async function () {
    const query_document = Control_Exceptions_Query.Scheduler.SP_FI09
    await Control_Exception_Sql.executeQuery('FAS', query_document);
    console.log('Executed Successfully')
    
  });

  Then('Verify Data is stored in execption table FI09', async function () {
      
    const query = Control_Exceptions_Query.Query.Details_FI09
    const data_connection = await sql.executeQuery('AC', query);
    const recordset = data_connection.recordset;

    if (recordset.length > 0) {
        const columns = Object.keys(recordset[0]);
        recordset.forEach((row: { [x: string]: any; }) => {
            columns.forEach(column => {
                console.log(`${column}  :  ${row[column]}`);
            });
        });
    } else {
        console.log('No records found.');
    }

  });

  Given('Verify master table exceptions Cut Off Date to update FI10', async function () {
        await fixture.page.goto(testdata.Environment)
        await fixture.page.waitForTimeout(1000)
        const query_document = Control_Exceptions_Query.Query.Mater_Table_FI10
        const data_connection = await sql.executeQuery('AC', query_document);

        const query = Control_Exceptions_Query.Query.Select_Master_Table_FI10
        const data_connection1 = await sql.executeQuery('AC', query);
        const recordset = data_connection1.recordset;

        if (recordset.length > 0) {
            const columns = Object.keys(recordset[0]);
            recordset.forEach((row: { [x: string]: any; }) => {
                columns.forEach(column => {
                    console.log(`${column}  :  ${row[column]}`);
                });
            });
        } else {
            console.log('No records found.');
        }
  });

  When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI10', async function () {
    const query_document = Control_Exceptions_Query.Scheduler.SP_FI10
    await fixture.page.waitForTimeout(8000)
    await Control_Exception_Sql.executeQuery('FAS', query_document);    
    console.log('Executed Successfully')
    
  });

  Then('Verify Data is stored in execption table FI10', async function () {
      
    const query = Control_Exceptions_Query.Query.Details_FI10
    const data_connection = await sql.executeQuery('AC', query);
    const recordset = data_connection.recordset;

    if (recordset.length > 0) {
        const columns = Object.keys(recordset[0]);
        recordset.forEach((row: { [x: string]: any; }) => {
            columns.forEach(column => {
                console.log(`${column}  :  ${row[column]}`);
            });
        });
    } else {
        console.log('No records found.');
    }

  });

  Given('Verify master table exceptions Cut Off Date to update FI11', async function () {
        await fixture.page.goto(testdata.Environment)
        await fixture.page.waitForTimeout(1000)
        const query_document = Control_Exceptions_Query.Query.Mater_Table_FI11
        const data_connection = await sql.executeQuery('AC', query_document);

        const query = Control_Exceptions_Query.Query.Select_Master_Table_FI11
        const data_connection1 = await sql.executeQuery('AC', query);
        const recordset = data_connection1.recordset;

        if (recordset.length > 0) {
            const columns = Object.keys(recordset[0]);
            recordset.forEach((row: { [x: string]: any; }) => {
                columns.forEach(column => {
                    console.log(`${column}  :  ${row[column]}`);
                });
            });
        } else {
            console.log('No records found.');
        }
  });

  When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI11', async function () {
    
    const query_document = Control_Exceptions_Query.Scheduler.SP_FI11;
        try {
            await sql.executeQuery('FAS',query_document);
            console.log('Executed Successfully');
        } catch (err) {
            console.error('Failed to execute stored procedure:', err);
        }
  });

  Then('Verify Data is stored in execption table FI11', async function () {
      
    const query = Control_Exceptions_Query.Query.Details_FI11
    const data_connection = await sql.executeQuery('AC', query);
    const recordset = data_connection.recordset;

    if (recordset.length > 0) {
        const columns = Object.keys(recordset[0]);
        recordset.forEach((row: { [x: string]: any; }) => {
            columns.forEach(column => {
                console.log(`${column}  :  ${row[column]}`);
            });
        });
    } else {
        console.log('No records found.');
    }

  });

  Given('Verify master table exceptions Cut Off Date to update FI12', async function () {
    
        await fixture.page.goto(testdata.Environment)
        await fixture.page.waitForTimeout(1000)
        const query_document = Control_Exceptions_Query.Query.Mater_Table_FI12
        const data_connection = await sql.executeQuery('AC', query_document);

        const query = Control_Exceptions_Query.Query.Select_Master_Table_FI12
        const data_connection1 = await sql.executeQuery('AC', query);
        const recordset = data_connection1.recordset;

        if (recordset.length > 0) {
            const columns = Object.keys(recordset[0]);
            recordset.forEach((row: { [x: string]: any; }) => {
                columns.forEach(column => {
                    console.log(`${column}  :  ${row[column]}`);
                });
            });
        } else {
            console.log('No records found.');
        }
  });

  When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI12', async function () {

    const query_document = Control_Exceptions_Query.Scheduler.SP_FI12
    await fixture.page.waitForTimeout(8000)
    const data_connection = await sql.executeQuery('FAS', query_document);    
    console.log('Executed Successfully')

  });
  

  Then('Verify Data is stored in execption table FI12', async function () {
      
    const query = Control_Exceptions_Query.Query.Details_FI12
    const data_connection = await sql.executeQuery('AC', query);
    const recordset = data_connection.recordset;

    if (recordset.length > 0) {
        const columns = Object.keys(recordset[0]);
        recordset.forEach((row: { [x: string]: any; }) => {
            columns.forEach(column => {
                console.log(`${column}  :  ${row[column]}`);
            });
        });
    } else {
        console.log('No records found.');
    }

  });

  Given('Verify master table exceptions Cut Off Date to update FI17', async function () {
        await fixture.page.goto(testdata.Environment)
        await fixture.page.waitForTimeout(1000)
        const query_document = Control_Exceptions_Query.Query.Mater_Table_FI17
        const data_connection = await sql.executeQuery('AC', query_document);

        const query = Control_Exceptions_Query.Query.Select_Master_Table_FI17
        const data_connection1 = await sql.executeQuery('AC', query);
        const recordset = data_connection1.recordset;

        if (recordset.length > 0) {
            const columns = Object.keys(recordset[0]);
            recordset.forEach((row: { [x: string]: any; }) => {
                columns.forEach(column => {
                    console.log(`${column}  :  ${row[column]}`);
                });
            });
        } else {
            console.log('No records found.');
        }
  });

  When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI17', async function () {
    const query_document = Control_Exceptions_Query.Scheduler.SP_FI17
    const data_connection = await sql.executeQuery('FAS', query_document);
    await fixture.page.waitForTimeout(100000)
    console.log('Executed Successfully')
    
  });

  Then('Verify Data is stored in execption table FI17', async function () {
      
    const query = Control_Exceptions_Query.Query.Details_FI17
    const data_connection = await sql.executeQuery('AC', query);
    const recordset = data_connection.recordset;

    if (recordset.length > 0) {
        const columns = Object.keys(recordset[0]);
        recordset.forEach((row: { [x: string]: any; }) => {
            columns.forEach(column => {
                console.log(`${column}  :  ${row[column]}`);
            });
        });
    } else {
        console.log('No records found.');
    }

  });

   Given('Verify master table exceptions Cut Off Date to update IC05', async function () {
             
        await fixture.page.goto(testdata.Environment)
        await fixture.page.waitForTimeout(1000)
        const query_document = Control_Exceptions_Query.Query.Mater_Table_IC05
        const data_connection = await sql.executeQuery('AC', query_document);

        const query = Control_Exceptions_Query.Query.Select_Master_Table_IC05
        const data_connection1 = await sql.executeQuery('AC', query);
        const recordset = data_connection1.recordset;

        if (recordset.length > 0) {
            const columns = Object.keys(recordset[0]);
            recordset.forEach((row: { [x: string]: any; }) => {
                columns.forEach(column => {
                    console.log(`${column}  :  ${row[column]}`);
                });
            });
        } else {
            console.log('No records found.');
        }
        });

    When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC05', async function () {
            const query_document = Control_Exceptions_Query.Scheduler.SP_IC05
            const data_connection = await sql.executeQuery('FAS', query_document);
            await fixture.page.waitForTimeout(100000)
            console.log('Executed Successfully')

        });

    Then('Verify Data is stored in execption table IC05', async function () {
           
            const query = Control_Exceptions_Query.Query.Details_IC05
            const data_connection = await sql.executeQuery('AC', query);
            const recordset = data_connection.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.');
            }
        });

    Given('Verify master table exceptions Cut Off Date to update IC15', async function () {
             
            await fixture.page.goto(testdata.Environment)
            await fixture.page.waitForTimeout(1000)
            const query_document = Control_Exceptions_Query.Query.Mater_Table_IC15
            const data_connection = await sql.executeQuery('AC', query_document);

            const query = Control_Exceptions_Query.Query.Select_Master_Table_IC15
            const data_connection1 = await sql.executeQuery('AC', query);
            const recordset = data_connection1.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.');
            }
        });

    When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC15', async function () {

            const query_document = Control_Exceptions_Query.Scheduler.SP_IC15
            const data_connection = await Control_Exception_Sql.executeQuery('FAS', query_document);
            console.log('Executed Successfully')

        });

    Then('Verify Data is stored in execption table IC15', async function () {

            const query = Control_Exceptions_Query.Query.Details_IC15
            const data_connection = await sql.executeQuery('AC', query);
            const recordset = data_connection.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.');
            }
        });

    Given('Verify master table exceptions Cut Off Date to update IC16', async function () {
             
            await fixture.page.goto(testdata.Environment)
            await fixture.page.waitForTimeout(1000)
            const query_document = Control_Exceptions_Query.Query.Mater_Table_IC16
            const data_connection = await sql.executeQuery('AC', query_document);

            const query = Control_Exceptions_Query.Query.Select_Master_Table_IC16
            const data_connection1 = await sql.executeQuery('AC', query);
            const recordset = data_connection1.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.');
            }
            
        });

    When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC16', async function () {
           
            const query_document = Control_Exceptions_Query.Scheduler.SP_IC16
            const data_connection = await Control_Exception_Sql.executeQuery('FAS', query_document);
            console.log('Executed Successfully')

        });

    Then('Verify Data is stored in execption table IC16', async function () {

            const query = Control_Exceptions_Query.Query.Details_IC16
            const data_connection = await sql.executeQuery('AC', query);
            const recordset = data_connection.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.')
            }
        });

    Given('Verify master table exceptions Cut Off Date to update IC17', async function () {

            await fixture.page.goto(testdata.Environment)
            await fixture.page.waitForTimeout(1000)
            const query_document = Control_Exceptions_Query.Query.Mater_Table_IC17
            const data_connection = await sql.executeQuery('AC', query_document);

            const query = Control_Exceptions_Query.Query.Select_Master_Table_IC17
            const data_connection1 = await sql.executeQuery('AC', query);
            const recordset = data_connection1.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.');
            }
        });
       
    When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC17', async function () {
           
            const query_document = Control_Exceptions_Query.Scheduler.SP_IC17
            const data_connection = await Control_Exception_Sql.executeQuery('FAS', query_document);
            console.log('Executed Successfully')
        });

    Then('Verify Data is stored in execption table IC17', async function () {

            const query = Control_Exceptions_Query.Query.Details_IC17
            const data_connection = await sql.executeQuery('AC', query);
            const recordset = data_connection.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.')
            }
        });

    Given('Verify master table exceptions Cut Off Date to update FI20', async function () {

            await fixture.page.goto(testdata.Environment)
            await fixture.page.waitForTimeout(1000)
            const query_document = Control_Exceptions_Query.Query.Mater_Table_FI20
            const data_connection = await sql.executeQuery('AC', query_document);

            const query = Control_Exceptions_Query.Query.Select_Master_Table_FI20
            const data_connection1 = await sql.executeQuery('AC', query);
            const recordset = data_connection1.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.');
            }
        });

    When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor FI20', async function () {
           
            const query_document = Control_Exceptions_Query.Scheduler.SP_FI20
            const data_connection = await sql.executeQuery('FAS', query_document);
            await fixture.page.waitForTimeout(100000)
            console.log('Executed Successfully')
        });

    Then('Verify Data is stored in execption table FI20', async function () {

            const query = Control_Exceptions_Query.Query.Details_FI20
            const data_connection = await sql.executeQuery('AC', query);
            const recordset = data_connection.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.')
            }
        });

    Given('Verify master table exceptions Cut Off Date to update IC23', async function () {

            await fixture.page.goto(testdata.Environment)
            await fixture.page.waitForTimeout(1000)
            const query_document = Control_Exceptions_Query.Query.Mater_Table_IC23
            const data_connection = await sql.executeQuery('AC', query_document);

            const query = Control_Exceptions_Query.Query.Select_Master_Table_IC23
            const data_connection1 = await sql.executeQuery('AC', query);
            const recordset = data_connection1.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.');
            }
        });

    When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC23', async function () {
           
            const query_document = Control_Exceptions_Query.Scheduler.SP_IC23
            const data_connection = await sql.executeQuery('FAS', query_document);
            await fixture.page.waitForTimeout(100000)
            console.log('Executed Successfully')
        });

    Then('Verify Data is stored in execption table IC23', async function () {

            const query = Control_Exceptions_Query.Query.Details_IC23
            const data_connection = await sql.executeQuery('AC', query);
            const recordset = data_connection.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.')
            }
        });

    Given('Verify master table exceptions Cut Off Date to update IC24', async function () {

            await fixture.page.goto(testdata.Environment)
            await fixture.page.waitForTimeout(1000)
            const query_document = Control_Exceptions_Query.Query.Mater_Table_IC24
            const data_connection = await sql.executeQuery('AC', query_document);

            const query = Control_Exceptions_Query.Query.Select_Master_Table_IC24
            const data_connection1 = await sql.executeQuery('AC', query);
            const recordset = data_connection1.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.');
            }
        });

    When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC24', async function () {
           
            const query_document = Control_Exceptions_Query.Scheduler.SP_IC24
            const data_connection = await sql.executeQuery('FAS', query_document);
            await fixture.page.waitForTimeout(100000)
            console.log('Executed Successfully')
        });

    Then('Verify Data is stored in execption table IC24', async function () {

            const query = Control_Exceptions_Query.Query.Details_IC24
            const data_connection = await sql.executeQuery('AC', query);
            const recordset = data_connection.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.')
            }
        });

    Given('Verify master table exceptions Cut Off Date to update IC25', async function () {
            
            await fixture.page.goto(testdata.Environment)
            await fixture.page.waitForTimeout(1000)
            const query_document = Control_Exceptions_Query.Query.Mater_Table_IC25
            const data_connection = await sql.executeQuery('AC', query_document);

            const query = Control_Exceptions_Query.Query.Select_Master_Table_IC25
            const data_connection1 = await sql.executeQuery('AC', query);
            const recordset = data_connection1.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.');
            }
        });

    When('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor IC25', async function () {
           
            const query_document = Control_Exceptions_Query.Scheduler.SP_IC25
            const data_connection = await sql.executeQuery('FAS', query_document);
            await fixture.page.waitForTimeout(100000)
            console.log('Executed Successfully')
        });

    Then('Verify Data is stored in execption table IC25', async function () {

            const query = Control_Exceptions_Query.Query.Details_IC25
            const data_connection = await sql.executeQuery('AC', query);
            const recordset = data_connection.recordset;

            if (recordset.length > 0) {
                const columns = Object.keys(recordset[0]);
                recordset.forEach((row: { [x: string]: any; }) => {
                    columns.forEach(column => {
                        console.log(`${column}  :  ${row[column]}`);
                    });
                });
            } else {
                console.log('No records found.')
            }
        });

    Given('Execute Scheduler in Multiple EBR with same Invoice Sub Contractor Due Date FSI', async function () {
           
            const query_document = Control_Exceptions_Query.Scheduler.SP_Due_Date_FSI
            const result = await Control_Exception_Sql.executeQuery('FIN', query_document);
            console.log('📄 SP Results:');
            console.table(result.recordset);
            result.recordset.forEach((row: { HLRV_Company_Code: any; HLRV_LR_Number: any; Match_Status: any; Correct_Due_Date: any; HLRV_Due_Date: any }) => {
            console.log(
                `${row.HLRV_Company_Code} | ${row.HLRV_LR_Number} | ${row.Match_Status} | ${row.Correct_Due_Date} | ${row.HLRV_Due_Date}`
            );
            });
            console.log('Executed Successfully')
            
        });

     Given('Create Temp Store Procedure for Due Date Mismatch FSI', async function () {

        const query_document = Control_Exceptions_Query.Scheduler.SP_IC25
        await sql.executeQuery('FAS', query_document);
        console.log('Created Successfully')

     });
