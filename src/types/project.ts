export interface ProjectUnit {
  /** Nombre de la unidad, por ejemplo "Depa 901" o "Cochera 1". */
  name: string;
  /** Metraje opcional, por ejemplo "77 m²". */
  area?: string;
  /** Sin estado (por ejemplo la azotea) se muestra como "Consultar" y no entra en los contadores. */
  status?: "Disponible" | "Separado" | "Vendido";
  /** Plano al que lleva el clic (solo unidades disponibles): nivel del botón ("9") y opción ("A", "B", "Azotea"). */
  plan?: ProjectUnitPlanLink;
}

export interface ProjectUnitPlanLink {
  level: string;
  option?: string;
}

/** Evento que envía el tablero de disponibilidad para abrir un plano en ProjectFloorPlans. */
export const showFloorPlanEvent = "creax:show-floor-plan";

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
  /** Disponibilidad por piso; sin ella se usa la tabla general (defaultUnitAvailability). */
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

/** Plano de un nivel del edificio (sección "Selecciona el nivel"). */
export interface ProjectFloorPlan {
  /** Texto del botón, por ejemplo "1" o "Azotea". */
  label: string;
  /** Nombre del nivel, por ejemplo "Primer nivel". */
  name: string;
  image: string;
  /** Opciones del nivel: letras para departamentos (["A", "B"]) u otro nombre para áreas como "Azotea". */
  units: string[];
  /** true si la imagen ya trae el logo de CREAX (no se pone la tarjeta del logo encima). */
  hasLogo?: boolean;
  /** Zona de cada departamento en la imagen (en % del ancho/alto), para oscurecer los no elegidos. */
  unitAreas?: Record<string, ProjectFloorPlanArea>;
}

/** Zona de un departamento: un rectángulo, o un polígono de puntos [x, y] (en %) para formas irregulares. */
export type ProjectFloorPlanArea =
  | { left: number; top: number; width: number; height: number }
  | { polygon: [number, number][] };

export type ProjectNearbyCategory = "transport" | "shopping" | "health" | "education";

/** Lugar cercano al proyecto (sección "Conoce la zona y sus alrededores"). */
export interface ProjectNearbyPlace {
  name: string;
  category: ProjectNearbyCategory;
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
  /** Tipo de unidades que se muestra en la tarjeta (por ejemplo "Departamentos"). */
  propertyType: string;
  area: string;
  areaLabel?: string;
  startingPrice: string;
  details?: ProjectDetails;
  /** Recorrido virtual en HTML (ruta en /public); si existe, reemplaza a la galería de fotos. */
  virtualTour?: string;
  /** Fotos propias para la galería; sin ellas se usa la galería general. */
  gallery?: ProjectGalleryImage[];
  /** Mapa propio de "Conoce la zona y sus alrededores"; sin él se usa el mapa general. */
  locationMap?: { src: string; width: number; height: number };
  /** Texto del cuadro "Detalle" del mapa; si falta, el cuadro se abre vacío. */
  locationDetail?: string;
  /** Lugares cercanos bajo el mapa, agrupados por categoría (botones de filtro). */
  nearbyPlaces?: ProjectNearbyPlace[];
  /** Planos por nivel; sin ellos se muestra el selector de ambientes general. */
  floorPlans?: ProjectFloorPlan[];
}
