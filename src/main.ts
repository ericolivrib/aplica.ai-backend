import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from 'nestjs-pino';
import { ConfigService } from '@nestjs/config';
import { IServerConfig } from './config/server.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const server = configService.getOrThrow<IServerConfig>('server');

  app.useLogger(app.get(Logger));

  await app.listen(server.port);
}
void bootstrap();
