import { buildSiteLink, buildSiteRoute } from "../../site/routes.ts";

const routes = (build: (path: string) => string) => ({
  home: () => build("/wordly/"),
  terms: () => build("/wordly/terms/"),
  privacy: () => build("/wordly/privacy/"),
  support: () => build("/wordly/support/"),
});

export const WORDLY_LINK_ROUTES = routes(buildSiteLink);
export const WORDLY_ROUTES = routes(buildSiteRoute);
