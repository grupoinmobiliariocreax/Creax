"use client";

import { useState } from "react";
import { defaultUnitAvailability, defaultUnitAvailabilityEn } from "@/data/projects";
import { useLocalized, useT } from "@/i18n/LanguageProvider";
import { showFloorPlanEvent, type ProjectUnitFloor, type ProjectUnitPlanLink } from "@/types/project";
import "./ProjectAvailabilityBoard.module.css";

interface ProjectAvailabilityBoardProps {
  /** Tabla propia del proyecto; sin ella se usa la disponibilidad general. */
  floors?: ProjectUnitFloor[];
}

export default function ProjectAvailabilityBoard({ floors }: ProjectAvailabilityBoardProps) {
  const t = useT();
  const defaultFloors = useLocalized(defaultUnitAvailability, defaultUnitAvailabilityEn);
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const allFloors = floors ?? defaultFloors;
  const units = allFloors.flatMap((floor) => floor.units).filter((unit) => unit.status);
  const availableCount = units.filter((unit) => unit.status === "Disponible").length;
  const reservedCount = units.filter((unit) => unit.status === "Separado").length;
  const soldCount = units.filter((unit) => unit.status === "Vendido").length;
  // Con 4 o más unidades por piso se usa una versión compacta (recuadros más chicos y sobrios).
  const compact = allFloors.some((floor) => floor.units.length >= 4);

  const visibleFloors = onlyAvailable
    ? allFloors
        .map((floor) => ({ ...floor, units: floor.units.filter((unit) => unit.status === "Disponible") }))
        .filter((floor) => floor.units.length > 0)
    : allFloors;

  // Abre el plano del piso en la sección de planos (ProjectFloorPlans escucha este evento).
  const showPlan = (plan: ProjectUnitPlanLink) => {
    window.dispatchEvent(new CustomEvent(showFloorPlanEvent, { detail: plan }));
  };

  return (
    <section
      className={`availability-board${compact ? " availability-board--compact" : ""}`}
      aria-labelledby="availability-board-title"
    >
      <header className="availability-board-header">
        <h2 id="availability-board-title">
          {t("Disponibilidad de departamentos", "Apartment availability")} ({units.length}{" "}
          {t("unidades", "units")})
        </h2>

        <div className="availability-board-toolbar">
          <div className="availability-board-legend">
            <span className="availability-board-chip availability-board-chip--available">
              <i aria-hidden="true" />
              {t("Disponible", "Available")} ({availableCount})
            </span>
            {reservedCount > 0 && (
              <span className="availability-board-chip availability-board-chip--reserved">
                <i aria-hidden="true" />
                {t("Separado", "Reserved")} ({reservedCount})
              </span>
            )}
            <span className="availability-board-chip availability-board-chip--sold">
              <i aria-hidden="true" />
              {t("Vendido", "Sold")} ({soldCount})
            </span>
          </div>

          <button
            type="button"
            className="availability-board-filter"
            aria-pressed={onlyAvailable}
            onClick={() => setOnlyAvailable((value) => !value)}
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.6" />
              <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {onlyAvailable ? t("Ver todos", "Show all") : t("Ver solo disponibles", "Show available only")}
          </button>
        </div>
      </header>

      <div className="availability-board-rows">
        {visibleFloors.map((floor) => (
          <div className="availability-board-row" key={floor.floor}>
            <h3>{floor.floor}</h3>
            <ul>
              {floor.units.map((unit) => {
                const tone =
                  unit.status === "Disponible"
                    ? "available"
                    : unit.status === "Separado"
                      ? "reserved"
                      : unit.status === "Vendido"
                        ? "sold"
                        : "neutral";
                const className = `availability-board-unit availability-board-unit--${tone}`;
                const content = (
                  <>
                    <span className="availability-board-unit-name">
                      {unit.name}
                      {unit.area && (
                        <span className="availability-board-unit-area">
                          <span className="availability-board-unit-sep"> · </span>
                          {unit.area}
                        </span>
                      )}
                    </span>
                    <span className="availability-board-unit-status">
                      {tone === "available"
                        ? t("Disponible", "Available")
                        : tone === "reserved"
                          ? t("Separado", "Reserved")
                          : tone === "sold"
                            ? t("Vendido", "Sold")
                            : t("Consultar", "Inquire")}
                    </span>
                  </>
                );
                const plan = tone === "available" ? unit.plan : undefined;
                return (
                  <li key={unit.name} className="availability-board-cell">
                    {plan ? (
                      <button
                        type="button"
                        className={`${className} availability-board-unit--link`}
                        title={t("Ver plano del piso", "View floor plan")}
                        onClick={() => showPlan(plan)}
                      >
                        {content}
                      </button>
                    ) : (
                      <div className={className}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
