import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { PrismaClient } from 'src/generated/prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

@Module({
  providers: [PrismaService],
})
export class PrismaModule extends PrismaClient {
  constructor() {
    const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL });
    super({ adapter });
  }
}
