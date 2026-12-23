import { LegalDocument } from "@/src/products/wordly/LegalDocument";

export const metadata = {
  title: "Política de privacidade do Wordly | Fuji Sys",
  description: "Entenda a conta e o perfil do Wordly, os dados da assinatura, as notificações e como falar com a Fuji Sys.",
};

export default function Page() {
  return <LegalDocument kind="privacy" />;
}
