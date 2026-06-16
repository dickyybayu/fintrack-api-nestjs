import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TransactionType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { WalletsService } from '../wallets/wallets.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';

@Injectable()
export class TransactionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly walletsService: WalletsService,
  ) {}

  async create(walletId: string, userId: string, dto: CreateTransactionDto) {
    const wallet = await this.walletsService.findOne(walletId, userId);

    if (
      dto.type === TransactionType.EXPENSE &&
      Number(wallet.balance) < dto.amount
    ) {
      throw new BadRequestException('Insufficient wallet balance');
    }

    return this.prisma.$transaction(async (tx) => {
      const transaction = await tx.transaction.create({
        data: {
          type: dto.type,
          amount: dto.amount,
          description: dto.description,
          walletId,
        },
      });

      const newBalance =
        dto.type === TransactionType.INCOME
          ? Number(wallet.balance) + dto.amount
          : Number(wallet.balance) - dto.amount;

      await tx.wallet.update({
        where: {
          id: walletId,
        },
        data: {
          balance: newBalance,
        },
      });

      return transaction;
    });
  }

  async findAll(walletId: string, userId: string) {
    await this.walletsService.findOne(walletId, userId);

    return this.prisma.transaction.findMany({
      where: {
        walletId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string, userId: string) {
    const transaction = await this.prisma.transaction.findFirst({
      where: {
        id,
        wallet: {
          userId,
        },
      },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }

  async update(id: string, userId: string, dto: UpdateTransactionDto) {
    const transaction = await this.findOne(id, userId);

    const wallet = await this.walletsService.findOne(
      transaction.walletId,
      userId,
    );

    let restoredBalance = Number(wallet.balance);

    if (transaction.type === TransactionType.INCOME) {
      restoredBalance -= Number(transaction.amount);
    } else {
      restoredBalance += Number(transaction.amount);
    }

    let newBalance: number;

    if (dto.type === TransactionType.INCOME) {
      newBalance = restoredBalance + dto.amount;
    } else {
      newBalance = restoredBalance - dto.amount;
    }

    if (newBalance < 0) {
      throw new BadRequestException('Insufficient wallet balance');
    }

    return this.prisma.$transaction(async (tx) => {
      const updatedTransaction = await tx.transaction.update({
        where: {
          id,
        },
        data: {
          type: dto.type,
          amount: dto.amount,
          description: dto.description,
        },
      });

      await tx.wallet.update({
        where: {
          id: wallet.id,
        },
        data: {
          balance: newBalance,
        },
      });

      return updatedTransaction;
    });
  }

  async remove(id: string, userId: string) {
    const transaction = await this.findOne(id, userId);

    const wallet = await this.walletsService.findOne(
      transaction.walletId,
      userId,
    );
    let newBalance = Number(wallet.balance);

    if (transaction.type === TransactionType.INCOME) {
      newBalance -= Number(transaction.amount);
    } else {
      newBalance += Number(transaction.amount);
    }

    return this.prisma.$transaction(async (tx) => {
      await tx.wallet.update({
        where: {
          id: wallet.id,
        },
        data: {
          balance: newBalance,
        },
      });

      await tx.transaction.delete({
        where: {
          id,
        },
      });

      return {
        message: 'Transaction deleted successfully',
      };
    });
  }
}
