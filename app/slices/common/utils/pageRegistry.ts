type PageDefinition = Record<string, string>;

const pageRegistry: PageDefinition = {};

export const registerPages = (pages: PageDefinition) => {
  Object.assign(pageRegistry, pages);
};

export const getPages = () => pageRegistry;

// Composable for safe navigation with 404 fallback
export const usePageNavigation = () => {
  const router = useRouter();

  const navigateToPage = (pageName: string, params?: Record<string, string>) => {
    const routeName = pageRegistry[pageName];
    if (!routeName) {
      console.warn(`Page "${pageName}" not found in registry`);
      return navigateTo({ name: 'not-found' });
    }
    return navigateTo({ name: routeName, params });
  };

  return { navigateToPage, pages: pageRegistry };
};
