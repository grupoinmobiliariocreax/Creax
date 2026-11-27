"use client";

import Image from "next/image";
import { useT } from "@/i18n/LanguageProvider";
import CountUp from "./CountUp";
import "./AboutContent.module.css";

const metrics = [
  { value: "+100", label: "Familias satisfechas", labelEn: "Satisfied families", icon: "people" },
  { value: "+5", label: "Edificios entregados", labelEn: "Buildings delivered", icon: "building" },
  { value: "+25", label: "Proyectos en desarrollo", labelEn: "Projects in development", icon: "projects" },
  { value: "+5", label: "Futuros lanzamientos", labelEn: "Upcoming launches", icon: "launches" },
] as const;

function MetricIcon({ type }: { type: (typeof metrics)[number]["icon"] }) {
  if (type === "people") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.7" />
        <path d="M3.5 19v-1.5a5.5 5.5 0 0 1 11 0V19h-11Z" stroke="currentColor" strokeWidth="1.7" />
        <path d="M16 5.5a3 3 0 0 1 0 5.8m2 2.2a4.5 4.5 0 0 1 2.5 4v1.5h-3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "building") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 20V5h9v15M14 9h5v11M8 8h3m-3 4h3m-3 4h3m6-4h1m-1 4h1M3 20h18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === "projects") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 20V7l8-4 8 4v13H4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M8 11h2m4 0h2m-8 4h2m4 0h2m-6 5v-3h4v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 20h16M6 17l5-5 3 2 5-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 7H19v3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MissionIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 21V4m1 1h12l-2.5 4L18 13H6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function VisionIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 19h16M6 16l4-5 3 2 5-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 6h3v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function AboutContent() {
  const t = useT();

  return (
    <main className="about-page" id="nosotros">
      {/* Portada: foto del equipo a todo el ancho, justo debajo de la barra de navegación */}
      <section className="about-cover" aria-labelledby="about-title">
        <h1 id="about-title" className="about-cover-title">
          {t(
            "Nosotros: tu futuro comienza con una buena decisión",
            "About us: your future begins with a good decision",
          )}
        </h1>
        <Image
          className="about-cover-image"
          src="/images/nosotros_oficial.png"
          alt={t(
            "Equipo de CREAX Grupo Inmobiliario celebrando: +5 años contigo",
            "CREAX Real Estate Group team celebrating: 5+ years with you",
          )}
          width={1385}
          height={782}
          sizes="100vw"
          priority
        />
      </section>

      <section className="about-trajectory" aria-labelledby="trajectory-title">
        <h2 id="trajectory-title">{t("Nuestra Trayectoria", "Our Track Record")}</h2>
        <div className="about-metrics">
          {metrics.map((metric) => (
            <div className="about-metric" key={metric.label}>
              <div className="about-metric-value">
                <strong>
                  <CountUp value={metric.value} />
                </strong>
                <MetricIcon type={metric.icon} />
              </div>
              <span>{t(metric.label, metric.labelEn)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="about-purpose" aria-label={t("Misión y visión de CREAX", "CREAX mission and vision")}>
        <article className="about-purpose-card">
          <div className="about-purpose-header">
            <div>
              <span className="about-purpose-eyebrow">{t("Propósito central", "Core purpose")}</span>
              <h2>{t("Misión", "Mission")}</h2>
            </div>
            <span className="about-purpose-icon">
              <MissionIcon />
            </span>
          </div>
          <p className="about-mission-statement">
            {t(
              "Generar valor, construir confianza y transformar vidas.",
              "To create value, build trust and transform lives.",
            )}
          </p>
          
        </article>

        <article className="about-purpose-card">
          <div className="about-purpose-header">
            <div>
              <h2>{t("Visión", "Vision")}</h2>
            </div>
            <span className="about-purpose-icon">
              <VisionIcon />
            </span>
          </div>
          <p className="about-vision-statement">
            {t(
              "Ser la empresa referente en el sector inmobiliario, transformando oportunidades en proyectos que construyan un mejor futuro.",
              "To be the leading company in the real estate sector, turning opportunities into projects that build a better future.",
            )}
          </p>
        </article>
      </section>
    </main>
  );
}
