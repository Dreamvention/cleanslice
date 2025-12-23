// Auto-import all slice pages.ts files to register them
const pageModules = import.meta.glob('../../**/pages.ts', { eager: true });

export default defineNuxtPlugin(() => {
  // All pages.ts files are imported eagerly above, triggering their registerPages() calls
  // This plugin ensures pages are registered before any component uses them
});
