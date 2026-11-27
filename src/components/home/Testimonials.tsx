"use client";

import { testimonials, testimonialsEn } from "@/data/testimonials";
import { useLocalized, useT } from "@/i18n/LanguageProvider";
import "./Testimonials.module.css";

export default function Testimonials() {
  const t = useT();
  const items = useLocalized(testimonials, testimonialsEn);

  return (
    <section className="testimonials-section" aria-labelledby="testimonials-title">
      <div className="testimonials-container">
        <header className="testimonials-heading">
          <p className="testimonials-eyebrow">{t("Confianza comprobada", "Proven trust")}</p>
          <h2 id="testimonials-title">{t("Experiencias CREAX", "CREAX Experiences")}</h2>
          <p>
            {t(
              "Testimonios de quienes ya confiaron en nosotros y hoy disfrutan de su nuevo hogar.",
              "Testimonials from those who already trusted us and now enjoy their new home.",
            )}
          </p>
        </header>

        <div className="testimonials-grid">
          {items.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.videoId}>
              <div className="testimonial-video">
                <iframe
                  src={`https://www.youtube.com/embed/${testimonial.videoId}?rel=0`}
                  title={testimonial.videoTitle}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
                <span className="testimonial-video-label">{testimonial.videoLabel}</span>
                <a
                  className="testimonial-video-fallback"
                  href={`https://www.youtube.com/watch?v=${testimonial.videoId}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t(
                    `Abrir video en YouTube: ${testimonial.videoTitle}`,
                    `Open video on YouTube: ${testimonial.videoTitle}`,
                  )}
                >
                  {t("Abrir en YouTube ↗", "Open on YouTube ↗")}
                </a>
              </div>

              <div className="testimonial-content">
                <blockquote>“{testimonial.quote}”</blockquote>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
