import { IFileData, ICreateFileData, IUpdateFileData, IUploadFileData } from '../domain';
import DB, { Prisma } from '@prisma/client';
import { Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { ulid } from 'ulid';

export type IFileResponse = DB.File;

export type IFileCreateRequest = Prisma.XOR<Prisma.FileCreateInput, Prisma.FileUncheckedCreateInput>;
export type IFileUpdateRequest = Prisma.XOR<Prisma.FileUpdateInput, Prisma.FileUncheckedUpdateInput>;

@Injectable()
export class FileMapper {
  toData(data: IFileResponse): IFileData {
    return {
      id: data.id,
      teamId: data.teamId ?? undefined,
      userId: data.userId ?? undefined,
      name: data.name,
      contentType: data.contentType,
      path: data.path,
      url: `${process.env.S3_STATIC_URL ?? `${process.env.S3_ENDPOINT}/${process.env.S3_BUCKET_NAME}`}/${data.path}`,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    };
  }

  toPath(ownerId: string, ownerType: 'team' | 'user', name: string) {
    const prefix = ownerType === 'team' ? 'teams' : 'users';
    const path = `${prefix}/${ownerId}/${ulid()}-${name.replace(/\s/g, '_')}`;
    console.log(path);
    return path;
  }

  toCreate(data: ICreateFileData | IUploadFileData): IFileCreateRequest {
    const id = `file-${uuid()}`;
    if (!data.path) {
      if (data.teamId) {
        data.path = this.toPath(data.teamId, 'team', data.name);
      } else if (data.userId) {
        data.path = this.toPath(data.userId, 'user', data.name);
      }
    }

    const createData: IFileCreateRequest = {
      id,
      contentType: data.contentType,
      name: data.name,
      path: data.path!,
    };

    if (data.teamId) {
      createData.team = { connect: { id: data.teamId } };
    }
    if (data.userId) {
      createData.user = { connect: { id: data.userId } };
    }

    return createData;
  }

  toUpdate(data: IUpdateFileData): IFileUpdateRequest {
    return {
      name: data.name,
    };
  }
}
