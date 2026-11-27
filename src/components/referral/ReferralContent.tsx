"use client";

import { referralSteps, referralStepsEn } from "@/data/referral";
import { useLocalized, useT } from "@/i18n/LanguageProvider";
import type { ReferralStepIcon } from "@/types/referral";
import BenefitsCarousel from "./BenefitsCarousel";
import ReferralForm from "./ReferralForm";
import "./ReferralContent.module.css";

const stepIconPaths: Record<ReferralStepIcon, string> = {
  "user-plus":
    "M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9c0-3.6 3.1-6 7-6 1.3 0 2.5.3 3.5.8M18 14v6m-3-3h6",
  phone:
    "M6.6 3.5 9 3l1.5 4-2 1.5a11 11 0 0 0 7 7l1.5-2 4 1.5-.5 2.4A2 2 0 0 1 18.6 19 15.6 15.6 0 0 1 5 5.4a2 2 0 0 1 1.6-1.9ZM16 3v6m-3-3h6",
  gift: "M4 10h16v10H4V10Zm-1-4h18v4H3V6Zm9 0v14M12 6S10.5 2.5 8 3.2C6 3.8 7.2 6 9 6h3Zm0 0s1.5-3.5 4-2.8C18 3.8 16.8 6 15 6h-3Z",
};

function LineIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ReferralContent() {
  const t = useT();
  const steps = useLocalized(referralSteps, referralStepsEn);

  return (
    <main className="referral-page">
      <section className="referral-hero" aria-labelledby="referral-title">
        <div className="referral-hero-inner">
          <header className="referral-hero-heading">
            <h1 id="referral-title">{t("¡Aprovecha esta oportunidad!", "Seize this opportunity!")}</h1>
            <p>
              {t("Compártenos tus datos y te ayudaremos a", "Share your details and we will help you")}{" "}
              <strong>{t("dar el siguiente paso hacia tu nuevo hogar", "take the next step toward your new home")}</strong>
            </p>
          </header>

          <div className="referral-hero-layout" id="formulario-referido">
            <ol className="referral-steps" aria-label={t("Cómo funciona Refiere y Gana", "How Refer & Earn works")}>
              {steps.map((step) => (
                <li className="referral-step" key={step.number}>
                  <span className="referral-step-number" aria-hidden="true">
                    {step.number}
                  </span>
                  <div className="referral-step-body">
                    <span className="referral-step-icon">
                      <LineIcon path={stepIconPaths[step.icon]} />
                    </span>
                    <h2>
                      <span className="referral-sr-only">
                        {t("Paso", "Step")} {step.number}:{" "}
                      </span>
                      {step.title}
                    </h2>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="referral-form-card">
              <ReferralForm />
            </div>
          </div>
        </div>
      </section>

      <section className="referral-benefits" aria-labelledby="referral-benefits-title">
        <header className="referral-benefits-heading">
          <span>{t("Recompensas reales", "Real rewards")}</span>
          <h2 id="referral-benefits-title">{t("¿Por qué referir con CREAX?", "Why refer with CREAX?")}</h2>
          <p>
            {t(
              "Reconocemos la confianza que depositas en nosotros recomendándonos a tus familiares, amigos y conocidos.",
              "We value the trust you place in us by recommending us to your family, friends and acquaintances.",
            )}
          </p>
        </header>

        <BenefitsCarousel />
      </section>
    </main>
  );
}
