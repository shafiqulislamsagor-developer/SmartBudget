import { Test } from '@nestjs/testing';
import { TransactionsController } from './transactions.controller';
import { TransactionsService } from './transactions.service';

describe('TransactionsController', () => {
  const transactionsService = { update: jest.fn() };
  let controller: TransactionsController;

  beforeEach(async () => {
    jest.resetAllMocks();
    const module = await Test.createTestingModule({
      controllers: [TransactionsController],
      providers: [
        { provide: TransactionsService, useValue: transactionsService },
      ],
    }).compile();

    controller = module.get(TransactionsController);
  });

  it('passes the id and changes to the service on update', async () => {
    transactionsService.update.mockResolvedValue({ amount: 75 });

    await expect(controller.update('abc', { amount: 75 })).resolves.toEqual({
      amount: 75,
    });
    expect(transactionsService.update).toHaveBeenCalledWith('abc', {
      amount: 75,
    });
  });
});
