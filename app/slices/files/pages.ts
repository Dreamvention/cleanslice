import { registerPages } from '#common/utils/pageRegistry';

export const filePages = {
  files: 'teams-teamId-files',
  filesItem: 'teams-teamId-files-id',
  userFiles: 'user-files',
};

registerPages(filePages);
