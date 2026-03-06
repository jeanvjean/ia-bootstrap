import {
    Global,
    Module,
} from '@nestjs/common';
import pgPromise from 'pg-promise';
import type { IDatabase } from 'pg-promise';
import envConfig from '../env/setup';
import { getDatabaseConfig } from './database.config';

export const DATABASE_POOL = 'DATABASE_POOL';

const pgp = pgPromise();

@Global()
@Module({
    providers: [
        {
            provide: DATABASE_POOL,
            useFactory: (): IDatabase<Record<string, unknown>> =>
                pgp(getDatabaseConfig(envConfig)),
        },
    ],
    exports: [DATABASE_POOL],
})
export class DatabaseModule { }
