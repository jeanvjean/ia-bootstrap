export interface AppConfig {
    NODE_ENV: string | undefined;
    PORT: string | undefined;
    DB_HOST: string | undefined;
    DB_PORT: string | undefined;
    DB_USER: string | undefined;
    DB_PASSWORD: string | undefined;
    DB_NAME: string | undefined;
    JWT_SECRET: string | undefined;
    PAPERTRAIL_HOST?: string | undefined;
    PAPERTRAIL_PORT?: string | undefined;
    COUNTRY?: string | undefined;
}
