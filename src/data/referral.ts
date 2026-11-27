import type { Translation } from "@/i18n/LanguageProvider";
import type { ReferralBenefit, ReferralStep } from "@/types/referral";

export const referralEndpoint =
  "https://script.google.com/macros/s/AKfycbyOwHKzetqVJfgCiIbuVL-BYOgSfv_aDdBM3yycyRMTBebCq4lN33iQ08Sds1e1YZm_/exec";

export const referralSteps: ReferralStep[] = [
  {
    number: 1,
    title: "Registra tu referido",
    description:
      "Registra a una persona interesada en comprar un departamento en CREAX Grupo Inmobiliario.",
    icon: "user-plus",
  },
  {
    number: 2,
    title: "Nosotros lo contactamos",
    description:
      "Nosotros la asesoramos durante todo el proceso y, cuando concrete su compra, podrás acceder a tu beneficio.",
    icon: "phone",
  },
  {
    number: 3,
    title: "Recibe tu beneficio",
    description:
      "Si tu referido compra un DEPA en uno de nuestros proyectos, nos contactaremos contigo para coordinar tu bono de agradecimiento.",
    icon: "gift",
  },
];

export const referralBenefits: ReferralBenefit[] = [
  {
    title: "Gana hasta S/ 2,000",
    description:
      "Por cada referido que concrete la firma de su contrato de compraventa en cualquiera de nuestros proyectos residenciales.",
    icon: "money",
  },
  {
    title: "Sin límite de referidos",
    description:
      "Puedes recomendar a todas las personas que desees. Entre más amigos o familiares compren, mayores serán tus beneficios acumulados.",
    icon: "people",
  },
  {
    title: "Asesoría Integral",
    description:
      "Nosotros nos encargamos de contactarlo cordialmente, resolver todas sus dudas y guiarlo financieramente en todo el proceso.",
    icon: "shield",
  },
];

/** Distritos de la provincia de Cajamarca, donde se ubican los proyectos. */
export const referralDistricts = [
  "Cajamarca",
  "Los Baños del Inca",
  "Asunción",
  "Chetilla",
  "Cospán",
  "Encañada",
  "Jesús",
  "Llacanora",
  "Magdalena",
  "Matara",
  "Namora",
  "San Juan",
  "Otro",
];

export const referralStepsEn: Translation<ReferralStep[]> = [
  {
    title: "Register your referral",
    description: "Register someone interested in buying an apartment with CREAX Real Estate Group.",
  },
  {
    title: "We contact them",
    description:
      "We advise them throughout the process and, once they complete their purchase, you can claim your reward.",
  },
  {
    title: "Get your reward",
    description:
      "If your referral buys an apartment in one of our projects, we will contact you to arrange your thank-you bonus.",
  },
];

export const referralBenefitsEn: Translation<ReferralBenefit[]> = [
  {
    title: "Earn up to S/ 2,000",
    description:
      "For every referral who signs their purchase agreement in any of our residential projects.",
  },
  {
    title: "Unlimited referrals",
    description:
      "You can recommend as many people as you like. The more friends or family who buy, the greater your accumulated rewards.",
  },
  {
    title: "Comprehensive Advice",
    description:
      "We take care of contacting them kindly, answering all their questions and guiding them financially throughout the process.",
  },
];
