import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { UserService, IUserData } from './domain';
import { CreateUserDto, UpdateUserDto, UserDto, FilterUserDto } from './dtos';
import { ApiSingleResponse, ApiPaginatedResponse, IMetaResponse } from '#core';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiOperation({ description: 'List all users', operationId: 'getUsers' })
  @ApiPaginatedResponse(UserDto)
  @Get()
  async getUsers(@Query() query: FilterUserDto): Promise<{ data: IUserData[]; meta: IMetaResponse }> {
    return await this.userService.getUsers(query);
  }

  @ApiOperation({ description: 'Get a user', operationId: 'getUser' })
  @ApiSingleResponse(UserDto)
  @Get(':id')
  async getUser(@Param('id') id: string): Promise<IUserData> {
    return await this.userService.getUser(id);
  }

  @ApiOperation({ description: 'Create a new user', operationId: 'createUser' })
  @ApiBody({ type: CreateUserDto })
  @ApiSingleResponse(UserDto)
  @Post()
  async createUser(@Body() data: CreateUserDto): Promise<IUserData> {
    return await this.userService.createUser(data);
  }

  @ApiOperation({ description: 'Update a user', operationId: 'updateUser' })
  @ApiBody({ type: UpdateUserDto })
  @ApiSingleResponse(UserDto)
  @Put(':id')
  async updateUser(@Param('id') id: string, @Body() data: UpdateUserDto): Promise<IUserData> {
    return await this.userService.updateUser(id, data);
  }

  @ApiOperation({ description: 'Delete a user', operationId: 'deleteUser' })
  @Delete(':id')
  async deleteUser(@Param('id') id: string): Promise<boolean> {
    return await this.userService.deleteUser(id);
  }
}
