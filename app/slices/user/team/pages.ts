import { registerPages } from '#common/utils/pageRegistry';

export const teamPages = {
  teams: 'teams',
  teamsItem: 'teams-teamId',
  teamsCreate: 'teams-create',
  teamsEdit: 'teams-teamId-edit',
};

registerPages(teamPages);
