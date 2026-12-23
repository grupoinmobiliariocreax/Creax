"use client";

import { socialLinks } from "@/data/social";
import { socialIconPaths } from "@/components/layout/socialIcons";
import { creaxWhatsAppLink } from "@/data/customerService";
import { useT } from "@/i18n/LanguageProvider";
import "./Hero.module.css";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4.1A8 8 0 1 1 20 11.7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8.2 8.5c.2-.4.4-.5.7-.5h.4c.2 0 .3.1.4.3l.7 1.6c.1.2 0 .4-.1.5l-.5.6c-.1.1-.2.3-.1.4.2.5.7 1 1.3 1.5.7.5 1.2.8 1.6.9.2.1.3 0 .5-.1l.6-.8c.2-.2.3-.2.5-.1l1.5.7c.2.1.3.2.3.4 0 .3-.1.9-.6 1.3-.5.4-1.1.6-1.8.5-.7-.1-1.6-.5-2.8-1.3-1.4-1-2.3-2.3-2.6-3.1-.3-.8-.3-1.5-.2-1.9.2-.4.4-.7.6-.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Hero() {
  const t = useT();

  return (
    <section className="hero hero--video" aria-labelledby="hero-title">
      <video
        className="hero-video"
        src="/videos/video_principal.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="hero-shade" />
      <div className="hero-content">
        <h1 className="hero-headline" id="hero-title">
          {t("Encuentra el lugar donde perteneces", "Find the place where you belong")}
        </h1>
        <p className="hero-subtitle">
          {t(
            "CREAX transforma tus sueños en oportunidades inmobiliarias",
            "CREAX turns your dreams into real estate opportunities",
          )}
        </p>
        <a
          className="hero-informes"
          href={creaxWhatsAppLink(t("Hola, quiero información sobre los proyectos de CREAX", "Hello, I would like information about CREAX projects"))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("Pedir informes por WhatsApp", "Request information on WhatsApp")}
        >
          <WhatsAppIcon />
          {t("Informes", "Information")}
        </a>
      </div>

      {/* Redes sociales: solo en la esquina inferior derecha del video */}
      <nav className="hero-social" aria-label={t("Redes sociales de CREAX", "CREAX social media")}>
        {socialLinks.map((social) => (
          <a
            key={social.name}
            className={`hero-social-link hero-social-link--${social.name.toLowerCase()}`}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t(`CREAX en ${social.name}`, `CREAX on ${social.name}`)}
            title={social.name}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {socialIconPaths[social.name]}
            </svg>
          </a>
        ))}
      </nav>
    </section>
  );
}
