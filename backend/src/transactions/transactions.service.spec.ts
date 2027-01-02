import { NotFoundException } from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';
import { Test } from '@nestjs/testing';
import { Transaction } from './schemas/transaction.schema';
import { TransactionsService } from './transactions.service';

const ID = '64b7f0c2a1b2c3d4e5f60718';

describe('TransactionsService', () => {
  const model = {
    findById: jest.fn(),
    findByIdAndUpdate: jest.fn(),
    findByIdAndDelete: jest.fn(),
  };
  const query = (result: unknown) => ({
    exec: jest.fn().mockResolvedValue(result),
  });
  let service: TransactionsService;

  beforeEach(async () => {
    jest.resetAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        TransactionsService,
        { provide: getModelToken(Transaction.name), useValue: model },
      ],
    }).compile();

    service = module.get(TransactionsService);
  });

  it('returns the transaction with the given id', async () => {
    const transaction = { description: 'Rent', amount: 500 };
    model.findById.mockReturnValue(query(transaction));

    await expect(service.findOne(ID)).resolves.toBe(transaction);
  });

  it('rejects a malformed id without querying the database', async () => {
    await expect(service.findOne('not-an-id')).rejects.toThrow(
      NotFoundException,
    );
    expect(model.findById).not.toHaveBeenCalled();
  });

  it('converts the date string when updating', async () => {
    model.findByIdAndUpdate.mockReturnValue(query({}));

    await service.update(ID, { date: '2026-01-15T00:00:00.000Z' });

    expect(model.findByIdAndUpdate).toHaveBeenCalledWith(
      ID,
      { date: new Date('2026-01-15T00:00:00.000Z') },
      { new: true },
    );
  });

  it('throws when deleting a transaction that does not exist', async () => {
    model.findByIdAndDelete.mockReturnValue(query(null));

    await expect(service.remove(ID)).rejects.toThrow(NotFoundException);
  });
});
