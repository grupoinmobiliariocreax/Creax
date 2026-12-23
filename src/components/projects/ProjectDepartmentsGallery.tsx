"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocalized, useT, type Translation } from "@/i18n/LanguageProvider";
import type { ProjectGalleryImage } from "@/types/project";
import "./ProjectDepartmentsGallery.module.css";

const departmentImages = [
  {
    src: "/images/interior_3.jpeg",
    name: "Sala Familiar",
    alt: "Sala familiar de un departamento",
  },
  {
    src: "/images/interior_1.jpeg",
    name: "Depa 01",
    alt: "Interior del departamento 01",
  },
  {
    src: "/images/interior_3.jpeg",
    name: "Depa 02",
    alt: "Interior del departamento 02",
  },
  {
    src: "/images/garaje.jpeg",
    name: "Garaje",
    alt: "Garaje del edificio",
  },
  {
    src: "/images/interior.jpeg",
    name: "Interior",
    alt: "Interior de un departamento",
  },
];

const departmentImagesEn: Translation<typeof departmentImages> = [
  { name: "Family Room", alt: "Family room of an apartment" },
  { name: "Apt 01", alt: "Interior of apartment 01" },
  { name: "Apt 02", alt: "Interior of apartment 02" },
  { name: "Garage", alt: "Building garage" },
  { name: "Interior", alt: "Interior of an apartment" },
];

/**
 * Galería de fotos. Si el proyecto tiene fotos propias (`images`) se usan; si no, la galería general.
 * Si tiene recorrido virtual (`tour`), se muestra el recorrido 3D en lugar de las fotos.
 */
export default function ProjectDepartmentsGallery({
  images: projectImages,
  tour,
  tourCover,
}: {
  images?: ProjectGalleryImage[];
  tour?: string;
  /** Imagen de portada del recorrido antes de abrirlo. */
  tourCover?: string;
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  // El recorrido solo se carga al pulsar "Recorrido Virtual": así la rueda del mouse sigue bajando la página.
  const [tourOpen, setTourOpen] = useState(false);
  const t = useT();
  const generalImages = useLocalized(departmentImages, departmentImagesEn);
  const images = projectImages?.length ? projectImages : generalImages;
  const activeImage = images[selectedImage];

  function showPreviousImage() {
    setSelectedImage((current) =>
      current === 0 ? images.length - 1 : current - 1,
    );
  }

  function showNextImage() {
    setSelectedImage((current) =>
      current === images.length - 1 ? 0 : current + 1,
    );
  }

  return (
    <section
      className="project-departments-section"
      aria-labelledby="project-departments-title"
    >
      <header className="project-departments-header">
        <div className="project-departments-heading">
          <span className="project-departments-eyebrow">
            {t("Recorrido Virtual", "Virtual Tour")}
          </span>
          <h2 id="project-departments-title">
            {t("Conoce nuestro Proyecto", "Discover our apartments")}
          </h2>
          <p>
            {t(
              "Espacios de distinción arquitectónica concebidos para un estilo de vida superior, combinando acabados nobles, confort absoluto y vanguardia.",
              "Architecturally distinguished spaces conceived for a superior lifestyle, combining fine finishes, absolute comfort and innovation.",
            )}
          </p>
        </div>

        {!tour && (
          <div className="project-departments-controls">
            <button
              type="button"
              aria-label={t("Ver imagen anterior", "Previous image")}
              onClick={showPreviousImage}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M19 12H5m0 0 7 7m-7-7 7-7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label={t("Ver imagen siguiente", "Next image")}
              onClick={showNextImage}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12h14m0 0-7-7m7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        )}
      </header>

      {tour ? (
        <div
          className={`project-departments-tour${tourOpen ? " project-departments-tour--open" : ""}`}
        >
          {!tourOpen ? (
            <button
              type="button"
              className="project-departments-tour-cover"
              style={
                tourCover
                  ? { backgroundImage: `url("${tourCover}")` }
                  : undefined
              }
              onClick={() => setTourOpen(true)}
            >
              <span className="project-departments-tour-cta">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M8 5.5v13l10-6.5-10-6.5Z" fill="currentColor" />
                </svg>
                {t("Recorrido Virtual", "Virtual Tour")}
              </span>
              <span className="project-departments-tour-hint">
                {t("Explora el edificio en 3D", "Explore the building in 3D")}
              </span>
            </button>
          ) : (
            <>
              <iframe
                src={tour}
                title={t(
                  "Recorrido virtual 3D del proyecto",
                  "3D virtual tour of the project",
                )}

                allow="fullscreen"
                allowFullScreen
                sandbox="allow-scripts"
              />
              <a
                className="project-departments-tour-open"
                href={tour}
                target="_blank"
                rel="noreferrer"
              >
                {t("Ver en pantalla completa", "Open full screen")}{" "}
                <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                className="project-departments-tour-close"
                onClick={() => setTourOpen(false)}
              >
                {t("Cerrar recorrido", "Close tour")}{" "}
                <span aria-hidden="true">✕</span>
              </button>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="project-departments-feature">
            <div
              className="project-departments-feature-backdrop"
              style={{ backgroundImage: `url("${activeImage.src}")` }}
              aria-hidden="true"
            />
            <Image
              key={activeImage.src + activeImage.name}
              className={
                selectedImage > 2
                  ? "project-departments-feature-image project-departments-feature-image--portrait"
                  : "project-departments-feature-image"
              }
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              priority={selectedImage === 0}
              sizes="(max-width: 760px) 100vw, 1120px"
            />
            <div className="project-departments-feature-shade" />
            <div className="project-departments-feature-caption">
              <span>{t("Equipamiento exclusivo", "Exclusive amenities")}</span>
              <h3>{activeImage.name}</h3>
            </div>
          </div>

          <div
            className="project-departments-thumbnails"
            aria-label={t("Más imágenes", "More images")}
            style={{ "--thumb-count": images.length } as React.CSSProperties}
          >
            {images.map((image, index) => (
              <button
                className={`project-departments-thumbnail${selectedImage === index ? " project-departments-thumbnail--active" : ""}`}
                type="button"
                key={image.src + index}
                aria-label={t(`Mostrar ${image.name}`, `Show ${image.name}`)}
                aria-pressed={selectedImage === index}
                onClick={() => setSelectedImage(index)}
              >
                <span className="project-departments-thumbnail-image">
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="(max-width: 760px) 30vw, 180px"
                  />
                  <span className="project-departments-thumbnail-name">
                    {image.name}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
