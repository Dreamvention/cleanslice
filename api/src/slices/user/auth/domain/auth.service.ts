import { Injectable } from '@nestjs/common';
import { IAuthGateway } from './auth.gateway';
import { IAuthData, ICreateAuthData } from './auth.types';
import { IUserData, ICreateUserData } from '#user/user';

@Injectable()
export class AuthService {
  constructor(private readonly authGateway: IAuthGateway) {}

  async login(email: string, password: string): Promise<IAuthData> {
    return await this.authGateway.login(email, password);
  }

  async register(data: ICreateAuthData & ICreateUserData): Promise<IUserData> {
    return await this.authGateway.register(data);
  }

  async refreshToken(refreshToken: string): Promise<IAuthData> {
    return await this.authGateway.refreshToken(refreshToken);
  }

  async confirm(token: string, email: string): Promise<void> {
    return await this.authGateway.confirm(token, email);
  }

  async resendConfirm(email: string): Promise<void> {
    return await this.authGateway.resendConfirm(email);
  }

  async createTokens(user: IUserData): Promise<IAuthData> {
    return await this.authGateway.createTokens(user);
  }

  async verifyToken(token: string): Promise<{ id: string; email: string }> {
    return await this.authGateway.verifyToken(token);
  }
}
