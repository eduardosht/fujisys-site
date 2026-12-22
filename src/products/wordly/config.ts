import { WORDLY_LINK_ROUTES, WORDLY_ROUTES } from "./routes.ts";
import { SUPPORT_EMAIL } from "../../site/contact.ts";

export const WORDLY_PRODUCT_CONFIG = {
  id: "wordly",
  slug: "wordly",
  name: "Wordly",
  eyebrow: "Uma palavra nova a cada olhar.",
  description: "Descubra palavras em português e termos de tecnologia na tela bloqueada. Pratique com histórias e guarde suas favoritas.",
  href: WORDLY_LINK_ROUTES.home(),
  routes: WORDLY_ROUTES,
  linkRoutes: WORDLY_LINK_ROUTES,
  support: { email: SUPPORT_EMAIL },
} as const;
