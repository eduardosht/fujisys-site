import { buildSiteLink, buildSiteRoute } from "../../site/routes.ts";

const routes = (build: (path: string) => string) => ({
  home: () => build("/wordguide/"),
  terms: () => build("/wordguide/terms/"),
  privacy: () => build("/wordguide/privacy/"),
  support: () => build("/wordguide/support/"),
});

export const WORDGUIDE_LINK_ROUTES = routes(buildSiteLink);
export const WORDGUIDE_ROUTES = routes(buildSiteRoute);
