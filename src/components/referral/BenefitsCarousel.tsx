"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { referralBenefits, referralBenefitsEn } from "@/data/referral";
import { useLocalized, useT } from "@/i18n/LanguageProvider";
import type { ReferralBenefitIcon } from "@/types/referral";
import "./BenefitsCarousel.module.css";

/** Foto, subtítulo y etiqueta de cada beneficio. Las fotos están en /public/images. */
const benefitMedia: Record<ReferralBenefitIcon, { image: string; tag: [string, string]; subtitle: [string, string] }> = {
  money: {
    image: "/images/pasa_la_voz_y_gana.jpg",
    tag: ["Bono", "Bonus"],
    subtitle: ["Por cada venta concretada", "For every closed sale"],
  },
  people: {
    image: "/images/sin_limite_de_referidos.png",
    tag: ["Sin límites", "Unlimited"],
    subtitle: ["Refiere a quien quieras", "Refer anyone you like"],
  },
  shield: {
    image: "/images/asesoria_integral.png",
    tag: ["Te acompañamos", "We guide you"],
    subtitle: ["Asesoría en todo el proceso", "Support at every step"],
  },
};

const iconPaths: Record<Exclude<ReferralBenefitIcon, "money">, string> = {
  people:
    "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 8c0-3 2.7-5 6-5s6 2 6 5M16 5.2a3 3 0 0 1 0 5.6M18 14.3c1.8.7 3 2.4 3 4.7",
  shield: "M12 3 5 6v5c0 4.4 3 8.4 7 10 4-1.6 7-5.6 7-10V6l-7-3Zm-3 9 2 2 4-4",
};

const autoplayMs = 6000;

export default function BenefitsCarousel() {
  const t = useT();
  const benefits = useLocalized(referralBenefits, referralBenefitsEn);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const total = benefits.length;

  const go = (direction: -1 | 1) => setActive((current) => (current + direction + total) % total);

  // Avance automático (se detiene al pasar el puntero o enfocar, y si el usuario prefiere menos movimiento)
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % total), autoplayMs);
    return () => window.clearInterval(timer);
  }, [paused, total, active]);

  return (
    <div
      className="benefit-carousel"
      role="region"
      aria-roledescription={t("carrusel", "carousel")}
      aria-label={t("Beneficios de referir", "Referral benefits")}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const delta = event.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
        touchStart.current = null;
      }}
    >
      <div className="benefit-stage">
        {benefits.map((benefit, index) => {
          const offset = (index - active + total) % total;
          const position = offset === 0 ? "is-active" : offset === 1 ? "is-next" : "is-prev";
          const media = benefitMedia[benefit.icon];
          const isActive = offset === 0;

          return (
            <article
              className={`benefit-slide ${position}`}
              key={benefit.icon}
              aria-hidden={!isActive}
              aria-roledescription={t("diapositiva", "slide")}
              aria-label={`${index + 1} / ${total}`}
              onClick={isActive ? undefined : () => setActive(index)}
            >
              <div className="benefit-media">
                <Image src={media.image} alt="" fill sizes="(max-width: 760px) 86vw, 560px" />
                <span className="benefit-tag">{t(...media.tag)}</span>
                <span className={`benefit-icon benefit-icon--${benefit.icon}`} aria-hidden="true">
                  {benefit.icon === "money" ? (
                    "S/"
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d={iconPaths[benefit.icon]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
              </div>
              <div className="benefit-body">
                <h3>{benefit.title}</h3>
                <strong>{t(...media.subtitle)}</strong>
                <p>{benefit.description}</p>
                <a className="benefit-cta" href="#formulario-referido" tabIndex={isActive ? undefined : -1}>
                  {t("Referir ahora", "Refer now")}
                </a>
              </div>
            </article>
          );
        })}

        <button type="button" className="benefit-arrow benefit-arrow--prev" aria-label={t("Beneficio anterior", "Previous benefit")} onClick={() => go(-1)}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m15 5-7 7 7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" className="benefit-arrow benefit-arrow--next" aria-label={t("Beneficio siguiente", "Next benefit")} onClick={() => go(1)}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="benefit-dots">
        {benefits.map((benefit, index) => (
          <button
            type="button"
            key={benefit.icon}
            className={index === active ? "is-active" : undefined}
            aria-label={`${t("Ir al beneficio", "Go to benefit")} ${index + 1}`}
            aria-current={index === active}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}
