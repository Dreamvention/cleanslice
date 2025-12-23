import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';
export class CreateFileDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  teamId?: string;
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  userId?: string;
  @ApiProperty()
  @IsString()
  contentType: string;
  @ApiProperty()
  @IsString()
  name: string;
  @ApiProperty()
  @IsString()
  path: string;
}
