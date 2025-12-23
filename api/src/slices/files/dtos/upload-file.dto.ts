import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';
export class UploadFileDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  teamId?: string;
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  userId?: string;
  @ApiProperty({ type: 'string', format: 'binary' })
  @IsString()
  file: any;
}
