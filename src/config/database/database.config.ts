import { IConnectionParameters } from 'pg-promise/typescript/pg-subset';
import { AppConfig } from '../../common/interfaces/app-config.interface';

export const getDatabaseConfig = (config: AppConfig): IConnectionParameters => {
    const isProduction = config.NODE_ENV === 'production';

    return {
        host: config.DB_HOST,
        port: Number(config.DB_PORT) || 5432,
        user: config.DB_USER,
        password: config.DB_PASSWORD,
        database: config.DB_NAME,
        ssl: isProduction ? { rejectUnauthorized: false } : false,
    };
};
