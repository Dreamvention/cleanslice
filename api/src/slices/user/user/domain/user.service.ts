import { Injectable } from '@nestjs/common';
import { IUserGateway, IUserFilter, IUserData, ICreateUserData, IUpdateUserData } from '../domain';
import { IMetaResponse } from '#core/domain';

const DEFAULT_PAGE = 1;
const DEFAULT_PER_PAGE = 20;

@Injectable()
export class UserService {
  constructor(private readonly userGateway: IUserGateway) {}

  async getUsers(filter?: IUserFilter): Promise<{ data: IUserData[]; meta: IMetaResponse }> {
    const { data, total } = await this.userGateway.getUsers(filter);

    const page = filter?.page ?? DEFAULT_PAGE;
    const perPage = filter?.perPage ?? DEFAULT_PER_PAGE;
    const lastPage = perPage > 0 ? Math.ceil(total / perPage) : 1;

    return {
      data,
      meta: {
        total,
        lastPage,
        currentPage: page,
        perPage,
      },
    };
  }

  async getUser(id: string): Promise<IUserData> {
    return await this.userGateway.getUser(id);
  }

  async getUserByEmail(email: string): Promise<IUserData | undefined> {
    const { data } = await this.userGateway.getUsers({ email });
    return data[0];
  }

  async createUser(data: ICreateUserData): Promise<IUserData> {
    return await this.userGateway.createUser(data);
  }

  async updateUser(id: string, data: IUpdateUserData): Promise<IUserData> {
    return await this.userGateway.updateUser(id, data);
  }

  async deleteUser(id: string): Promise<boolean> {
    return await this.userGateway.deleteUser(id);
  }
}
