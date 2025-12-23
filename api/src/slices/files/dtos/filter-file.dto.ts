import { IsString, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IFilterFile } from '../domain';

export class FilterFileDto implements IFilterFile {
  @ApiPropertyOptional({ type: String })
  @IsString()
  @IsOptional()
  teamId?: string;
  @ApiPropertyOptional({ type: String })
  @IsString()
  @IsOptional()
  userId?: string;
  @ApiPropertyOptional({ type: String })
  @IsString()
  @IsOptional()
  readonly type?: string;
  @ApiPropertyOptional({ type: String })
  @IsString()
  @IsOptional()
  readonly contentType?: string;
}
