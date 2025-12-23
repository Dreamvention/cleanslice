import { registerPages, getPages } from './pageRegistry';

// Common/navigation pages (slice pages are auto-imported via plugin)
const commonPages = {
  goToAfterLogin: 'teams',
  goToAfterRegister: 'confirm',
  goToNotAuthanticated: 'login',
  home: 'index',
  notFound: 'not-found',
  privacyPolicy: 'privacy-policy',
  termsOfUse: 'terms-of-use',
};

registerPages(commonPages);

// Export aggregated pages
export const pages = getPages();
