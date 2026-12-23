import { LegalDocument } from "@/src/products/wordly/LegalDocument";

export const metadata = {
  title: "Termos de uso do Wordly | Fuji Sys",
  description: "Consulte as condições do Wordly Premium, do teste grátis e da renovação pela App Store.",
};

export default function Page() {
  return <LegalDocument kind="terms" />;
}
