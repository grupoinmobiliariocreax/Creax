"use client";

import Image from "next/image";
import Link from "next/link";
import { customerServiceEmail } from "@/data/customerService";
import { featuredProjects, featuredProjectsEn } from "@/data/projects";
import { useLocalized, useT } from "@/i18n/LanguageProvider";
import type { ProjectAmenityIcon } from "@/types/project";
import ProjectAvailabilityBoard from "./ProjectAvailabilityBoard";
import ProjectFloorPlans from "./ProjectFloorPlans";
import ProjectDepartmentsGallery from "./ProjectDepartmentsGallery";
import ProjectNearbyAreas from "./ProjectNearbyAreas";
import ProjectPromotionBanner from "./ProjectPromotionBanner";
import ProjectYearEndBanner from "./ProjectYearEndBanner";
import ProjectUnitSelector from "./ProjectUnitSelector";
import "./ProjectDetailContent.module.css";

/** Proyectos con la promoción del iPhone 17 Pro Max. */
const iphonePromoProjects = ["aura-signature", "yurimaguas-river"];

/** Iconos de línea para las características del proyecto. */
const amenityIconPaths: Record<ProjectAmenityIcon, string[]> = {
  water: [
    "M4 9h7V6h3v3h4a2 2 0 0 1 2 2v2h-3v-1h-3v2H8v-2H4V9Z",
    "M9 6h7M12.5 6V4",
    "M18.5 16s-1.8 2.2-1.8 3.4a1.8 1.8 0 0 0 3.6 0c0-1.2-1.8-3.4-1.8-3.4Z",
  ],
  elevator: [
    "M5 4h11v17H5V4Z",
    "M10.5 4v17M7.5 9v8M13.5 9v8",
    "M19.5 6v5m-1.5-3.5 1.5-1.5 1.5 1.5M19.5 14v5m-1.5-1.5 1.5 1.5 1.5-1.5",
  ],
  parking: [
    "M2.5 21V8.5L12 3l9.5 5.5V21",
    "M5.5 21v-9h13v9",
    "M6.5 18.5v-2.2l1-2.3h3l1 2.3v2.2h-5Zm6 0v-2.2l1-2.3h3l1 2.3v2.2h-5Z",
    "M8 19.5v1m2-1v1m4-1v1m2-1v1",
  ],
  terrace: [
    "M4 8c1.5-3 4.6-5 8-5s6.5 2 8 5H4Z",
    "M12 8v13M9 21h6",
    "M3 13v8m0-4h4.5v4M21 13v8m0-4h-4.5v4M8 14h8",
  ],
};

