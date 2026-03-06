import {
  Inject,
  Injectable,
} from '@nestjs/common';
import type { IDatabase } from 'pg-promise';
import { DATABASE_POOL } from '../config/database/database.module';
import { User } from './interfaces/user.interface';

@Injectable()
export class UsersService {
  constructor(
    @Inject(DATABASE_POOL)
    private readonly pool: IDatabase<Record<string, unknown>>,
  ) { }

  async fetch(): Promise<User[]> {
    try {
      const users = await this.pool.any<User>(
        'SELECT id, name, email, "createdAt", "updatedAt" FROM users',
      );
      return users;
    } catch (error: unknown) {
      throw new Error(error as string);
    }
  }
}
