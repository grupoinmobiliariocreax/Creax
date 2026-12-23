"use client";

import Image from "next/image";
import Link from "next/link";
import { featuredProjects, featuredProjectsEn } from "@/data/projects";
import { creaxWhatsAppLink } from "@/data/customerService";
import { useLocalized, useT } from "@/i18n/LanguageProvider";
import "./ProjectsGrid.module.css";

function ApartmentIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 16V5.5h14V16M3 9h14M7 5.5V9m6-3.5V9M6 12h2m4 0h2M6 16v-2m8 2v-2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AreaIcon() { 
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 5.5h14v9H3zM6 8.5v3m4-3v3m4-3v3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M16.5 9.6a6.5 6.5 0 0 1-9.6 5.7L3 16.5l1.2-3.7a6.5 6.5 0 1 1 12.3-3.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 7.1c.2-.4.4-.4.7-.4h.3c.1 0 .3 0 .4.3l.6 1.4c.1.2 0 .3-.1.5l-.4.5c-.1.1-.2.2-.1.4.2.4.6.9 1.1 1.3.6.5 1 .7 1.4.8.2.1.3 0 .4-.1l.6-.7c.1-.2.3-.2.5-.1l1.3.6c.2.1.3.2.3.3 0 .2-.1.8-.5 1.1-.4.4-1 .6-1.6.5-.6-.1-1.4-.4-2.4-1.1-1.2-.8-2-2-2.3-2.7-.3-.7-.3-1.3-.2-1.7.1-.4.3-.7.4-.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ProjectsGrid() {
  const t = useT();
  const projects = useLocalized(featuredProjects, featuredProjectsEn);

  return (
    <section className="projects-section" id="proyectos" aria-labelledby="projects-title">
      <header className="projects-heading">
        <h2 id="projects-title">
          {t(
            "Tu espacio para vivir, tu oportunidad para invertir",
            "Your space to live, your opportunity to invest",
          )}
        </h2>
        <p className="projects-description">
          {t(
            "Conoce nuestros proyectos de CREAX y encuentra el espacio ideal para ti.",
            "Discover our CREAX projects and find the ideal space for you.",
          )}
        </p>
      </header>

      <div className="projects-grid">
        {projects.map((project) => (
          <article
            className="project-listing-card"
            key={project.slug}
          >
            <Link
              className="project-listing-image"
              href={`/proyectos/${project.slug}`}
              aria-label={t(`Ver proyecto ${project.name}`, `View project ${project.name}`)}
            >
              <Image
                src={project.cardImage}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
              />
              <span className="listing-status">{project.status}</span>
              <span className="listing-hover-label" aria-hidden="true">
                {t("Ver proyecto", "View project")}
              </span>
            </Link>

            <div className="project-listing-content">
              <h3>
                <Link href={`/proyectos/${project.slug}`}>{project.name}</Link>
              </h3>
              <p className="listing-city">{project.city}</p>
              <p className="listing-address">{project.address}</p>

              <div className="listing-details">
                <div className="listing-features">
                  <span>
                    <ApartmentIcon />
                    {project.propertyType}
                  </span>
                  <span>
                    <AreaIcon />
                    {project.area}
                  </span>
                </div>
                <div className="listing-price">
                  <span>{t("Desde", "From")}</span>
                  <strong>{project.startingPrice}</strong>
                </div>
              </div>

              <div className="listing-actions">
                <Link
                  className="listing-button listing-button--outline"
                  href={`/proyectos/${project.slug}`}
                >
                  {t("Ver proyecto", "View project")}
                </Link>
                <a
                  className="listing-button listing-button--whatsapp"
                  href={creaxWhatsAppLink(
                    t(
                      `Hola, quiero información sobre los proyectos de CREAX, especialmente por ${project.name}`,
                      `Hello, I would like information about CREAX projects, especially ${project.name}`,
                    ),
                  )}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t(
                    `Consultar por WhatsApp sobre ${project.name}`,
                    `Ask on WhatsApp about ${project.name}`,
                  )}
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="projects-promo" aria-labelledby="projects-promo-title">
        <div className="projects-banner">
          <div className="projects-banner-copy">
            <p className="projects-eyebrow">{t("Portafolio residencial 2026", "Residential portfolio 2026")}</p>
            <h2 id="projects-promo-title">
              {t("Haz realidad tu próxima gran inversión", "Make your next great investment a reality")}
            </h2>
            <p className="projects-banner-text">
              {t(
                "Explora nuestro portafolio de proyectos residenciales diseñados con la más alta solidez arquitectónica, ubicaciones estratégicas y acabados de vanguardia.",
                "Explore our portfolio of residential projects designed with the highest architectural strength, strategic locations and cutting-edge finishes.",
              )}
            </p>
          </div>

          <div className="projects-banner-actions">
            <a className="projects-banner-button projects-banner-button--primary" href="#proyectos">
              {t("Ver proyectos", "View projects")} <span aria-hidden="true">→</span>
            </a>
            <a className="projects-banner-button" href="#contacto">
              {t("Agenda una asesoría", "Book a consultation")}
            </a>
          </div>
        </div>
      </section>
    </section>
  );
}
