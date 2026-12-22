import Link from "next/link";
import type { ReactNode } from "react";
import { LegalLayout } from "../../components/LegalLayout";
import { WORDLY_PRODUCT as product } from "../catalog";
import styles from "./wordly.module.css";

const { linkRoutes: routes, support: { email } } = product;

export function Contact({ privacy = false }: { privacy?: boolean }) {
  const subject = encodeURIComponent(`Wordly — ${privacy ? "Privacidade" : "Suporte"}`);
  return <a href={`mailto:${email}?subject=${subject}`}>{email}</a>;
}

export function Document({ title, intro, children }: {title: string; intro: string; children: ReactNode}) {
  return <div className={styles.document}>
    <LegalLayout eyebrow="Fuji Sys · Wordly" title={title} intro={intro}>
      <aside>Wordly para iOS<br /><Contact /></aside>
      {children}
    </LegalLayout>
    <nav aria-label="Informações do Wordly">
      <Link href={routes.home()}>← Wordly</Link>
      <Link href={routes.support()}>Suporte</Link>
      <Link href={routes.privacy()}>Privacidade</Link>
      <Link href={routes.terms()}>Termos de uso</Link>
    </nav>
  </div>;
}
