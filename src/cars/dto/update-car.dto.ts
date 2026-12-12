import { IsOptional, IsString, IsUUID, MinLength } from 'class-validator';

export class UpdateCarDto {
  @IsUUID()
  @IsString()
  @IsOptional()
  readonly id?: string;

  @IsString()
  @MinLength(1)
  @IsOptional()
  readonly brand?: string;

  @IsString()
  @MinLength(2)
  @IsOptional()
  readonly model?: string;
}
