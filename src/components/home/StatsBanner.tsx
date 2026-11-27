"use client";

import { useT } from "@/i18n/LanguageProvider";

export default function StatsBanner() {
  const t = useT();

  return (
    <section className="stats-banner" aria-label={t("CREAX en cifras", "CREAX in numbers")}>
      <div className="stats-brand">
        <strong>CREAX</strong>
        <span>{t("Grupo Inmobiliario", "Real Estate Group")}</span>
      </div>

      <div className="stats-message">
        <h2>{t("Tu futuro comienza aquí.", "Your future starts here.")}</h2>
        <p>
          {t(
            "Desarrollamos proyectos residenciales de alta valorización con diseño contemporáneo, áreas comunes equipadas y acabados de primera calidad en las mejores ubicaciones urbanas.",
            "We develop high-appreciation residential projects with contemporary design, fully equipped common areas and premium finishes in the best urban locations.",
          )}
        </p>
      </div>

      <div className="stats-numbers">
        <div className="stat">
          <strong>5</strong>
          <span>{t("Años de experiencia", "Years of experience")}</span>
        </div>
        <div className="stat">
          <strong>100%</strong>
          <span>{t("Entregas puntuales", "On-time deliveries")}</span>
        </div>
      </div>
    </section>
  );
}
