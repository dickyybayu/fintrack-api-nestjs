import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({
    example: 'Dicky Bayu',
  })
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 'dicky@gmail.com',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: '123456',
    minLength: 6,
  })
  @MinLength(6)
  password!: string;
}
