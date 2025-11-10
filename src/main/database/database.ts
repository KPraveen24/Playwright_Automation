import * as sql from 'mssql';
import { fixture } from '../../test/hooks/Pagefixture';
 
let pool: sql.ConnectionPool;
 
export async function getDatabaseConnection(databaseType: string): Promise<sql.Request> {
    let config: sql.config;
 
    switch (databaseType) {
        case 'FAS':
            config = {
                user: 'QAScriptLakeLogin',
                password: 'DBQ@AS!789#',
                server: '172.31.61.105',
                database: 'EIP40FIN',
                options: {
                    encrypt: true,
                    trustServerCertificate: true,
                    
                },               
            };
            break;
 
        case 'AWM':
            config = {
                user: 'QAScriptLakeLogin',
                password: 'DBQ@AS!789#',
                server: '172.31.61.105',
                database: 'EIP40AWM',
                options: {
                    encrypt: true,
                    trustServerCertificate: true,
                },
            };
            break;
 
        case 'EIP':
            config = {
                user: 'QAScriptLakeLogin',
                password: 'DBQ@AS!789#',
                server: '172.31.61.105',
                database: 'Travels',
                options: {
                    encrypt: true,
                    trustServerCertificate: true,
                },
            };
            break;
 
        case 'SCM':
            config = {
                user: 'QAScriptLakeLogin',
                password: 'DBQ@AS!789#',
                server: '172.31.61.105',
                database: 'EIP40SCM',
                options: {
                    encrypt: true,
                    trustServerCertificate: true,
                },
            };
            break;
 
            case 'GLM':
            config = {
                user: 'QAScriptLakeLogin',
                password: 'DBQ@AS!789#',
                server: '172.31.61.105',
                database: 'EIP40GLM',
                options: {
                    encrypt: true,
                    trustServerCertificate: true,
                },
            };
            break;

            case 'AC':
                config = {
                    user: 'QAScriptLakeLogin',
                    password: 'DBQ@AS!789#',
                    server: '172.31.61.105',
                    database: 'EIP40AC',
                    options: {
                        encrypt: true,
                        trustServerCertificate: true,
                        
                    },               
                };
                break;
 
        default:
            throw new Error(`Unsupported database type: ${databaseType}`);
    }
    console.log('----  DataBase Connect successfully ----'),
    pool = await new sql.ConnectionPool(config).connect();
    return pool.request();
}
 
export async function executeQuery(databaseType: string, query: string): Promise<any> {
    await fixture.page.waitForTimeout(5000)
    try {
        const request = await getDatabaseConnection(databaseType);
        const result = await request.query(query);
        return result;
    } catch (e) {
        throw new Error(`Error executing query: ${e}`);
    }

}
