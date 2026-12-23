import { siteAssetPath } from "../../lib/site";
import { Document } from "./Document";
import documents from "./legal-v1.json";

export function LegalDocument({ kind }: { kind: "terms" | "privacy" }) {
  const doc = documents[kind];
  return (
    <Document title={doc.title} intro={doc.intro}>
      <section>
        <p>{documents.edition}</p>
        <a className="button" href={siteAssetPath(`/wordly/legal/${doc.file}`)} download>
          Baixar PDF ↓
        </a>
      </section>
      {doc.pages.map((page) => (
        <section key={page.title}>
          <h2>{page.title}</h2>
          {page.sections.map(([title, ...paragraphs]) => (
            <div key={title}>
              <h3>{title}</h3>
              {paragraphs.map((text) => <p key={text}>{text}</p>)}
            </div>
          ))}
        </section>
      ))}
      <section>
        <h2>Links úteis</h2>
        {kind === "terms" ? (
          <p>
            <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Licença padrão da Apple</a>
            {" · "}<a href="https://apps.apple.com/account/subscriptions">Gerenciar assinatura</a>
            {" · "}<a href="https://reportaproblem.apple.com/">Solicitar reembolso</a>
          </p>
        ) : (
          <p>
            <a href="https://www.gov.br/anpd/pt-br">ANPD</a>
            {" · "}<a href="https://www.apple.com/br/legal/privacy/">Apple</a>
            {" · "}<a href="https://www.revenuecat.com/privacy/">RevenueCat</a>
            {" · "}<a href="https://supabase.com/privacy">Supabase</a>
            {" · "}<a href="https://resend.com/legal/privacy-policy">Resend</a>
          </p>
        )}
      </section>
    </Document>
  );
}