function AmenityIcon({ type }: { type: ProjectAmenityIcon }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {amenityIconPaths[type].map((path) => (
        <path key={path} d={path} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

export default function ProjectDetailContent({ slug }: { slug: string }) {
  const t = useT();
  const projects = useLocalized(featuredProjects, featuredProjectsEn);
  const project = projects.find((item) => item.slug === slug);
  const referenceDetails = projects.find((item) => item.slug === "eterna-primavera")?.details;

  if (!project || !referenceDetails) return null;

  // Proyectos sin ficha propia: usan la tabla de departamentos de Eterna Primavera como referencia,
  // sin heredar sus datos propios (dirección, etiqueta, características, nota ni brochure).
  const projectDetails = project.details ?? {
    ...referenceDetails,
    address: undefined,
    badge: undefined,
    photoCaption: undefined,
    amenities: undefined,
    companyNote: undefined,
    brochure: undefined,
    eyebrow: t("Vista demostrativa · Información simulada", "Demo view · Simulated information"),
    title: t(`¡Tu nuevo depa está en ${project.name}!`, `Your new apartment is at ${project.name}!`),
    description: t(
      `Esta ficha de ${project.name} usa temporalmente la misma información referencial de departamentos que Eterna Primavera. La entrega, etapa, unidades, precios y estados mostrados son simulados.`,
      `This ${project.name} page temporarily uses the same reference apartment information as Eterna Primavera. The delivery, stage, units, prices and statuses shown are simulated.`,
    ),
    simulated: true,
  };

  // "Consultar disponibilidad" abre un correo a CREAX con el asunto y el mensaje ya escritos.
  const availabilityMailto = `mailto:${customerServiceEmail}?subject=${encodeURIComponent(
    t(`Consulta de disponibilidad - ${project.name}`, `Availability inquiry - ${project.name}`),
  )}&body=${encodeURIComponent(
    t(
      `Hola, quiero consultar la disponibilidad de departamentos en ${project.name}.`,
      `Hello, I would like to ask about apartment availability at ${project.name}.`,
    ),
  )}`;

  return (
    <main className="project-detail-page">
      <section className="project-detail-hero" aria-labelledby="project-title">
        <Image
          className="project-detail-hero-image"
          src={project.image}
          alt={project.imageAlt}
          fill
          priority
          sizes="100vw"
        />
        <div className="project-detail-hero-shade" />
        <div className="project-detail-hero-copy">
          <span className="project-detail-status">{project.status}</span>
          <p className="project-detail-location">
            {project.city} · {t("Proyecto residencial", "Residential project")}
          </p>
          <h1 id="project-title">{project.name}</h1>
          <p className="project-detail-address">{project.address}</p>
        </div>

        <div className="project-detail-facts">
          <div>
            <span>{t("Ubicación", "Location")}</span>
            <strong>{project.address}</strong>
            <small>{project.city}</small>
          </div>
          <div>
            <span>{t("Estado", "Status")}</span>
            <strong>{project.status}</strong>
            <small>{t("Proyecto CREAX", "CREAX project")}</small>
          </div>
          <div>
            <span>{project.areaLabel ?? t("Metraje", "Size")}</span>
            <strong>{project.area}</strong>
            <small>{t("Consulta disponibilidad", "Check availability")}</small>
          </div>
          <div>
            <span>{t("Precio desde", "Price from")}</span>
            <strong>{project.startingPrice}</strong>
            <small>{t("Consulta condiciones", "Ask about terms")}</small>
          </div>
        </div>
      </section>

      {/* Desde aquí hasta el footer: la imagen principal del proyecto de fondo, fija y con un velo translúcido. */}
      <div className="project-backdrop">
        <div className="project-backdrop-media" aria-hidden="true">
          <div className="project-backdrop-image" style={{ backgroundImage: `url("${project.image}")` }} />
        </div>

        <section className="project-detail-overview" aria-labelledby="project-overview-title">
          <div className="project-detail-aside">
            <div className="project-summary-card">
              <header className="project-summary-heading">
                <span className="project-summary-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 20V7h14v13M3 20h18M8 10h2m4 0h2m-8 4h2m4 0h2m-8 6v-3h4v3"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <h2>{project.name}</h2>
                  <p>{projectDetails.address ?? project.address}</p>
                </div>
                <span
                  className={`project-delivery-pill${projectDetails.simulated ? " project-delivery-pill--simulated" : ""}${projectDetails.badge ? " project-delivery-pill--badge" : ""}`}
                >
                  {projectDetails.badge ??
                    (projectDetails.simulated
                      ? t("Datos simulados", "Simulated data")
                      : `${t("Entrega", "Delivery")}: ${projectDetails.delivery}`)}
                </span>
              </header>

              <div className="project-detail-photo">
                <Image
                  src={project.cardImage}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 760px) 100vw, 40vw"
                />
                <div className="project-summary-photo-caption">
                  {(
                    projectDetails.photoCaption ?? [
                      { label: t("Etapa", "Stage"), value: projectDetails.constructionStage ?? project.status },
                      { label: t("Total unidades", "Total units"), value: projectDetails.totalUnits ?? project.area },
                    ]
                  ).map((item) => (
                    <div key={item.label}>
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <p className="project-summary-state">
                <span aria-hidden="true">✓</span>
                {t("Estado", "Status")}: {projectDetails.currentStatus ?? project.status}
              </p>
            </div>

            <div className="project-detail-features">
              {projectDetails.amenities && (
                <ul className="project-amenities" aria-label={t("Características", "Features")}>
                  {projectDetails.amenities.map((amenity) => (
                    <li key={amenity.icon}>
                      <AmenityIcon type={amenity.icon} />
                      <span>{amenity.label}</span>
                    </li>
                  ))}
                </ul>
              )}

              {projectDetails.brochure && (
                <a className="project-detail-brochure project-detail-brochure--features" href={projectDetails.brochure} download>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {t("Descargar brochure", "Download brochure")}
                </a>
              )}
            </div>
          </div>

          <div className="project-detail-copy">
            <p className="projects-eyebrow">{projectDetails.eyebrow}</p>
            <h2 id="project-overview-title">{projectDetails.title}</h2>
            <p className="project-detail-description">{projectDetails.description}</p>

            <ProjectAvailabilityBoard
              key={`availability-${project.slug}`}
              floors={projectDetails.floors}
            />

            {projectDetails.companyNote && (
              <aside className="project-company-note">
                <strong>{projectDetails.companyNote.title}</strong>
                <p>{projectDetails.companyNote.text}</p>
              </aside>
            )}

            <div className="project-detail-actions">
              <a className="project-detail-contact" href={availabilityMailto}>
                {t("Consultar disponibilidad", "Check availability")} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <ProjectDepartmentsGallery key={project.slug} images={project.gallery} tour={project.virtualTour} tourCover={project.image} />
        {project.floorPlans ? (
          <ProjectFloorPlans key={`plans-${project.slug}`} plans={project.floorPlans} />
        ) : (
          <ProjectUnitSelector />
        )}
        <ProjectNearbyAreas
          address={project.address}
          city={project.city}
          map={project.locationMap}
          detail={project.locationDetail}
          places={project.nearbyPlaces}
        />
        {/* Promo del iPhone solo en Aura Signature y Yurimaguas River; los demás conservan la de fin de año. */}
        {iphonePromoProjects.includes(project.slug) ? (
          <ProjectPromotionBanner projectName={project.name} />
        ) : (
          <ProjectYearEndBanner projectName={project.name} />
        )}

        <div className="project-detail-back">
          <Link href="/#proyectos">{t("← Volver a todos los proyectos", "← Back to all projects")}</Link>
        </div>
      </div>
    </main>
  );
}
