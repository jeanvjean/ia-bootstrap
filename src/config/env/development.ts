import 'dotenv/config';

export default {
    NODE_ENV: process.env.NODE_ENV,
    PORT: process.env.PORT,
    DB_HOST: process.env.DB_HOST,
    DB_PORT: process.env.DB_PORT,
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_NAME: process.env.DB_NAME,
    JWT_SECRET: process.env.JWT_SECRET,
    PAPERTRAIL_HOST: process.env.PAPERTRAIL_HOST,
    PAPERTRAIL_PORT: process.env.PAPERTRAIL_PORT,
    COUNTRY: process.env.COUNTRY,
};
