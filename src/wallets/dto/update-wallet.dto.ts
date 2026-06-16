import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class UpdateWalletDto {
  @ApiProperty({
    example: 'BCA Personal',
  })
  @IsNotEmpty()
  name!: string;
}
