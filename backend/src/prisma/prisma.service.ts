import 'dotenv/config';
import {
  Injectable,
  OnModuleDestroy,
  Logger,
} from '@nestjs/common';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from 'src/generated/prisma/client.js';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor() {
    const adapter = new PrismaMariaDb({
      host: process.env.DATABASE_HOST,
      port: Number(process.env.DATABASE_PORT),
      user: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
      connectionLimit: 5,
      connectTimeout: 10_000,
      acquireTimeout: 10_000,
      idleTimeout: 60,
      allowPublicKeyRetrieval: true, // Often needed for MySQL 8+
    });
    super({ adapter });
  }

  // Connections are acquired lazily; a temporary remote database outage must not prevent Nest from starting.

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.log('🛑 Disconnected from Database');
  }
}
