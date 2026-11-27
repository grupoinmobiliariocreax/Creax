"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  customerServiceChannels,
  customerServiceChannelsEn,
  customerServiceEmail,
  customerServiceWhatsAppNumber,
  type CustomerServiceChannel,
  type CustomerServiceIcon,
} from "@/data/customerService";
import { featuredProjects } from "@/data/projects";
import { useLanguage, useLocalized, useT, type Locale } from "@/i18n/LanguageProvider";
import "./CustomerServiceContent.module.css";

const iconPaths: Record<CustomerServiceIcon, string> = {
  briefcase:
    "M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M4 7h16v12H4V7Zm0 5h16m-8-1v2",
  gavel: "m13 4 6 6m-8-3 5 5m-9 1 4-4 3 3-4 4-3-3Zm1 3-5 5M12 20h8",
  book: "M12 7c-2-1.5-4.5-2-8-2v13c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V5c-3.5 0-6 .5-8 2Zm0 0v13",
  message: "M4 5h16v12H10l-5 3v-3H4V5Zm4 4h8m-8 4h5",
};

function ServiceIcon({ name }: { name: CustomerServiceIcon }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={iconPaths[name]}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getChannelHref(channel: CustomerServiceChannel, locale: Locale, projectName?: string) {
  const en = locale === "en";
  const projectText = projectName ? (en ? ` of the ${projectName} project` : ` del proyecto ${projectName}`) : "";

  if (channel.actionType === "whatsapp") {
    const message = en
      ? `Hello, I am a customer${projectText} and I need assistance from CREAX.`
      : `Hola, soy cliente${projectText} y necesito atención de CREAX.`;
    return `https://wa.me/${customerServiceWhatsAppNumber}?text=${encodeURIComponent(message)}`;
  }

  const subject = `${channel.requestSubject}${projectName ? ` - ${projectName}` : ""}`;
  const body = en
    ? `Hello, I am a customer${projectText}. I need help with: ${channel.requestSubject.toLowerCase()}.`
    : `Hola, soy cliente${projectText}. Necesito ayuda con: ${channel.requestSubject.toLowerCase()}.`;
  return `mailto:${customerServiceEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** PDF de garantías en /public/documents; el enlace lo descarga directamente. */
const warrantyPolicyPdf = `/documents/${encodeURIComponent("Resumen Ejecutivo de Políticas de Garantía.pdf")}`;

export default function CustomerServiceContent() {
  const [selectedSlug, setSelectedSlug] = useState("");
  const t = useT();
  const { locale } = useLanguage();
  const channels = useLocalized(customerServiceChannels, customerServiceChannelsEn);
  const selectedProject = featuredProjects.find((project) => project.slug === selectedSlug);

  return (
    <main className="customer-service-page">
      <section className="customer-service-hero" aria-labelledby="customer-service-title">
        <Image
          className="customer-service-hero-image"
          src="/images/servicio_al_cliente.png"
          alt={t(
            "Asesora de atención al cliente de CREAX Grupo Inmobiliario",
            "CREAX Real Estate Group customer service advisor",
          )}
          width={1620}
          height={971}
          sizes="(max-width: 560px) 80vw, 360px"
          priority
        />
        <h1 id="customer-service-title">
          {t("Bienvenido a ", "Welcome to ")}
          <span>{t("Servicio al Cliente", "Customer Service")}</span>
        </h1>
        <p>
          {t(
            "Accede a un espacio diseñado para acompañarte en cada etapa de tu experiencia con ",
            "Access a space designed to support you at every stage of your experience with ",
          )}
          <strong>{t("CREAX Grupo Inmobiliario", "CREAX Real Estate Group")}</strong>
          {t(
            ". Selecciona tu proyecto para acceder a toda la información, trámites, soporte y garantías que necesitas.",
            ". Select your project to access all the information, procedures, support and warranties you need.",
          )}
        </p>

        <div className="customer-service-project-select">
          <label className="customer-service-sr-only" htmlFor="customer-service-project">
            {t("Selecciona tu proyecto", "Select your project")}
          </label>
          <select
            id="customer-service-project"
            value={selectedSlug}
            onChange={(event) => setSelectedSlug(event.target.value)}
          >
            <option value="">{t("Selecciona tu proyecto", "Select your project")}</option>
            {featuredProjects.map((project) => (
              <option value={project.slug} key={project.slug}>
                {project.name}
              </option>
            ))}
          </select>
          <span className="customer-service-select-chevron" aria-hidden="true" />
        </div>

        <p className="customer-service-selection" aria-live="polite">
          {selectedProject && (
            <>
              {t("Tus solicitudes se enviarán para ", "Your requests will be sent for ")}
              <strong>{selectedProject.name}</strong>.{" "}
              <Link href={`/proyectos/${selectedProject.slug}`}>{t("Ver proyecto", "View project")}</Link>
            </>
          )}
        </p>
      </section>

      <section className="customer-service-channels" aria-labelledby="customer-service-channels">
        <div className="customer-service-section-header">
          <div>
            <span className="customer-service-badge">
              {t("CREAX experiencia residencial", "CREAX residential experience")}
            </span>
            <h2 id="customer-service-channels">
              {t("Canales de Atención y Servicios", "Support Channels and Services")}
            </h2>
          </div>
          <p>
            {t(
              "Servicios integrales para asegurar que tu vida en tu nuevo departamento sea fluida, segura y con el respaldo total de nuestro equipo de ingeniería.",
              "Comprehensive services to ensure life in your new apartment is smooth, safe and fully backed by our engineering team.",
            )}
          </p>
        </div>

        <div className="customer-service-grid">
          {channels.map((channel) => {
            const isWhatsApp = channel.actionType === "whatsapp";

            return (
              <article className="customer-service-card" key={channel.id}>
                <span className={`customer-service-card-icon ${isWhatsApp ? "customer-service-card-icon-gold" : ""}`}>
                  <ServiceIcon name={channel.icon} />
                </span>
                <span className={`customer-service-eyebrow customer-service-${channel.tone}`}>
                  {channel.eyebrow}
                </span>
                <h3>{channel.title}</h3>
                <p>{channel.description}</p>
                <ul>
                  {channel.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  className={`customer-service-card-action ${isWhatsApp ? "customer-service-card-action-gold" : ""}`}
                  href={getChannelHref(channel, locale, selectedProject?.name)}
                  target={isWhatsApp ? "_blank" : undefined}
                  rel={isWhatsApp ? "noreferrer" : undefined}
                >
                  {channel.actionLabel}
                  <span aria-hidden="true">{isWhatsApp ? "↗" : "→"}</span>
                </a>
              </article>
            );
          })}
        </div>

        <aside className="customer-service-commitment" aria-labelledby="customer-service-commitment">
          <span className="customer-service-commitment-icon">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3 5 6v5c0 4.5 2.8 8 7 10 4.2-2 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div>
            <h2 id="customer-service-commitment">
              {t("Compromiso de Calidad Estructural CREAX", "CREAX Structural Quality Commitment")}
            </h2>
            <p>
              {t(
                "Todos nuestros desarrollos inmobiliarios cuentan con hasta 10 años de respaldo en elementos estructurales y asistencia garantizada en instalaciones clave.",
                "All our real estate developments come with up to 10 years of coverage on structural elements and guaranteed assistance on key installations.",
              )}
            </p>
          </div>
          <a
            href={warrantyPolicyPdf}
            download="Resumen Ejecutivo de Políticas de Garantía - CREAX.pdf"
          >
            {t("Políticas de Garantía", "Warranty Policies")}
          </a>
        </aside>
      </section>
    </main>
  );
}
