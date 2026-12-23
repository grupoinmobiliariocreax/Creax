"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { companyValues, companyValuesEn, completedProjects, completedProjectsEn } from "@/data/services";
import { creaxWhatsAppLink } from "@/data/customerService";
import { useLocalized, useT } from "@/i18n/LanguageProvider";
import "./ServicesSection.module.css";

/** Ilustraciones de cada valor (en /public/images). Los valores sin imagen conservan su icono. */
const valueImages: Partial<Record<(typeof companyValues)[number]["icon"], string>> = {
  commitment: "/images/compromiso.png",
  innovation: "/images/innovacion01.png",
  ethics: "/images/etica.png",
  security: "/images/seguridad.png",
};

function ValueIcon({ type }: { type: (typeof companyValues)[number]["icon"] }) {
  if (type === "commitment") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8.5 12.5 11 15l5.5-6M12 3.5l2.4 1.3 2.7.3 1.3 2.4 2 1.9-.5 2.7.5 2.7-2 1.9-1.3 2.4-2.7.3L12 20.5l-2.4-1.3-2.7-.3-1.3-2.4-2-1.9.5-2.7-.5-2.7 2-1.9 1.3-2.4 2.7-.3L12 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === "innovation") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 18h6m-5 3h4m-2-18a6 6 0 0 0-3.6 10.8c.8.6 1.3 1.3 1.5 2.2h4.2c.2-.9.7-1.6 1.5-2.2A6 6 0 0 0 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 1v1m8 7h1M3 9H2m15.7-5.7.7-.7M5.6 3.3l-.7-.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "ethics") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m12 3 8 4v5c0 4.7-3.4 7.8-8 9-4.6-1.2-8-4.3-8-9V7l8-4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="m8.5 12 2.3 2.3 4.8-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s8-4 8-10V5l-8-3-8 3v6c0 6 8 10 8 10Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 12h6m-3-3v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ContactIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M16.5 9.6a6.5 6.5 0 0 1-9.6 5.7L3 16.5l1.2-3.7a6.5 6.5 0 1 1 12.3-3.2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M7.2 7.1c.2-.4.4-.4.7-.4h.3c.1 0 .3 0 .4.3l.6 1.4c.1.2 0 .3-.1.5l-.4.5c-.1.1-.2.2-.1.4.2.4.6.9 1.1 1.3.6.5 1 .7 1.4.8.2.1.3 0 .4-.1l.6-.7c.1-.2.3-.2.5-.1l1.3.6c.2.1.3.2.3.3 0 .2-.1.8-.5 1.1-.4.4-1 .6-1.6.5-.6-.1-1.4-.4-2.4-1.1-1.2-.8-2-2-2.3-2.7-.3-.7-.3-1.3-.2-1.7.1-.4.3-.7.4-.9Z" fill="currentColor" />
    </svg>
  );
}

export default function ServicesSection() {
  const projectsTrack = useRef<HTMLDivElement>(null);
  const t = useT();
  const values = useLocalized(companyValues, companyValuesEn);
  const projects = useLocalized(completedProjects, completedProjectsEn);

  function scrollProjects(direction: -1 | 1) {
    const track = projectsTrack.current;
    const card = track?.querySelector<HTMLElement>(".history-project-card");

    if (!track || !card) {
      return;
    }

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: "smooth",
    });
  }

  return (
    <section className="services-module" id="servicios" aria-label={t("Servicios CREAX", "CREAX services")}>
      <section className="values-section" aria-labelledby="values-title">
        <header className="values-heading">
          <span>{t("Pilares fundamentales", "Core pillars")}</span>
          <h2 id="values-title">{t("Nuestros Valores", "Our Values")}</h2>
          <p>
            {t(
              "Principios que guían cada plano, cada cimiento y cada vínculo que formamos con las familias peruanas.",
              "Principles that guide every plan, every foundation and every bond we build with Peruvian families.",
            )}
          </p>
        </header>

        <div className="values-grid">
          {values.map((value) => (
            <article className={`value-card value-card--${value.icon}`} key={value.icon}>
              {valueImages[value.icon] ? (
                <Image
                  className="value-image"
                  src={valueImages[value.icon]!}
                  alt=""
                  width={512}
                  height={512}
                  sizes="96px"
                />
              ) : (
                <span className="value-icon">
                  <ValueIcon type={value.icon} />
                </span>
              )}
              <h3>{value.title}</h3>
              <p>{value.description}</p>
              {value.promise && <span className="value-promise">{value.promise}</span>}
            </article>
          ))}
        </div>
      </section>

      <section className="investment-callout" aria-label={t("Encuentra tu próxima propiedad", "Find your next property")}>
        <span className="investment-seal" aria-hidden="true">✦</span>
        <div className="investment-copy">
          <h2>
            {t("El momento de invertir en tu futuro es ahora.", "The time to invest in your future is now.")}
            <br />
            {t("¡Encuentra tu propiedad ideal!", "Find your ideal property!")}
          </h2>
          <p>
            {t(
              "Aprovecha nuestros beneficios de exclusividad y facilidades de cuota inicial.",
              "Take advantage of our exclusive benefits and flexible down payment options.",
            )}
          </p>
        </div>
        <a
          className="investment-button"
          href={creaxWhatsAppLink(t("Hola, quiero información para invertir con CREAX", "Hello, I would like information about investing with CREAX"))}
          target="_blank"
          rel="noreferrer"
        >
          <ContactIcon />
          {t("Contactar por WhatsApp", "Contact via WhatsApp")}
        </a>
      </section>

      <section className="history-projects" aria-labelledby="history-title">
        <div className="history-heading">
          <div>
            <p>{t("Hitos de éxito", "Milestones")}</p>
            <h2 id="history-title">
              {t("Proyectos en Construcción y Entregados", "Projects Under Construction and Delivered")}
            </h2>
          </div>
          <div className="history-controls" aria-label={t("Controles de proyectos", "Project controls")}>
            <button type="button" aria-label={t("Ver proyectos anteriores", "Previous projects")} onClick={() => scrollProjects(-1)}>
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" aria-label={t("Ver siguientes proyectos", "Next projects")} onClick={() => scrollProjects(1)}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="history-projects-track" ref={projectsTrack}>
          {projects.map((project, index) => {
            const delivered = completedProjects[index].status === "Entregado";

            return (
            <article className="history-project-card" key={project.name}>
              <header className="history-project-heading">
                <h3>{project.name}</h3>
                <p>{project.location}</p>
                <strong>{project.year}</strong>
              </header>
              <span className={`history-project-marker${delivered ? " history-project-marker--delivered" : ""}`} />
              <div className="history-project-image">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? project.name}
                    fill
                    sizes="(max-width: 700px) 82vw, (max-width: 1050px) 45vw, 30vw"
                  />
                ) : (
                  <div className="history-project-placeholder">
                    <span>CREAX</span>
                    <small>{t("Imagen del proyecto próximamente", "Project image coming soon")}</small>
                  </div>
                )}
                <span className={`history-project-status${delivered ? " history-project-status--delivered" : ""}`}>
                  {project.status}
                </span>
              </div>
              <div className="history-project-details">
                <span>{project.detail}</span>
                <strong className={delivered ? "is-delivered" : "is-construction"}>
                  {project.highlight}
                </strong>
              </div>
            </article>
            );
          })}
        </div>

        <Link className="history-all-projects" href="/#proyectos">
          {t("Explorar todos los proyectos", "Explore all projects")}
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </section>
  );
}
