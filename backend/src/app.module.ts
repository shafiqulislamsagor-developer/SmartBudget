import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import * as dotenv from 'dotenv';
import { TransactionsModule } from './transactions/transactions.module';
import { AuthModule } from './auth/auth.module';
dotenv.config();
@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI!),
    TransactionsModule,
    AuthModule,
  ],
})
export class AppModule {}
