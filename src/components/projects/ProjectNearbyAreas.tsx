"use client";

import Image from "next/image";
import { useT } from "@/i18n/LanguageProvider";
import "./ProjectNearbyAreas.module.css";

interface ProjectNearbyAreasProps {
  address: string;
  city: string;
}

export default function ProjectNearbyAreas({
  address,
  city,
}: ProjectNearbyAreasProps) {
  const t = useT();

  return (
    <section
      className="project-nearby-section"
      aria-labelledby="project-nearby-title"
    >
      <header className="project-nearby-header">
        <h2 id="project-nearby-title">
          {t("Conoce la zona y sus alrededores", "Explore the area and its surroundings")}
        </h2>
        <p>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle
              cx="12"
              cy="10"
              r="2.2"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          </svg>
          <strong>{address}, {city}</strong>
          <span>· {t("Mapa referencial", "Reference map")}</span>
        </p>
      </header>

      <figure className="project-nearby-map">
        <Image
          src="/images/alrededores.png"
          alt={t(
            `Mapa referencial de la zona y sus alrededores en ${city}`,
            `Reference map of the area and its surroundings in ${city}`,
          )}
          width={1700}
          height={917}
          sizes="(max-width: 760px) 100vw, 1150px"
        />
      </figure>
    </section>
  );
}
