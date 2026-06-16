import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { AuthenticatedRequest } from '../auth/types/authenticated-request';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { TransactionsService } from './transactions.service';

@ApiTags('Transactions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller()
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Post('wallets/:walletId/transactions')
  create(
    @Param('walletId') walletId: string,
    @Req() req: AuthenticatedRequest,
    @Body() dto: CreateTransactionDto,
  ) {
    return this.transactionsService.create(walletId, req.user.id, dto);
  }

  @Get('wallets/:walletId/transactions')
  findAll(
    @Param('walletId') walletId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.transactionsService.findAll(walletId, req.user.id);
  }

  @Get('transactions/:id')
  findOne(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
    return this.transactionsService.findOne(id, req.user.id);
  }

  @Patch('transactions/:id')
  update(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
    @Body() dto: UpdateTransactionDto,
  ) {
    return this.transactionsService.update(id, req.user.id, dto);
  }

  @Delete('transactions/:id')
  remove(@Param('id') id: string, @Req() req: AuthenticatedRequest) {
    return this.transactionsService.remove(id, req.user.id);
  }
}
