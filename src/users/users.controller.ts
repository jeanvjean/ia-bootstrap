import {
  Controller,
  Get,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { AppLoggerService } from '../config/logger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly logger: AppLoggerService,
  ) { }

  @Get()
  @ApiOperation({ summary: 'Fetch all users' })
  fetch() {
    this.logger.log('Fetching users', UsersController.name);
    return this.usersService.fetch();
  }
}
