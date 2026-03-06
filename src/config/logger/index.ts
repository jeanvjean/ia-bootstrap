import {
    ConsoleLogger,
    Injectable,
    LoggerService,
} from '@nestjs/common';
import { createSocket, type Socket } from 'node:dgram';
import envConfig from '../env/setup';

export const APP_LOGGER = 'APP_LOGGER';

let globalLoggerInstance: LoggerService | null = null;

type AppLogLevel = 'log' | 'error' | 'warn' | 'debug' | 'verbose';

class PapertrailClient {
    private readonly host: string;

    private readonly port: number;

    private readonly socket: Socket;

    private readonly hostname: string;

    private readonly appName: string;

    constructor(host: string, port: number, hostname: string, appName: string) {
        this.host = host;
        this.port = port;
        this.hostname = hostname;
        this.appName = appName;
        this.socket = createSocket('udp4');
    }

    send(level: AppLogLevel, message: string, context?: string, trace?: string): void {
        const now = new Date().toISOString();
        const severity = this.mapSeverity(level);
        const priority = 16 * 8 + severity;
        const content = `${context ? `[${context}] ` : ''}${message}${trace ? ` | trace: ${trace}` : ''}`;
        const syslog = `<${priority}>${now} ${this.hostname} ${this.appName}: ${content}`;
        this.socket.send(Buffer.from(syslog), this.port, this.host);
    }

    private mapSeverity(level: AppLogLevel): number {
        switch (level) {
            case 'error':
                return 3;
            case 'warn':
                return 4;
            case 'debug':
            case 'verbose':
                return 7;
            case 'log':
            default:
                return 6;
        }
    }
}

function createPapertrailClient(): PapertrailClient | null {
    const host = envConfig.PAPERTRAIL_HOST?.split('\r')[0];
    const port = Number(envConfig.PAPERTRAIL_PORT);

    if (!host || Number.isNaN(port)) {
        return null;
    }

    return new PapertrailClient(
        host,
        port,
        `${envConfig.COUNTRY ?? 'app'}-nest-boiler`,
        'nest-boiler',
    );
}

export function getGlobalLogger(): LoggerService {
    if (!globalLoggerInstance) {
        globalLoggerInstance = new AppLoggerService();
    }

    return globalLoggerInstance;
}

@Injectable()
export class AppLoggerService implements LoggerService {
    private readonly logger = new ConsoleLogger('Nest-Boiler', { timestamp: true });

    private readonly papertrailClient = createPapertrailClient();

    private sendToPapertrail(level: AppLogLevel, message: unknown, context?: string, trace?: string): void {
        if (!this.papertrailClient) {
            return;
        }

        this.papertrailClient.send(level, String(message), context, trace);
    }

    log(message: unknown, context?: string): void {
        this.logger.log(String(message), context);
        this.sendToPapertrail('log', message, context);
    }

    error(message: unknown, trace?: string, context?: string): void {
        this.logger.error(String(message), trace, context);
        this.sendToPapertrail('error', message, context, trace);
    }

    warn(message: unknown, context?: string): void {
        this.logger.warn(String(message), context);
        this.sendToPapertrail('warn', message, context);
    }

    debug(message: unknown, context?: string): void {
        this.logger.debug(String(message), context);
        this.sendToPapertrail('debug', message, context);
    }

    verbose(message: unknown, context?: string): void {
        this.logger.verbose(String(message), context);
        this.sendToPapertrail('verbose', message, context);
    }

    fatal?(message: unknown, trace?: string, context?: string): void {
        this.error(message, trace, context);
    }
}

export const appLoggerProvider = {
    provide: APP_LOGGER,
    useFactory: () => getGlobalLogger(),
};
