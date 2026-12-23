"use client";

import Image from "next/image";
import { useState } from "react";
import { useT } from "@/i18n/LanguageProvider";
import type { ProjectNearbyCategory, ProjectNearbyPlace } from "@/types/project";
import "./ProjectNearbyAreas.module.css";

/** Nombre de cada categoría en los botones (español / inglés). */
const categoryLabels: Record<ProjectNearbyCategory, [string, string]> = {
  transport: ["Aeropuerto", "Airport"],
  shopping: ["Centros Comerciales", "Shopping Centers"],
  health: ["Salud", "Health"],
  education: ["Estudios & Colegios", "Schools & Education"],
};

/** Icono de línea de cada categoría. */
const categoryIcons: Record<ProjectNearbyCategory, string> = {
  transport: "M3 14.5 21 9l-1-2-6 1.8L9 4H7l2.6 5.8L5.5 11 4 9.5H2.5l1 3.5Zm1 6.5h16",
  shopping: "M5 8h14l-1.2 12H6.2L5 8Zm4 0V6.5a3 3 0 0 1 6 0V8",
  health: "M4 21V7h16v14M2.5 21h19M12 9.5v5m-2.5-2.5h5M9.5 21v-3h5v3M8 4h8v3H8z",
  education: "m2.5 9 9.5-4.5L21.5 9 12 13.5 2.5 9Zm4 2v5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-5M21.5 9v5",
};

interface ProjectNearbyAreasProps {
  address: string;
  city: string;
  /** Mapa propio del proyecto; sin él se usa el mapa general. */
  map?: { src: string; width: number; height: number };
  /** Lugares cercanos; sin ellos no se muestran los botones. */
  places?: ProjectNearbyPlace[];
  /** Descripción del cuadro "Detalle" (por ahora vacío). */
  detail?: string;
}

const defaultMap = { src: "/images/alrededores.png", width: 1700, height: 917 };

export default function ProjectNearbyAreas({
  address,
  city,
  map = defaultMap,
  places = [],
  detail,
}: ProjectNearbyAreasProps) {
  const t = useT();
  const [category, setCategory] = useState<ProjectNearbyCategory | "all">("all");
  const [detailOpen, setDetailOpen] = useState(false);

  // Solo se muestran las categorías que tienen lugares, en el orden de categoryLabels.
  const categories = (Object.keys(categoryLabels) as ProjectNearbyCategory[]).filter((key) =>
    places.some((place) => place.category === key),
  );
  const visiblePlaces = category === "all" ? places : places.filter((place) => place.category === category);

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
          src={map.src}
          alt={t(
            `Mapa referencial de la zona y sus alrededores en ${city}`,
            `Reference map of the area and its surroundings in ${city}`,
          )}
          width={map.width}
          height={map.height}
          sizes="(max-width: 760px) 100vw, 1150px"
        />
        <button
          type="button"
          className={`project-nearby-detail-toggle${detailOpen ? " project-nearby-detail-toggle--open" : ""}`}
          aria-expanded={detailOpen}
          aria-controls="project-nearby-detail"
          onClick={() => setDetailOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-10v6m0-9.5v.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          {t("Detalle", "Details")}
          <span className="project-nearby-detail-chevron" aria-hidden="true">▾</span>
        </button>
      </figure>

      {/* Cuadro que se despliega con el botón "Detalle". */}
      <div
        id="project-nearby-detail"
        className={`project-nearby-detail${detailOpen ? " project-nearby-detail--open" : ""}`}
        hidden={!detailOpen}
      >
        <div className="project-nearby-detail-card">
          <h3>{t("Detalle de la ubicación", "Location details")}</h3>
          {detail ? <p>{detail}</p> : <div className="project-nearby-detail-empty" />}
        </div>
      </div>

      {places.length > 0 && (
        <div className="project-nearby-places">
          <h3>{t("Lugares cercanos", "Nearby places")}</h3>
          <div className="project-nearby-filters" role="group" aria-label={t("Filtrar lugares cercanos", "Filter nearby places")}>
            {(["all", ...categories] as const).map((key) => (
              <button
                key={key}
                type="button"
                className={`project-nearby-filter${key === "all" ? " project-nearby-filter--general" : ""}${category === key ? " project-nearby-filter--active" : ""}`}
                aria-pressed={category === key}
                onClick={() => setCategory(key)}
              >
                {key === "all" ? t("General", "General") : t(...categoryLabels[key])}
              </button>
            ))}
          </div>

          <ul className="project-nearby-list">
            {visiblePlaces.map((place) => (
              <li key={place.name}>
                <span className="project-nearby-list-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d={categoryIcons[place.category]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="project-nearby-list-text">
                  <strong>{place.name}</strong>
                  <small>{t(...categoryLabels[place.category])}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
