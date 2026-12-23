"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useT } from "@/i18n/LanguageProvider";
import { showFloorPlanEvent, type ProjectFloorPlan, type ProjectUnitPlanLink } from "@/types/project";
import "./ProjectUnitSelector.module.css";
import "./ProjectFloorPlans.module.css";

/**
 * Planos por nivel de un proyecto: botones de nivel (1, 2, ... Azotea) y de departamento (A / B).
 * Usa el mismo diseño que el selector de ambientes general.
 */
export default function ProjectFloorPlans({ plans }: { plans: ProjectFloorPlan[] }) {
  const t = useT();
  const [levelIndex, setLevelIndex] = useState(0);
  const [selectedUnit, setSelectedUnit] = useState(plans[0]?.units[0] ?? "");
  const sectionRef = useRef<HTMLElement>(null);

  // Clic en una unidad del tablero de disponibilidad: abre su piso y baja hasta el plano.
  useEffect(() => {
    const handleShowPlan = (event: Event) => {
      const { level, option } = (event as CustomEvent<ProjectUnitPlanLink>).detail;
      const index = plans.findIndex((item) => item.label === level);
      if (index < 0) return;
      setLevelIndex(index);
      if (option) setSelectedUnit(option);
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener(showFloorPlanEvent, handleShowPlan);
    return () => window.removeEventListener(showFloorPlanEvent, handleShowPlan);
  }, [plans]);

  const plan = plans[levelIndex] ?? plans[0];
  if (!plan) return null;

  const hasUnits = plan.units.length > 0;
  const unit = hasUnits ? (plan.units.includes(selectedUnit) ? selectedUnit : plan.units[0]) : "";
  /** Las letras (A, B) son departamentos; otros nombres (Azotea) son áreas del nivel. */
  const isApartment = (item: string) => /^([A-Z]|\d{1,2})$/.test(item);
  const apartmentCount = plan.units.filter(isApartment).length;

  return (
    <section ref={sectionRef} className="project-unit-selector-section floor-plans-section" aria-labelledby="floor-plans-title">
      <header className="project-unit-selector-header">
        <h2 id="floor-plans-title">
          {t("Selecciona el ", "Select the ")}
          <span>{t("nivel", "level")}</span>
        </h2>
        <p>
          {t(
            "Recorre los planos de cada piso y elige tu departamento.",
            "Browse the plans of each floor and choose your apartment.",
          )}
        </p>

        <div className="project-unit-selector-controls floor-plans-controls">
          {hasUnits && (
            <div className="project-unit-selector-blocks" aria-label={t("Seleccionar departamento", "Select apartment")}>
              {plan.units.map((item) => (
                <button
                  className={`project-unit-selector-block${unit === item ? " project-unit-selector-block--active" : ""}`}
                  type="button"
                  key={item}
                  aria-pressed={unit === item}
                  onClick={() => setSelectedUnit(item)}
                >
                  {isApartment(item) ? `${t("Depto", "Apt")} ${item}` : item}
                </button>
              ))}
            </div>
          )}

          <div className="project-unit-selector-units floor-plans-levels" aria-label={t("Seleccionar nivel", "Select level")}>
            {plans.map((item, index) => (
              <button
                className={`project-unit-selector-unit${index === levelIndex ? " project-unit-selector-unit--active" : ""}${/^\d+$/.test(item.label) ? "" : " floor-plans-level--wide"}`}
                type="button"
                key={item.image}
                aria-label={item.name}
                aria-pressed={index === levelIndex}
                onClick={() => setLevelIndex(index)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <article className="project-unit-selector-card">
        <header className="project-unit-selector-card-header">
          <span className="project-unit-selector-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M4 5h16v14H4V5Zm8 0v6m0 3v5m-8-8h5m3 0h8"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="project-unit-selector-details">
            <h3>
              {!hasUnits
                ? plan.name
                : isApartment(unit)
                  ? `${t("Departamento", "Apartment")} ${plan.label}${unit} · ${plan.name}`
                  : `${unit} · ${plan.name}`}
            </h3>
            <p>
              {hasUnits
                ? isApartment(unit)
                  ? t(
                      `Piso ${plan.label} · Departamento ${unit} · Plano referencial`,
                      `Floor ${plan.label} · Apartment ${unit} · Reference plan`,
                    )
                  : t(`Piso ${plan.label} · ${unit} · Plano referencial`, `Floor ${plan.label} · ${unit} · Reference plan`)
                :t("Áreas comunes · Plano referencial", "Common areas · Reference plan")}
            </p>
          </div>
        </header>

        <div className={`project-unit-selector-plan floor-plans-image${plan.hasLogo ? " floor-plans-image--wide" : ""}`}>
          <Image
            src={plan.image}
            alt={t(`Plano del ${plan.name.toLowerCase()}`, `${plan.name} plan`)}
            fill
            sizes="(max-width: 760px) 100vw, 1400px"
          />
          {/* Oscurece los departamentos que no están elegidos. */}
          {plan.unitAreas &&
            Object.entries(plan.unitAreas).map(([key, area]) => (
              <span
                key={key}
                className={`floor-plans-unit-shade${key === unit ? " floor-plans-unit-shade--active" : ""}`}
                style={
                  "polygon" in area
                    ? { inset: 0, clipPath: `polygon(${area.polygon.map(([x, y]) => `${x}% ${y}%`).join(", ")})` }
                    : { left: `${area.left}%`, top: `${area.top}%`, width: `${area.width}%`, height: `${area.height}%` }
                }
                aria-hidden="true"
              />
            ))}
          {/* Tarjeta con el logo de CREAX sobre el título del plano (si la imagen no lo trae). */}
          {!plan.hasLogo && (
            <span className="floor-plans-brand">
              <span className="floor-plans-brand-logo">
                <Image src="/images/logo_creax_tranparente.png" alt="CREAX Grupo Inmobiliario" fill sizes="360px" />
              </span>
            </span>
          )}
        </div>

        <footer className="project-unit-selector-summary">
          <div>
            <span>{t("Nivel", "Level")}</span>
            <strong>{plan.name}</strong>
          </div>
          <div>
            <span>{t("Departamento", "Apartment")}</span>
            <strong>{isApartment(unit) ? unit : "—"}</strong>
          </div>
          <div>
            <span>{t("Departamentos en el nivel", "Apartments on this level")}</span>
            <strong>{apartmentCount || "—"}</strong>
          </div>
        </footer>
      </article>
    </section>
  );
}
