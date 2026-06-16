import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreateWalletDto {
  @ApiProperty({
    example: 'BCA',
  })
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 1000000,
  })
  @IsNumber()
  @Min(0)
  initialBalance!: number;
}
