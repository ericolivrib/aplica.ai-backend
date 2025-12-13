import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { PrismaClient } from 'src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

@Module({
  providers: [PrismaService],
})
export class PrismaModule extends PrismaClient {
  constructor() {
    const adapter = new PrismaPg({ url: process.env.DATABASE_URL });
    super({ adapter });
  }
}
