import Link from "next/link";
import { Contact, Document } from "@/src/products/wordguide/Document";
import { WORDGUIDE_LINK_ROUTES as routes } from "@/src/products/wordguide/routes";

export const metadata = {
  title: "Termos de uso do WordGuide | Fuji Sys",
  description: "Consulte as condições do WordGuide Premium, do teste grátis e da renovação pela App Store.",
};

export default function Page() {
  return <Document title="Termos de uso" intro="O WordGuide é um aplicativo da Fuji Sys para aprender vocabulário em português brasileiro e termos de tecnologia.">
    <section>
      <h2>Uso do aplicativo</h2>
      <p>A licença para utilizar o WordGuide no iOS segue o <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">contrato de licença padrão da Apple</a>. Os exemplos e definições têm finalidade educacional. O perfil e o progresso são locais e podem se perder ao excluir o app ou trocar de aparelho.</p>
    </section>
    <section>
      <h2>WordGuide Premium</h2>
      <p>O acesso completo depende de uma assinatura ativa. Na App Store brasileira, os planos mensal de R$ 9,90 e anual de R$ 79,90 dão acesso aos mesmos recursos. O valor anual é cobrado de uma só vez. Confira o preço e o período na tela de confirmação da Apple antes de assinar.</p>
      <p>Quando a Apple confirmar a elegibilidade, você poderá experimentar o Premium por 7 dias grátis. Ao final do teste, a Apple cobrará o valor do plano selecionado, salvo cancelamento. Sem a oferta, a cobrança ocorre na confirmação da compra.</p>
    </section>
    <section>
      <h2>Renovação e cancelamento</h2>
      <p>A assinatura se renova automaticamente. Para evitar a próxima cobrança, cancele pelo menos 24 horas antes do fim do período atual ou do teste. Você pode <a href="https://apps.apple.com/account/subscriptions">gerenciar a assinatura na Apple</a>. Desinstalar o app não cancela o plano.</p>
      <p>Para recuperar uma assinatura ativa, use Restaurar compra com a Conta Apple usada na contratação. Para solicitar um reembolso, acesse <a href="https://reportaproblem.apple.com/">o serviço da Apple</a>.</p>
    </section>
    <section>
      <h2>Ajuda e privacidade</h2>
      <p>Veja a <Link href={routes.privacy()}>política de privacidade</Link> ou entre em contato pelo e-mail <Contact />.</p>
    </section>
  </Document>;
}
