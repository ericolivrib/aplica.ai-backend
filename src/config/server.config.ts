import { registerAs } from '@nestjs/config';

export interface IServerConfig {
  host: string;
  port: number;
}

export default registerAs(
  'server',
  (): IServerConfig => ({
    host: process.env.SERVER_HOST,
    port: process.env.SERVER_PORT,
  }),
);
