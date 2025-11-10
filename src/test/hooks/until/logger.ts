import * as fs from 'fs';
import path from 'path';
import { ICreateAttachment } from '@cucumber/cucumber/lib/runtime/attachment_manager';
import winston from 'winston';

// Ensure log directory exists
const logDir = path.resolve('test-results/logs');
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

// Create a writable stream for raw console logging
const logStream = fs.createWriteStream(path.join(logDir, 'full_console_log.txt'), { flags: 'a' });

// Winston Logger setup
const Logger = winston.createLogger({
    transports: [
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.uncolorize({ level: true, message: true, raw: true }),
                winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                winston.format.align(),
                winston.format.printf(info => `${info.timestamp} ${info.level}: ${info.message}`),
            ),
        }),
        new winston.transports.File({
            filename: path.join(logDir, 'execution.log'),
            format: winston.format.combine(
                winston.format.uncolorize({ level: true, message: true, raw: true }),
                winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                winston.format.align(),
                winston.format.printf(info => `${info.timestamp} ${info.level}: ${info.message}`),
            ),
        }),
    ],
});

// Save original console methods safely without bind errors
const originalConsoleMethods = {
    log: console.log,
    error: console.error,
    warn: console.warn,
    info: console.info,
};

(['log', 'error', 'warn', 'info'] as const).forEach((method) => {
    console[method] = (...args: any[]) => {
        const msg = args
            .map((arg) => (typeof arg === 'string' ? arg : JSON.stringify(arg)))
            .join(' ');
        const time = new Date().toISOString();
        logStream.write(`[${time}] [${method.toUpperCase()}] ${msg}\n`);

        // Call original console method
        originalConsoleMethods[method](...args);
    };
});

const TEST_SEPARATOR = "******************************************************************************";

export default class Log {
    public static testBegin(scenario: string): void {
        this.printLogs(`Scenario: ${scenario} - Started`, TEST_SEPARATOR);
    }

    public static testEnd(scenario: string, status: string): void {
        this.printLogs(`Scenario: ${scenario} - ${status}`, TEST_SEPARATOR);
    }

    private static printLogs(msg: string, separator: string) {
        Logger.info(separator);
        Logger.info(msg.toUpperCase());
        Logger.info(separator);
    }

    public static info(message: string | null | unknown): void {
        Logger.info(message);
    }

    public static error(error: string): void {
        Logger.error(error);
    }

    public static attachText(attach: ICreateAttachment, message: string): void {
        Logger.info(message);
        attach(message);
    }
}
