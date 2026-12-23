"use client";

import Image from "next/image";
import {
  customerServiceChannels,
  customerServiceChannelsEn,
  customerServiceEmail,
  customerServiceWhatsAppNumber,
  salesWhatsApp,
  type CustomerServiceChannel,
  type CustomerServiceIcon,
} from "@/data/customerService";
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

/** Servicios de atención directa bajo el botón "Contactar con un asesor". */
const quickServices = [
  {
    icon: "M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20V4a.5.5 0 0 1 0-.5Zm7 0V8h4M9.5 12h5m-5 3.5h5",
    title: "Información de tu propiedad",
    titleEn: "Information about your property",
    text: "Orientación sobre documentación y procesos de compra.",
    textEn: "Guidance on documents and purchase processes.",
  },
  {
    icon: "M4.5 14v-2a7.5 7.5 0 0 1 15 0v2M4.5 14a1.5 1.5 0 0 1 1.5-1.5h1v5H6A1.5 1.5 0 0 1 4.5 16v-2Zm15 0a1.5 1.5 0 0 0-1.5-1.5h-1v5h1a1.5 1.5 0 0 0 1.5-1.5v-2ZM17 17.5c0 1.5-1.5 2.5-4 2.5",
    title: "Atención personalizada",
    titleEn: "Personalized attention",
    text: "Resolvemos tus consultas y te brindamos orientación.",
    textEn: "We answer your questions and guide you.",
  },
  {
    icon: "M12 3.5 5.5 6v5c0 4.2 2.7 7.4 6.5 9 3.8-1.6 6.5-4.8 6.5-9V6L12 3.5Zm-3 8.5 2 2 4-4",
    title: "Garantías y respaldo",
    titleEn: "Warranties and support",
    text: "Información sobre garantías y compromisos de atención.",
    textEn: "Information on warranties and service commitments.",
  },
  {
    icon: "M4 5h11v8H8.5L5 15.5V13H4V5Zm11 3h5v8h-1v2.5L15.5 16H10v-3",
    title: "Consultas y solicitudes",
    titleEn: "Questions and requests",
    text: "Un canal directo para comunicarte con CREAX.",
    textEn: "A direct channel to reach CREAX.",
  },
];

export default function CustomerServiceContent() {
  const t = useT();
  const { locale } = useLanguage();
  const channels = useLocalized(customerServiceChannels, customerServiceChannelsEn);

  // Contacto directo con un asesor por WhatsApp, con un mensaje según el tema elegido.
  const advisorHref = (topic?: string) => {
    const message = topic
      ? t(`Hola, quiero hablar con un asesor de CREAX sobre: ${topic}.`, `Hello, I would like to talk to a CREAX advisor about: ${topic}.`)
      : t("Hola, quiero hablar con un asesor de CREAX.", "Hello, I would like to talk to a CREAX advisor.");
    return `https://wa.me/${salesWhatsApp.number}?text=${encodeURIComponent(message)}`;
  };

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
            ". Contacta directamente con un asesor para resolver tus consultas sobre información, trámites, soporte y garantías.",
            ". Contact an advisor directly for help with information, procedures, support and warranties.",
          )}
        </p>

        <div className="customer-service-advisor">
          <a className="customer-service-advisor-button" href={advisorHref()} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M19.5 11.6a7.5 7.5 0 0 1-11.1 6.6L4 19.5l1.4-4.2a7.5 7.5 0 1 1 14.1-3.7Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
            {t("Contactar con un asesor", "Contact an advisor")}
          </a>
          <p>{t("Atención personalizada para nuestros clientes.", "Personalized attention for our customers.")}</p>
        </div>

        <ul className="customer-service-quick" aria-label={t("Servicios de atención directa", "Direct support services")}>
          {quickServices.map((service) => (
            <li key={service.icon}>
              <a href={advisorHref(t(service.title, service.titleEn))} target="_blank" rel="noreferrer">
                <span className="customer-service-quick-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d={service.icon} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <strong>{t(service.title, service.titleEn)}</strong>
                <small>{t(service.text, service.textEn)}</small>
              </a>
            </li>
          ))}
        </ul>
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
                  href={getChannelHref(channel, locale)}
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
