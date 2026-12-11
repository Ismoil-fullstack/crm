import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module.js';
import { SeederModule } from './core/seed/seeder.module.js';
import { CentersModule } from './modules/centers/centers.module.js';
import { AuthModule } from './modules/auth/auth.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();


@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),
  PrismaModule,
  SeederModule,
  AuthModule,
  CentersModule],
})
export class AppModule {}