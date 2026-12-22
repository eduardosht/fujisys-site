import { Contact, Document } from "@/src/products/wordguide/Document";

export const metadata = {
  title: "Suporte do WordGuide | Fuji Sys",
  description: "Fale com a Fuji Sys e tire dúvidas sobre widgets, palavras, assinatura e restauração do WordGuide.",
};

export default function Page() {
  return <Document title="Suporte do WordGuide" intro="Precisa de ajuda com o aplicativo? Escreva para a equipe da Fuji Sys ou consulte as orientações abaixo.">
    <section>
      <h2>Fale com a equipe</h2>
      <p>Envie sua dúvida para <Contact />. Informe o modelo do aparelho, a versão do iOS e em qual etapa você teve dificuldade. Para sugerir uma correção, inclua a palavra e o exemplo em que ela aparece.</p>
      <p>Por segurança, omita senhas, códigos de verificação e dados de pagamento. Se enviar uma captura de tela, esconda informações pessoais.</p>
    </section>
    <section>
      <h2>Como coloco uma palavra na tela bloqueada?</h2>
      <p>Abra o WordGuide e conclua a configuração inicial. Na tela bloqueada do iPhone, toque e segure o fundo, escolha Personalizar e selecione a tela bloqueada. Toque na área abaixo do relógio, procure WordGuide e escolha Português ou Tecnologia. Conclua a personalização.</p>
      <p>Na tela de início, toque e segure uma área vazia, escolha Editar e depois Adicionar Widget. Procure WordGuide, escolha o formato e confirme.</p>
    </section>
    <section>
      <h2>Por que a palavra ainda não mudou?</h2>
      <p>Em Ajustes no WordGuide, confira a quantidade de palavras por dia e os horários. Abra o aplicativo com a internet ativa para atualizar o acesso à assinatura. O iOS decide quando atualizar o widget, então a troca pode ocorrer depois do horário previsto.</p>
    </section>
    <section>
      <h2>Como ajusto as palavras e os lembretes?</h2>
      <p>Em Descobrir, toque em Refazer objetivo para mudar interesses e nível. Em Ajustes, procure Palavra do dia para configurar o lembrete. Você também pode desativar os avisos nos ajustes de notificações do iOS.</p>
    </section>
    <section>
      <h2>Como recupero o Premium?</h2>
      <p>Use a mesma Conta Apple da compra. No WordGuide, entre em Ajustes, abra Assinatura e restauração e toque em Restaurar compra. Se a tela de assinatura já estiver aberta, use a mesma opção nela. A restauração recupera o acesso à assinatura. O progresso e as listas ficam no aparelho.</p>
    </section>
    <section>
      <h2>Como cancelo o plano?</h2>
      <p>Abra <a href="https://apps.apple.com/account/subscriptions">Assinaturas da Apple</a>, escolha WordGuide e toque em Cancelar assinatura. Você também pode seguir as <a href="https://support.apple.com/pt-br/118428">instruções da Apple</a>. Apagar o app não interrompe a renovação.</p>
    </section>
  </Document>;
}
