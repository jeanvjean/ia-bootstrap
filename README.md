## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Database Migrations

This project uses [db-migrate](https://db-migrate.readthedocs.io/) for database migrations.

### Configuration

Database configuration is located in `database.json`. Environment variables are used for database credentials:
- `DB_HOST` - Database host
- `DB_PORT` - Database port
- `DB_USER` - Database user
- `DB_PASSWORD` - Database password
- `DB_NAME` - Database name

### Migration Commands

```bash
# Create a new migration
$ npm run migration:create -- migration-name --sql-file

# Run all pending migrations
$ npm run migration:up

# Rollback the last migration
$ npm run migration:down

# Reset all migrations
$ npm run migration:reset
```

### Initial Setup

After setting up your database credentials in `.env`, run the initial migration:

```bash
$ npm run migration:up
```