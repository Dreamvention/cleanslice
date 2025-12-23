import { Get, Post, Delete, Body, Param, UseInterceptors, UploadedFile, Query, Controller } from '@nestjs/common';
import { ApiConsumes, ApiBody, ApiOperation, ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { FilesService } from './domain';
import { UploadFileDto, FilterFileDto, FileDto, CreateFileDto, SignedUrlDto } from './dtos';
import { ApiListResponse, ApiSingleResponse, ApiSuccessResponse } from '#core';
import { Team } from '../user/team/team.decorator';
import { User } from '../user/auth/user.decorator';
import { IUserData } from '../user/user/domain';

@Controller('files')
@ApiTags('files')
@ApiBearerAuth()
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  // ===== TEAM FILES =====

  @ApiOperation({ description: 'Upload a team file', operationId: 'uploadTeamFile' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiSuccessResponse()
  @Post('team/upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadTeamFile(@UploadedFile() file: Express.Multer.File, @Team() team: any) {
    return await this.filesService.uploadFile({
      teamId: team.id,
      dataBuffer: file.buffer,
      contentType: file.mimetype,
      name: file.originalname,
    });
  }

  @ApiOperation({ description: 'Get Signed Url for team file', operationId: 'getTeamSignedUrl' })
  @ApiSingleResponse(SignedUrlDto)
  @Get('team/signedUrl')
  async teamSignedUrl(@Team() team: any, @Query('path') path: string, @Query('contentType') contentType: string) {
    return await this.filesService.getSignedUrl(team.id, 'team', path, contentType);
  }

  @ApiOperation({ description: 'Create team file', operationId: 'createTeamFile' })
  @ApiSingleResponse(FileDto)
  @Post('team')
  async createTeamFile(@Team() team: any, @Body() query: CreateFileDto) {
    query.teamId = team.id;
    return await this.filesService.createFile(query);
  }

  @ApiOperation({ description: 'Get all team files', operationId: 'getTeamFiles' })
  @ApiListResponse(FileDto)
  @Get('team')
  async getTeamFiles(@Team() team: any, @Query() query?: FilterFileDto) {
    if (!query) query = {};
    query.teamId = team.id;
    return await this.filesService.getFiles(query);
  }

  // ===== USER FILES =====

  @ApiOperation({ description: 'Upload a user file', operationId: 'uploadUserFile' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiSuccessResponse()
  @Post('user/upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadUserFile(@UploadedFile() file: Express.Multer.File, @User() user: IUserData) {
    return await this.filesService.uploadFile({
      userId: user.id,
      dataBuffer: file.buffer,
      contentType: file.mimetype,
      name: file.originalname,
    });
  }

  @ApiOperation({ description: 'Get Signed Url for user file', operationId: 'getUserSignedUrl' })
  @ApiSingleResponse(SignedUrlDto)
  @Get('user/signedUrl')
  async userSignedUrl(@User() user: IUserData, @Query('path') path: string, @Query('contentType') contentType: string) {
    return await this.filesService.getSignedUrl(user.id, 'user', path, contentType);
  }

  @ApiOperation({ description: 'Create user file', operationId: 'createUserFile' })
  @ApiSingleResponse(FileDto)
  @Post('user')
  async createUserFile(@User() user: IUserData, @Body() query: CreateFileDto) {
    query.userId = user.id;
    return await this.filesService.createFile(query);
  }

  @ApiOperation({ description: 'Get all user files', operationId: 'getUserFiles' })
  @ApiListResponse(FileDto)
  @Get('user')
  async getUserFiles(@User() user: IUserData, @Query() query?: FilterFileDto) {
    if (!query) query = {};
    query.userId = user.id;
    return await this.filesService.getFiles(query);
  }

  // ===== COMMON (backwards compatible) =====

  @ApiOperation({ description: 'Upload a file (team)', operationId: 'uploadFile' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiSuccessResponse()
  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(@UploadedFile() file: Express.Multer.File, @Team() team: any) {
    return await this.filesService.uploadFile({
      teamId: team.id,
      dataBuffer: file.buffer,
      contentType: file.mimetype,
      name: file.originalname,
    });
  }

  @ApiOperation({ description: 'Get Signed Url', operationId: 'getSignedUrl' })
  @ApiSingleResponse(SignedUrlDto)
  @Get('signedUrl')
  async signedUrl(@Team() team: any, @Query('path') path: string, @Query('contentType') contentType: string) {
    return await this.filesService.getSignedUrl(team.id, 'team', path, contentType);
  }

  @ApiOperation({ description: 'Create Files', operationId: 'createFile' })
  @ApiSingleResponse(FileDto)
  @Post()
  async create(@Team() team: any, @Body() query: CreateFileDto) {
    query.teamId = team.id;
    return await this.filesService.createFile(query);
  }

  @ApiOperation({ description: 'Get all Files', operationId: 'getFiles' })
  @ApiListResponse(FileDto)
  @Get()
  async getFiles(@Team() team: any, @Query() query?: FilterFileDto) {
    if (!query) query = {};
    query.teamId = team.id;
    return await this.filesService.getFiles(query);
  }

  @ApiOperation({ description: 'Get a File', operationId: 'getFile' })
  @ApiSingleResponse(FileDto)
  @Get(':id')
  async getFile(@Param('id') id: string) {
    return await this.filesService.getFile(id);
  }

  @ApiOperation({ description: 'Delete File', operationId: 'deleteFile' })
  @ApiSuccessResponse()
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.filesService.deleteFile(id);
  }
}
