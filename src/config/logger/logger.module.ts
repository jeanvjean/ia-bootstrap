import {
    Global,
    Module,
} from '@nestjs/common';
import {
    APP_LOGGER,
    AppLoggerService,
    appLoggerProvider,
} from './index';

@Global()
@Module({
    providers: [AppLoggerService, appLoggerProvider],
    exports: [AppLoggerService, APP_LOGGER],
})
export class LoggerModule { }
