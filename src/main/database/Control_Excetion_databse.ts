import * as sql from 'mssql';

let pool: sql.ConnectionPool;

interface RequestWithTimeout extends sql.Request {
  timeout: number;
}

export async function getDatabaseConnection(databaseType: string): Promise<sql.ConnectionPool> {
    let config: sql.config;

    switch (databaseType) {
        case 'FAS':
            config = {
                user: 'QAScriptLakeLogin',
                password: 'DBQ@AS!789#',
                server: '172.31.61.105',
                database: 'EIP40FIN',
                requestTimeout: 60000,
                options: {
                    encrypt: true,
                    trustServerCertificate: true,
                    requestTimeout: 120000,
                },
            };
            break;

        case 'FIN':
            config = {
                user: 'FIN4LOGIN',
                password: 'FIN4LOGIN@@qa',
                server: '172.31.61.105',
                database: 'EIP40FIN',
                requestTimeout: 60000,
                options: {
                    encrypt: true,
                    trustServerCertificate: true,
                    requestTimeout: 120000,
                },
            };
            break;

        default:
            throw new Error(`Unsupported database type: ${databaseType}`);
    }

    pool = await new sql.ConnectionPool(config).connect();
    console.log('✅ Connected to DB');
    return pool;
}

export async function executeQuery(databaseType: string, query: string): Promise<any> {
    const startTime = Date.now();

    try {
        const pool = await getDatabaseConnection(databaseType);
        const request = pool.request() as RequestWithTimeout;
        request.timeout = 120000;
        const result = await request.query(query);
        const duration = ((Date.now() - startTime) / 1000).toFixed(2);
        console.log(`⏱️ Query executed in ${duration} seconds`);
        return result;
    } catch (error) {
        const duration = ((Date.now() - startTime) / 1000).toFixed(2);
        console.error(`❌ Query failed after ${duration} seconds`);
        console.error(error);
        throw new Error(`Error executing query: ${error}`);
    }
}

