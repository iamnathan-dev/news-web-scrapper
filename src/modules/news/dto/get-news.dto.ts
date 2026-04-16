import { IsOptional, IsNumberString, IsString } from 'class-validator';

export class GetNewsDto {
  @IsOptional()
  @IsNumberString()
  page = '1';

  @IsOptional()
  @IsNumberString()
  limit = '10';

  @IsOptional()
  @IsString()
  source?: string;
}
