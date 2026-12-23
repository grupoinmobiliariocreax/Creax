"use client";

import { creaxWhatsAppLink } from "@/data/customerService";
import { useT } from "@/i18n/LanguageProvider";
import "./ProjectYearEndBanner.module.css";

/** Promoción de fin de año (S/ 5,000 de descuento) para los proyectos sin la promo del iPhone. */
export default function ProjectYearEndBanner({ projectName }: { projectName: string }) {
  const t = useT();
  // Abre el WhatsApp de CREAX con un mensaje listo.
  const whatsAppUrl = creaxWhatsAppLink(
    t(
      `Hola, quiero hablar con un asesor sobre la promoción de fin de año en ${projectName}.`,
      `Hello, I would like to talk to an advisor about the year-end promotion at ${projectName}.`,
    ),
  );

  return (
    <section className="project-yearend-section" aria-labelledby="project-yearend-title">
      <div className="project-yearend-copy">
        <span className="project-yearend-label">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M8 1.5v2m0 9v2m6.5-6.5h-2m-9 0h-2m11.1-4.6-1.4 1.4m-6.4 6.4-1.4 1.4m9.2 0-1.4-1.4m-6.4-6.4L3.4 3.4M11 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {t("Solo por fin de año", "Only for year-end")}
        </span>
        <h2 id="project-yearend-title">
          {t(
            "¡Aprovecha hasta S/ 5,000 de descuento por fin de año!",
            "Get up to S/ 5,000 off this year-end!",
          )}
        </h2>
        <p>
          {t(
            `El proyecto ${projectName} cuenta con tecnologías eco-sostenibles que reducen tu consumo de agua y energía, calificando al mayor beneficio económico de vivienda social.`,
            `The ${projectName} project features eco-sustainable technologies that reduce your water and energy consumption, qualifying for the highest social housing financial benefit.`,
          )}
        </p>
      </div>

      <a className="project-yearend-link" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M3 4.5h14v10H9l-4.5 3v-3H3v-10Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M6.5 8h7m-7 3h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        {t("Hablar con un Asesor", "Talk to an Advisor")}
      </a>
    </section>
  );
}
