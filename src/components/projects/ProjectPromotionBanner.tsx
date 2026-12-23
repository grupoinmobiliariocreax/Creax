"use client";

import Image from "next/image";
import { creaxWhatsAppLink } from "@/data/customerService";
import { useT } from "@/i18n/LanguageProvider";
import "./ProjectPromotionBanner.module.css";

interface ProjectPromotionBannerProps {
  projectName: string;
}

/** Promoción vigente: separa con el 30% en Aura Signature o Yurimaguas River y llévate un iPhone 17 Pro Max. */
export default function ProjectPromotionBanner({
  projectName,
}: ProjectPromotionBannerProps) {
  const t = useT();
  // Abren el WhatsApp de CREAX con un mensaje listo.
  const iphoneUrl = creaxWhatsAppLink(
    t(
      "Hola, quiero separar mi departamento con el 30% y llevarme el iPhone 17 Pro Max.",
      "Hello, I would like to reserve my apartment with 30% and get the iPhone 17 Pro Max.",
    ),
  );
  const advisorUrl = creaxWhatsAppLink(
    t(
      `Hola, quiero hablar con un asesor sobre la promoción del iPhone 17 Pro Max (vi el proyecto ${projectName}).`,
      `Hello, I would like to talk to an advisor about the iPhone 17 Pro Max promotion (I saw the ${projectName} project).`,
    ),
  );

  const chips = [
    t("Desde S/ 107,500", "From S/ 107,500"),
    t("Departamentos y minidepartamentos", "Apartments and mini-apartments"),
    "Cajamarca",
  ];

  return (
    <section
      className="project-promotion-section"
      aria-labelledby="project-promotion-title"
    >
      <div className="project-promotion-copy">
        <span className="project-promotion-label">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M2.5 4h11v9.5h-11V4Zm0 3h11M5.5 2.5V5m5-2.5V5"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {t("Promo válida hasta el 31 de marzo 2027", "Promo valid until March 31, 2027")}
        </span>

        <h2 id="project-promotion-title">
          {t("¡Separa con el ", "Reserve with ")}
          <em>30%</em>
          {t(" y llévate un ", " and get an ")}
          <em>iPhone 17 Pro Max</em>!
        </h2>

        <p className="project-promotion-text">
          {t("Separa tu departamento o minidepartamento en ", "Reserve your apartment or mini-apartment at ")}
          <strong>Aura Signature</strong>
          {t(" o ", " or ")}
          <strong>Yurimaguas River</strong>
          {t(
            " con solo el 30% y te llevas automáticamente un iPhone 17 Pro Max.",
            " with only 30% and automatically get an iPhone 17 Pro Max.",
          )}
        </p>

        <ul className="project-promotion-chips">
          {chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>

        <div className="project-promotion-actions">
          <a
            className="project-promotion-button project-promotion-button--primary"
            href={iphoneUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <rect x="5.5" y="2" width="9" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
              <path d="M9 15h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {t("¡Quiero mi iPhone!", "I want my iPhone!")}
          </a>
          <a
            className="project-promotion-button"
            href={advisorUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3 4.5h14v10H9l-4.5 3v-3H3v-10Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M6.5 8h7m-7 3h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {t("Hablar con un asesor", "Talk to an advisor")}
          </a>
        </div>
      </div>

      <div className="project-promotion-visual">
        <Image
          src="/images/promocion_creax/promo_creax.png"
          alt={t(
            "Edificios Aura Signature y Yurimaguas River con un iPhone 17 Pro Max de CREAX",
            "Aura Signature and Yurimaguas River buildings with a CREAX iPhone 17 Pro Max",
          )}
          width={1137}
          height={1178}
          sizes="(max-width: 900px) 80vw, 520px"
        />
      </div>
    </section>
  );
}
