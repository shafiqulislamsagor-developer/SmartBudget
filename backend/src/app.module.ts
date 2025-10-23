import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import * as dotenv from 'dotenv';
import { TransactionsModule } from './transactions/transactions.module';
dotenv.config();
@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI!),
    TransactionsModule,
  ],
})
export class AppModule {}
