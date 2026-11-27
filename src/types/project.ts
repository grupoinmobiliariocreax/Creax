export interface ProjectUnit {
  name: string;
  details: string;
  status: "Disponible" | "Vendido" | "Pre-vendidos";
}

export interface ProjectUnitFloor {
  floor: string;
  units: ProjectUnit[];
}

export type ProjectAmenityIcon = "water" | "elevator" | "parking" | "terrace";

export interface ProjectAmenity {
  icon: ProjectAmenityIcon;
  label: string;
}

export interface ProjectDetails {
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  simulated?: boolean;
  delivery?: string;
  constructionStage?: string;
  totalUnits?: string;
  currentStatus?: string;
  availableUnits?: number;
  soldOrReservedUnits?: number;
  floors?: ProjectUnitFloor[];
  /** Dirección completa para la tarjeta de resumen (si difiere de la dirección corta del proyecto). */
  address?: string;
  /** Etiqueta de la esquina de la tarjeta de resumen (por ejemplo "Vigente"). */
  badge?: string;
  /** Datos sobre la franja azul de la foto (por defecto: Etapa y Total unidades). */
  photoCaption?: { label: string; value: string }[];
  /** Características con icono (Agua, Ascensor, Cocheras...). */
  amenities?: ProjectAmenity[];
  /** Nota de la empresa bajo las características. */
  companyNote?: { title: string; text: string };
  /** Ruta del brochure en /public (si existe se muestra el botón de descarga). */
  brochure?: string;
}

/** Foto de la galería "Conoce nuestros departamentos". */
export interface ProjectGalleryImage {
  src: string;
  name: string;
  alt: string;
}

export interface Project {
  slug: string;
  name: string;
  status: string;
  city: string;
  address: string;
  image: string;
  imageAlt: string;
  cardImage: string;
  area: string;
  areaLabel?: string;
  startingPrice: string;
  details?: ProjectDetails;
  /** Fotos propias para la galería; sin ellas se usa la galería general. */
  gallery?: ProjectGalleryImage[];
}
