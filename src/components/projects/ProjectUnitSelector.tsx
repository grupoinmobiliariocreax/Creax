"use client";

import Image from "next/image";
import { useState } from "react";
import { useT } from "@/i18n/LanguageProvider";
import "./ProjectUnitSelector.module.css";

const blockNames = ["A", "B"] as const;
const unitCount = 10;
const visibleUnitCount = 3;

export default function ProjectUnitSelector() {
  const [selectedBlock, setSelectedBlock] = useState<(typeof blockNames)[number]>(
    "B",
  );
  const [selectedUnit, setSelectedUnit] = useState(1);
  const t = useT();
  const unitNumber = String(selectedUnit).padStart(2, "0");

  const firstVisibleUnit = Math.min(
    Math.max(1, selectedUnit - 1),
    unitCount - visibleUnitCount + 1,
  );
  const visibleUnits = Array.from(
    { length: visibleUnitCount },
    (_, index) => firstVisibleUnit + index,
  );

  return (
    <section
      className="project-unit-selector-section"
      aria-labelledby="unit-selector-title"
    >
      <header className="project-unit-selector-header">
        <h2 id="unit-selector-title">
          {t("Selecciona números de ", "Select number of ")}
          <span>{t("ambientes", "rooms")}</span>
        </h2>
        <p>
          {t(
            "Encuentra la tipología ideal según tus necesidades de espacio, estilo de vida y presupuesto.",
            "Find the ideal layout for your space, lifestyle and budget needs.",
          )}
        </p>

        <div className="project-unit-selector-controls">
          <div
            className="project-unit-selector-blocks"
            aria-label={t("Seleccionar bloque", "Select block")}
          >
            {blockNames.map((block) => (
              <button
                className={`project-unit-selector-block${selectedBlock === block ? " project-unit-selector-block--active" : ""}`}
                type="button"
                key={block}
                aria-pressed={selectedBlock === block}
                onClick={() => setSelectedBlock(block)}
              >
                {t("Bloque", "Block")} {block}
              </button>
            ))}
          </div>

          <div
            className="project-unit-selector-units"
            aria-label={t("Seleccionar departamento", "Select apartment")}
          >
            {visibleUnits.map((unit) => (
              <button
                className={`project-unit-selector-unit${selectedUnit === unit ? " project-unit-selector-unit--active" : ""}`}
                type="button"
                key={unit}
                aria-label={t(
                  `Departamento ${unit} del bloque ${selectedBlock}`,
                  `Apartment ${unit} in block ${selectedBlock}`,
                )}
                aria-pressed={selectedUnit === unit}
                onClick={() => setSelectedUnit(unit)}
              >
                {unit}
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
                d="M12 4.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM12 9v5m0-3-3 2m3-2 3 2m-3 1-3 6m3-6 3 6"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="project-unit-selector-details">
            <h3>
              {t("Departamento", "Apartment")} {unitNumber} · {t("Monoambiente", "Studio")} · 23.53 m²
            </h3>
            <p>{t("Pisos del 2 al 20 · Orientación exterior", "Floors 2 to 20 · Exterior facing")}</p>
          </div>
          <span className="project-unit-selector-status">{t("Disponible", "Available")}</span>
        </header>

        <div className="project-unit-selector-plan">
          <Image
            src="/images/interior_6.jpeg"
            alt={t(
              `Plano referencial del departamento ${unitNumber} del bloque ${selectedBlock}`,
              `Reference floor plan of apartment ${unitNumber} in block ${selectedBlock}`,
            )}
            fill
            sizes="(max-width: 760px) 100vw, 1100px"
          />
          <span className="project-unit-selector-plan-caption">
            {t("Escala técnica 1:50 referencial", "Reference technical scale 1:50")}
          </span>
        </div>

        <footer className="project-unit-selector-summary">
          <div>
            <span>{t("Área total", "Total area")}</span>
            <strong>23.53 m²</strong>
          </div>
          <div>
            <span>{t("Área techada", "Built area")}</span>
            <strong>23.53 m²</strong>
          </div>
          <div>
            <span>{t("Ambiente", "Rooms")}</span>
            <strong>{t("1 habitación", "1 bedroom")}</strong>
          </div>
        </footer>
      </article>
    </section>
  );
}
