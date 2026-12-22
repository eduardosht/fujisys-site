import Link from "next/link";
import type { ReactNode } from "react";
import { LegalLayout } from "../../components/LegalLayout";
import { WORDGUIDE_PRODUCT as product } from "../catalog";
import styles from "./wordguide.module.css";

const { linkRoutes: routes, support: { email } } = product;

export function Contact({ privacy = false }: { privacy?: boolean }) {
  const subject = encodeURIComponent(`WordGuide — ${privacy ? "Privacidade" : "Suporte"}`);
  return <a href={`mailto:${email}?subject=${subject}`}>{email}</a>;
}

export function Document({ title, intro, children }: {title: string; intro: string; children: ReactNode}) {
  return <div className={styles.document}>
    <LegalLayout eyebrow="Fuji Sys · WordGuide" title={title} intro={intro}>
      <aside>WordGuide para iOS<br /><Contact /></aside>
      {children}
    </LegalLayout>
    <nav aria-label="Informações do WordGuide">
      <Link href={routes.home()}>← WordGuide</Link>
      <Link href={routes.support()}>Suporte</Link>
      <Link href={routes.privacy()}>Privacidade</Link>
      <Link href={routes.terms()}>Termos de uso</Link>
    </nav>
  </div>;
}
