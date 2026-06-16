import { ApiProperty } from '@nestjs/swagger';
import { TransactionType } from '@prisma/client';
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateTransactionDto {
  @ApiProperty({
    enum: TransactionType,
  })
  @IsEnum(TransactionType)
  type!: TransactionType;

  @ApiProperty({
    example: 50000,
  })
  @IsNumber()
  @IsPositive()
  amount!: number;

  @ApiProperty({
    example: 'Lunch',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;
}
