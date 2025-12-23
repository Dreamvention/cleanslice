import { registerPages } from '#common/utils/pageRegistry';

export const authPages = {
  login: 'login',
  register: 'register',
  logout: 'logout',
  confirm: 'confirm',
};

registerPages(authPages);
