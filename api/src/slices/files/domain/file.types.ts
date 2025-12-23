export interface IUploadFileData {
  teamId?: string;
  userId?: string;
  dataBuffer: Buffer;
  contentType: string;
  name: string;
  path?: string;
}

export interface IFileData {
  id: string;
  teamId?: string;
  userId?: string;
  name: string;
  contentType: string;
  path: string;
  url: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ICreateFileData {
  teamId?: string;
  userId?: string;
  contentType: string;
  name: string;
  path: string;
}

export interface IUpdateFileData {
  name: string;
}
