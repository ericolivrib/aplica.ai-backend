import { registerAs } from '@nestjs/config';

export interface ILoggerConfig {
  level: string;
  pretty: boolean;
}

export default registerAs(
  'logger',
  (): ILoggerConfig => ({
    level: process.env.LOG_LEVEL ?? 'info',
    pretty: process.env.NODE_ENV === 'development',
  }),
);
