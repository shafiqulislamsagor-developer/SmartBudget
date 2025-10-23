import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { Transaction, TransactionDocument } from './schemas/transaction.schema';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectModel(Transaction.name)
    private transactionModel: Model<TransactionDocument>,
  ) {}

  async create(dto: CreateTransactionDto): Promise<Transaction> {
    const doc = new this.transactionModel({
      ...dto,
      date: dto.date ? new Date(dto.date) : new Date(),
    });
    return doc.save();
  }

  async findAll(): Promise<Transaction[]> {
    return this.transactionModel.find().sort({ date: -1 }).exec();
  }

  async findOne(id: string): Promise<Transaction> {
    if (!Types.ObjectId.isValid(id)) throw new NotFoundException('Invalid id');
    const found = await this.transactionModel.findById(id).exec();
    if (!found) throw new NotFoundException('Transaction not found');
    return found;
  }

  async update(id: string, dto: UpdateTransactionDto): Promise<Transaction> {
    if (!Types.ObjectId.isValid(id)) throw new NotFoundException('Invalid id');
    const updated = await this.transactionModel
      .findByIdAndUpdate(
        id,
        {
          ...dto,
          ...(dto.date ? { date: new Date(dto.date) } : {}),
        },
        { new: true },
      )
      .exec();
    if (!updated) throw new NotFoundException('Transaction not found');
    return updated;
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    if (!Types.ObjectId.isValid(id)) throw new NotFoundException('Invalid id');
    const res = await this.transactionModel.findByIdAndDelete(id).exec();
    if (!res) throw new NotFoundException('Transaction not found');
    return { deleted: true };
  }
}
