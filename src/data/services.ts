import type { Translation } from "@/i18n/LanguageProvider";

export interface CompanyValue {
  title: string;
  description: string;
  promise: string;
  icon: "commitment" | "innovation" | "ethics" | "security";
}

export interface CompletedProject {
  name: string;
  location: string;
  year: string;
  status: string;
  detail: string;
  highlight: string;
  image?: string;
  imageAlt?: string;
}

export const companyValues: CompanyValue[] = [
  {
    title: "Compromiso",
    description:
      "Dedicación constante en cada etapa del proyecto para asegurar la máxima calidad y una entrega oportuna.",
    promise: "",
    icon: "commitment",
  },
  {
    title: "Innovación",
    description:
      "Diseño de vanguardia, innovación sostenible y tecnología aplicada en cada metro cuadrado.",
    promise: "",
    icon: "innovation",
  },
  {
    title: "Ética",
    description:
      "Transparencia en cada proceso de compra, asesoría financiera honesta y confianza legal respaldada.",
    promise: "",
    icon: "ethics",
  },
  {
    title: "Seguridad",
    description:
      "Estructuras antisísmicas certificadas, auditorías permanentes de obra y máxima protección para tu inversión.",
    promise: "",
    icon: "security",
  },
];

export const completedProjects: CompletedProject[] = [
  {
    name: "Prime Tower",
    location: "Jean Octavio Alva Leon · Cajamarca",
    year: "2027",
    status: "En construcción",
    detail: "21 departamentos de 70 m²",
    highlight: "Entrega Diciembre 2027",
    image: "/images/prime_tower_cajamarca.jpeg",
    imageAlt: "Edificio residencial Prime Tower",
  },
  {
    name: "Eterna Primavera",
    location: "Las Torrecitas · Cajamarca",
    year: "2026",
    status: "Etapa Final",
    detail: "Exclusivo San Isidro",
    highlight: "En Etapa Final de Construcción",
    image: "/images/eterna_primavera/eterna_primavera_card.jpeg",
    imageAlt: "Edificio residencial Eterna Primavera",
  },
  {
    name: "Yurimaguas River",
    location: "Jr. Yurimaguas 370 · Cajamarca",
    year: "2027",
    status: "En construcción",
    detail: "Minidepartamentos",
    highlight: "Entrega Agosto 2027",
    image: "/images/yurimaguas_riber.jpeg",
    imageAlt: "Edificio residencial Yurimaguas River",
  },
  {
    name: "Aura Signature",
    location: "Cajamarca",
    year: "2026",
    status: "En construcción",
    detail: "Residencias contemporáneas",
    highlight: "Proyecto CREAX",
    image: "/images/aura_asignature_cajamarca.jpeg",
    imageAlt: "Edificio residencial Aura Signature",
  },
];

export const companyValuesEn: Translation<CompanyValue[]> = [
  {
    title: "Commitment",
    description:
      "Constant dedication at every stage of the project to ensure the highest quality and on-time delivery.",
  },
  {
    title: "Innovation",
    description:
      "Cutting-edge design, sustainable innovation and technology applied to every square meter.",
  },
  {
    title: "Ethics",
    description:
      "Transparency in every purchase process, honest financial advice and backed legal confidence.",
  },
  {
    title: "Safety",
    description:
      "Certified earthquake-resistant structures, ongoing construction audits and maximum protection for your investment.",
  },
];

export const completedProjectsEn: Translation<CompletedProject[]> = [
  {
    status: "Under construction",
    detail: "21 apartments of 70 m²",
    highlight: "Delivery December 2027",
    imageAlt: "Prime Tower residential building",
  },
  {
    status: "Final Stage",
    detail: "Exclusive San Isidro",
    highlight: "In the Final Stage of Construction",
    imageAlt: "Eterna Primavera residential building",
  },
  {
    status: "Under construction",
    detail: "Mini-apartments",
    highlight: "Delivery August 2027",
    imageAlt: "Yurimaguas River residential building",
  },
  {
    status: "Under construction",
    detail: "Contemporary residences",
    highlight: "CREAX project",
    imageAlt: "Aura Signature residential building",
  },
];
