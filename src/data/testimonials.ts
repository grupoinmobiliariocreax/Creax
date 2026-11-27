import type { Translation } from "@/i18n/LanguageProvider";
import type { Testimonial } from "@/types/testimonial";

export const testimonials: Testimonial[] = [
  {
    name: "Carlos & Andrea Mendoza",
    role: "Propietarios en Capulí - Surquillo",
    quote:
      "La entrega fue puntual y los acabados del departamento superaron nuestras expectativas. El proceso de financiamiento fue transparente desde el primer día.",
    videoId: "d2Xc0AjZvX8",
    videoTitle: "Testimonio sobre la entrega en Capulí",
    videoLabel: "Entrega Capulí",
  },
  {
    name: "Valeria Arámbulo",
    role: "Inversionista en Panorama",
    quote:
      "Compré en preventa para alquilar por Airbnb. La plusvalía ha sido excelente y el equipo de postventa siempre estuvo atento a cada detalle de personalización.",
    videoId: "0wGcQyEmEos",
    videoTitle: "Testimonio de inversión en Panorama",
    videoLabel: "Inversión segura",
  },
  {
    name: "Familia Quispe Rivas",
    role: "Propietarios en Altos de Rivera",
    quote:
      "Las áreas comunes son de primer nivel. Mis hijos disfrutan la piscina y la zona de parrillas todos los fines de semana. CREAX cumplió con cada promesa.",
    videoId: "o8Dm7F9xX0I",
    videoTitle: "Testimonio sobre las áreas comunes de Altos de Rivera",
    videoLabel: "Áreas comunes",
  },
];

export const testimonialsEn: Translation<Testimonial[]> = [
  {
    role: "Homeowners in Capulí - Surquillo",
    quote:
      "The handover was on time and the apartment finishes exceeded our expectations. The financing process was transparent from day one.",
    videoTitle: "Testimonial about the handover at Capulí",
    videoLabel: "Capulí handover",
  },
  {
    role: "Investor in Panorama",
    quote:
      "I bought during pre-sale to rent on Airbnb. The appreciation has been excellent and the after-sales team was always attentive to every customization detail.",
    videoTitle: "Investment testimonial at Panorama",
    videoLabel: "Safe investment",
  },
  {
    name: "Quispe Rivas Family",
    role: "Homeowners in Altos de Rivera",
    quote:
      "The common areas are top-notch. My kids enjoy the pool and the BBQ area every weekend. CREAX kept every promise.",
    videoTitle: "Testimonial about the common areas at Altos de Rivera",
    videoLabel: "Common areas",
  },
];
