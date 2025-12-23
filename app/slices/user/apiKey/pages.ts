import { registerPages } from '#common/utils/pageRegistry';

export const apiKeyPages = {
  apiKeys: 'teams-teamId-apiKeys',
  apiKeysItem: 'teams-teamId-apiKeys-id',
};

registerPages(apiKeyPages);
