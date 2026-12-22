import { WORDGUIDE_LINK_ROUTES, WORDGUIDE_ROUTES } from "./routes.ts";
import { SUPPORT_EMAIL } from "../../site/contact.ts";

export const WORDGUIDE_PRODUCT_CONFIG = {
  id: "wordguide",
  slug: "wordguide",
  name: "WordGuide",
  eyebrow: "Uma palavra nova a cada olhar.",
  description: "Descubra palavras em português e termos de tecnologia na tela bloqueada. Pratique com histórias e guarde suas favoritas.",
  href: WORDGUIDE_LINK_ROUTES.home(),
  routes: WORDGUIDE_ROUTES,
  linkRoutes: WORDGUIDE_LINK_ROUTES,
  support: { email: SUPPORT_EMAIL },
} as const;
