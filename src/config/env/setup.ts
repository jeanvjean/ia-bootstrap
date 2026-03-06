import development from './development';
import staging from './staging';
import { AppConfig } from '../../common/interfaces/app-config.interface';

const envConfig: AppConfig = ({
    development,
    staging,
} as Record<string, AppConfig>)[process.env.NODE_ENV || 'development'];

export default envConfig;