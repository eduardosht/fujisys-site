"use client";

import { useEffect, useRef, useState } from "react";
import { assetPath } from "../lib/site";

const order = ["push", "widget", "card"] as const;
type Slide = typeof order[number];

const SLIDE_DURATION = 8000;
const PROGRESS_TICK = 50;

const slides = {
  push: {
    eyebrow: "Um lembrete na hora certa",
    title: "Um aviso no dia do aniversário.",
    description: "A notificação mostra quem faz aniversário hoje. Toque para abrir o Birthly e preparar sua mensagem.",
  },
  widget: {
    eyebrow: "Widget do Birthly",
    title: "Na sua tela inicial.",
    description: "Veja quem faz aniversário hoje e quantos dias faltam para a próxima comemoração. O widget acompanha o modo claro ou escuro do celular.",
  },
  card: {
    eyebrow: "Uma lembrança para compartilhar",
    title: "Cartões que guardam um momento.",
    description: "Escolha uma foto, escreva sua mensagem e assine do seu jeito para compartilhar algo feito por você.",
  },
} as const;

export function BirthlyFeatureShowcase() {
  const [slide, setSlide] = useState<Slide>("push");
  const [elapsed, setElapsed] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const current = slides[slide];
  const progress = Math.min((elapsed / SLIDE_DURATION) * 100, 100);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.25),
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (!visible || isPaused) player.pause();
    else if (!player.ended) void player.play().catch(() => {});
  }, [visible, isPaused, slide]);

  useEffect(() => {
    if (!visible || isPaused) return;

    const timer = window.setInterval(() => {
      setElapsed((value) => Math.min(value + PROGRESS_TICK, SLIDE_DURATION));
    }, PROGRESS_TICK);

    return () => window.clearInterval(timer);
  }, [isPaused, visible]);

  useEffect(() => {
    if (elapsed < SLIDE_DURATION) return;

    setElapsed(0);
    setSlide((value) => order[(order.indexOf(value) + 1) % order.length]);
  }, [elapsed]);

  const pausePresentation = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsPaused(true);
  };

  const resumePresentation = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsPaused(false);
  };

  return (
    <div className="birthday-feature-showcase-content" data-slide={slide} data-paused={isPaused}>
      <div className="birthday-card-copy birthday-feature-copy" aria-live="polite">
        <p className="section-index">{current.eyebrow}</p>
        <h2 id="birthday-card-title">{current.title}</h2>
        <p>{current.description}</p>
      </div>

      <div
        ref={stage}
        className={"birthday-card-stage" + (isPaused ? " is-paused" : "")}
        onPointerDown={pausePresentation}
        onPointerUp={resumePresentation}
        onPointerCancel={resumePresentation}
        aria-label="Área da apresentação. Pressione e segure para pausar."
      >
        {slide === "push" ? (
          <video
            key="push"
            ref={video}
            className="birthday-feature-media birthday-feature-video"
            src={assetPath("/birthday/examples/push-notification.mp4")}
            poster={assetPath("/birthday/examples/push-preview.webp")}
            autoPlay={visible && !isPaused}
            muted
            playsInline
            preload="auto"
            aria-label="Demonstração do widget e da notificação de aniversário do Birthly"
          />
        ) : slide === "widget" ? (
          <div className="birthday-widget-examples">
            <img src={assetPath("/birthday/examples/widget-medium.webp")} alt="Widget claro mostrando o aniversário de Leandro Paes hoje" />
            <img src={assetPath("/birthday/examples/widget-medium-dark.webp")} alt="Widget escuro mostrando o aniversário de Ana Lima em três dias" />
          </div>
        ) : (
          <img
            key="card"
            className="birthday-feature-media birthday-card-image"
            src={assetPath("/birthday/examples/leandro-birthday-card.jpeg")}
            alt="Exemplo de cartão de aniversário do Birthly"
          />
        )}
      </div>

      <div className="birthday-feature-controller">
        <div
          className="birthday-feature-progress"
          role="progressbar"
          aria-label={`Progresso • ${current.eyebrow}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <span className="birthday-feature-progress-fill" style={{ width: progress + "%" }} />
        </div>
      </div>
    </div>
  );
}
