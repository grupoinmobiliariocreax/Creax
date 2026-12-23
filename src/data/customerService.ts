import type { Translation } from "@/i18n/LanguageProvider";

export type CustomerServiceIcon = "briefcase" | "gavel" | "book" | "message";
export type CustomerServiceTone = "support" | "legal" | "gold";

export interface CustomerServiceChannel {
  id: string;
  icon: CustomerServiceIcon;
  tone: CustomerServiceTone;
  eyebrow: string;
  title: string;
  description: string;
  features: string[];
  actionLabel: string;
  actionType: "email" | "whatsapp";
  requestSubject: string;
}

export const customerServiceEmail = "grupoinmobiliariocreax@gmail.com";

/** Número único de WhatsApp de CREAX (51 = Perú, sin símbolos). Todos los botones de WhatsApp usan este. */
export const creaxWhatsAppNumber = "51998459593";

/** Enlace de WhatsApp a CREAX con un mensaje listo. */
export function creaxWhatsAppLink(message?: string) {
  return `https://wa.me/${creaxWhatsAppNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

/** WhatsApp de ventas que se muestra bajo la disponibilidad de cada proyecto. */
export const salesWhatsApp = {
  number: creaxWhatsAppNumber,
  display: "998459593",
  manager: "Moisés Ramos Salazar",
};

export const customerServiceWhatsAppNumber = creaxWhatsAppNumber;

export const customerServiceChannels: CustomerServiceChannel[] = [
  {
    id: "post-venta",
    icon: "briefcase",
    tone: "support",
    eyebrow: "Soporte técnico",
    title: "Atención de Post Venta",
    description:
      "Reporte de incidencias, activación de pólizas y garantías de acabados, e inspecciones técnicas especializadas en tu departamento.",
    features: [
      "Garantía en redes e instalaciones",
      "Visitas de calibración de acabados",
      "Respuesta técnica en 48 horas",
    ],
    actionLabel: "Reportar Incidencia",
    actionType: "email",
    requestSubject: "Reporte de incidencia",
  },
  {
    id: "tramites",
    icon: "gavel",
    tone: "legal",
    eyebrow: "Área legal & entregas",
    title: "Gestión de Trámites y Minutas",
    description:
      "Acompañamiento personalizado en la firma de escrituras públicas, independización registral y protocolo oficial de entrega de llaves.",
    features: [
      "Coordinación con notarías y bancos",
      "Seguimiento de independización SUNARP",
      "Acta de entrega y recepción formal",
    ],
    actionLabel: "Consultar Estado",
    actionType: "email",
    requestSubject: "Consulta de estado de trámite",
  },
  {
    id: "manuales",
    icon: "book",
    tone: "gold",
    eyebrow: "Documentación técnica",
    title: "Manuales y Mantenimiento",
    description:
      "Guías completas de uso de equipamiento, planos as-built, recomendaciones para redes sanitarias y cuadro de cargas eléctricas.",
    features: [
      "Manual de uso por departamento (PDF)",
      "Protocolos de mantenimiento preventivo",
      "Normas de convivencia del edificio",
    ],
    actionLabel: "Solicitar Manual",
    actionType: "email",
    requestSubject: "Solicitud de manual",
  },
  {
    id: "whatsapp",
    icon: "message",
    tone: "gold",
    eyebrow: "Atención rápida",
    title: "Canal WhatsApp & Asesor",
    description:
      "Asesoría directa y resolución de dudas en tiempo real con nuestros ejecutivos especializados de atención al cliente.",
    features: [
      "Asignación de ejecutivo dedicado",
      "Atención Lunes a Sábado",
      "Seguimiento de tickets en línea",
    ],
    actionLabel: "Abrir WhatsApp",
    actionType: "whatsapp",
    requestSubject: "Atención al cliente",
  },
];

export const customerServiceChannelsEn: Translation<CustomerServiceChannel[]> = [
  {
    eyebrow: "Technical support",
    title: "After-Sales Service",
    description:
      "Incident reports, activation of finish policies and warranties, and specialized technical inspections of your apartment.",
    features: [
      "Warranty on networks and installations",
      "Finish calibration visits",
      "Technical response within 48 hours",
    ],
    actionLabel: "Report an Issue",
    requestSubject: "Issue report",
  },
  {
    eyebrow: "Legal & handovers",
    title: "Procedures and Contracts",
    description:
      "Personalized support for signing public deeds, property registration and the official key handover protocol.",
    features: [
      "Coordination with notaries and banks",
      "SUNARP registration follow-up",
      "Formal handover and acceptance record",
    ],
    actionLabel: "Check Status",
    requestSubject: "Procedure status inquiry",
  },
  {
    eyebrow: "Technical documentation",
    title: "Manuals and Maintenance",
    description:
      "Complete equipment user guides, as-built plans, recommendations for plumbing networks and electrical load charts.",
    features: [
      "User manual per apartment (PDF)",
      "Preventive maintenance protocols",
      "Building house rules",
    ],
    actionLabel: "Request Manual",
    requestSubject: "Manual request",
  },
  {
    eyebrow: "Fast support",
    title: "WhatsApp & Advisor Channel",
    description:
      "Direct advice and real-time answers from our specialized customer service executives.",
    features: [
      "Dedicated executive assigned",
      "Service Monday to Saturday",
      "Online ticket tracking",
    ],
    actionLabel: "Open WhatsApp",
    requestSubject: "Customer support",
  },
];
