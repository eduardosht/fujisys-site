import { Contact, Document } from "@/src/products/wordguide/Document";

export const metadata = {
  title: "Política de privacidade do WordGuide | Fuji Sys",
  description: "Entenda o perfil local do WordGuide, os dados da assinatura, as notificações e como falar com a Fuji Sys.",
};

export default function Page() {
  return <Document title="Política de privacidade" intro="Esta política descreve como a Fuji Sys trata as informações de quem usa o WordGuide para iOS com perfil local ou entra em contato com o suporte.">
    <section>
      <h2>O que fica no aparelho</h2>
      <p>O WordGuide usa suas escolhas iniciais, interesses, palavras conhecidas e ajustes de dificuldade para selecionar o vocabulário. O perfil, as listas de favoritas, as palavras ocultadas, os horários e o progresso da Jornada ficam armazenados no dispositivo.</p>
      <p>O aplicativo não envia as respostas da Jornada ou as listas de favoritas ao serviço de assinaturas. Não usamos o tempo de leitura, os gestos na tela ou a abertura de uma palavra para criar um perfil de publicidade.</p>
    </section>
    <section>
      <h2>Assinaturas e histórico de compras</h2>
      <p>A Apple processa o pagamento. A Fuji Sys não recebe os dados do cartão. Para liberar o Premium, verificar renovações e restaurar compras, utilizamos o RevenueCat. O serviço processa um identificador aleatório da instalação, informações técnicas do aplicativo e do dispositivo e registros da App Store, como produto, transação, validade e situação da assinatura.</p>
      <p>O perfil local não é vinculado a um cadastro pessoal no RevenueCat. O histórico de compras é usado para o funcionamento do app. Não vendemos esses dados nem os usamos para rastrear sua atividade em aplicativos ou sites de outras empresas.</p>
      <p>Consulte a <a href="https://www.apple.com/br/legal/privacy/">política de privacidade da Apple</a> e a <a href="https://www.revenuecat.com/privacy/">política do RevenueCat</a> para mais informações sobre esses serviços.</p>
    </section>
    <section>
      <h2>Widgets, lembretes e compartilhamento</h2>
      <p>O WordGuide disponibiliza ao widget, no próprio dispositivo, as palavras programadas, as preferências de exibição e a validade do acesso. Os lembretes são agendados localmente com sua permissão. Quem vir a tela bloqueada poderá ler o conteúdo exibido. Para ocultá-lo, remova o widget ou ajuste as prévias de notificações no iOS.</p>
      <p>Se você decidir compartilhar uma palavra, o iOS encaminha o conteúdo ao aplicativo ou destinatário escolhido. O serviço escolhido trata os dados conforme a própria política.</p>
    </section>
    <section>
      <h2>Suporte e conservação</h2>
      <p>Quando você escreve para o suporte, recebemos seu e-mail, a mensagem e os anexos enviados. Usamos essas informações para atender à solicitação, corrigir problemas e acompanhar o atendimento. Mantemos os registros pelo tempo necessário a essas finalidades e ao cumprimento de obrigações aplicáveis.</p>
      <p>Você pode remover favoritas e apagar os dados locais do aplicativo excluindo-o do aparelho. A exclusão pode causar perda de progresso. Ela não cancela a assinatura nem apaga os registros de transações mantidos pela Apple ou pelo RevenueCat para verificação, restauração e cumprimento de obrigações.</p>
    </section>
    <section>
      <h2>Contato e solicitações de privacidade</h2>
      <p>Para tirar dúvidas ou pedir acesso, correção ou exclusão de informações sob responsabilidade da Fuji Sys, escreva para <Contact privacy />. Informe que usa o WordGuide e descreva o pedido. Podemos solicitar informações adicionais para localizar o registro e confirmar sua identidade.</p>
    </section>
  </Document>;
}
