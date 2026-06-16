import { ApiProperty } from '@nestjs/swagger';
import { TransactionType } from '@prisma/client';
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';

export class UpdateTransactionDto {
  @ApiProperty({
    enum: TransactionType,
  })
  @IsEnum(TransactionType)
  type!: TransactionType;

  @ApiProperty({
    example: 100000,
  })
  @IsNumber()
  @IsPositive()
  amount!: number;

  @ApiProperty({
    example: 'Dinner',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;
}
