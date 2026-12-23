import Link from "next/link";
import { Reveal } from "@/src/components/Reveal";
import { siteAssetPath } from "@/src/lib/site";
import { WORDLY_PRODUCT as product } from "@/src/products/catalog";
import { WordlyArt } from "@/src/products/wordly/WordlyArt";
import styles from "@/src/products/wordly/wordly.module.css";

export const metadata = {
  title: "Wordly — Vocabulário na tela bloqueada | Fuji Sys",
  description: "Aprenda palavras em português e termos de tecnologia com widgets, histórias e desafios diários no iPhone.",
};

const features = [
  ["widgets", "Descubra", "Escolha um widget de português ou de tecnologia. Ajuste quantas palavras quer ver por dia.", "Ajustes dos widgets de português e tecnologia"],
  ["jornada", "Pratique", "O que você diria a um cliente exigente? Complete diálogos e escreva respostas nas histórias da sua Jornada.", "Níveis de vocabulário na Jornada"],
  ["favoritas", "Guarde", "Crie listas para o trabalho, os estudos e as leituras. Volte a elas quando quiser treinar.", "Palavras salvas nas listas Pessoal e Trabalho"],
];

export default function Page() {
  return <div className={styles.product}>
    <section className={styles.hero}>
      <Reveal>
        <p className="eyebrow">Um produto Fuji Sys</p>
        <h1><img className="wordly-icon" src={siteAssetPath("/wordly/app-icon.png")} alt="" />Wordly</h1>
        <p className={styles.tagline}>{product.eyebrow}</p>
        <p className="lede">Basta olhar a tela bloqueada do iPhone para descobrir uma palavra e seu significado. Abra o Wordly para ver como usá-la em uma conversa.</p>
        <div className="actions">
          <a className="button" href="#recursos">Conhecer o app ↓</a>
          <Link className="text-link" href={product.linkRoutes.support()}>Preciso de ajuda ↗</Link>
        </div>
      </Reveal>
      <WordlyArt hero />
    </section>
    <section className="section" id="recursos" aria-labelledby="recursos-titulo">
      <p className="section-index">Por dentro do Wordly</p>
      <h2 id="recursos-titulo">5.000 palavras para explorar no seu ritmo.</h2>
      <div className={styles.showcase}>
        {features.map(([image, title, description, alt]) =>
          <article key={image}>
            <div><img alt={alt} src={siteAssetPath(`/wordly/${image}.webp`)} width="640" height="1391" loading="lazy" /></div>
            <h3>{title}</h3><p>{description}</p>
          </article>
        )}
      </div>
    </section>
    <section className={styles.plans} aria-labelledby="premium">
      <div><p className="section-index">Wordly Premium</p><h2 id="premium">Uma assinatura, dois ritmos.</h2></div>
      <div>
        <p>Descubra palavras e crie listas de favoritas gratuitamente. O Premium libera a Jornada e os widgets da Tela Bloqueada e da Tela de Início.</p>
        <p><strong>R$ 9,90 por mês</strong> ou <strong>R$ 79,90 por ano</strong>, com cobrança anual em parcela única. Os dois planos dão acesso aos mesmos recursos.</p>
        <p>Quem tem direito à oferta pode experimentar por 7 dias grátis. A assinatura se renova automaticamente. Para evitar a cobrança, cancele pelo menos 24 horas antes do fim do período.</p>
        <Link href={product.linkRoutes.terms()}>Ver condições da assinatura ↗</Link>
      </div>
    </section>
    <section className="official-links">
      <div><p className="eyebrow">Wordly</p><h2>Informações oficiais</h2></div>
      <div className="link-list">
        <Link href={product.linkRoutes.terms()}>Termos de uso · HTML e PDF ↗</Link>
        <Link href={product.linkRoutes.privacy()}>Política de privacidade · HTML e PDF ↗</Link>
        <Link href={product.linkRoutes.support()}>Suporte do Wordly ↗</Link>
      </div>
    </section>
  </div>;
}
