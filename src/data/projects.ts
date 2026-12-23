import type { Translation } from "@/i18n/LanguageProvider";
import type { Project, ProjectFloorPlanArea, ProjectUnitFloor } from "@/types/project";

/** Zona de los departamentos 01, 02 y 03 en los planos de Yurimaguas River (igual en todos los pisos). */
const riverUnitAreas: Record<string, ProjectFloorPlanArea> = {
  "01": { left: 30.4, top: 29.7, width: 37.5, height: 23.3 },
  "02": { left: 30.4, top: 53, width: 37.5, height: 23.3 },
  "03": { left: 76.4, top: 29.7, width: 16.1, height: 46.6 },
};

/** Zona de los departamentos 01 a 04 en los planos de Aura Signature (igual en todos los pisos). */
const auraUnitAreas: Record<string, ProjectFloorPlanArea> = {
  "01": { left: 31.1, top: 32.8, width: 27.9, height: 18.9 },
  "02": { left: 31.1, top: 52.3, width: 25.5, height: 20.7 },
  "03": { left: 67.1, top: 32.8, width: 25.7, height: 19 },
  "04": { left: 68.1, top: 52.8, width: 24.7, height: 20.2 },
};

/** Polígono en píxeles de un plano de 1600 x 1000 de Eterna Primavera, convertido a %. */
const eternaShape = (...points: [number, number][]): ProjectFloorPlanArea => ({
  polygon: points.map(([x, y]) => [Math.round((x / 16) * 100) / 100, Math.round((y / 10) * 100) / 100]),
});

/** Departamento B (forma de L, a la derecha del hall) en los pisos 2 al 9. */
const eternaUnitB = eternaShape([858, 220], [1500, 220], [1500, 555], [758, 555], [758, 403], [858, 403]);

/** Zonas de los departamentos A y B en los planos de Eterna Primavera (el borde izquierdo varía por piso). */
const eternaUnitAreas = {
  /** Pisos 2 y 5: borde izquierdo recto. */
  straight: { A: eternaShape([105, 220], [630, 220], [630, 552], [105, 552]), B: eternaUnitB },
  /** Pisos 3, 4 y 6: borde izquierdo inclinado hacia adentro abajo. */
  slantBottom: { A: eternaShape([105, 220], [630, 220], [630, 552], [133, 552]), B: eternaUnitB },
  /** Pisos 7, 8 y 9: borde izquierdo inclinado hacia adentro arriba. */
  slantTop: { A: eternaShape([136, 220], [630, 220], [630, 552], [105, 552]), B: eternaUnitB },
  /** Piso 10: azotea a la izquierda y departamento B a la derecha. */
  rooftop: {
    Azotea: eternaShape([105, 222], [635, 222], [635, 562], [148, 562]),
    B: eternaShape([857, 222], [1500, 222], [1500, 557], [755, 557], [755, 407], [857, 407]),
  },
  /** Piso 1: departamento A arriba (zona social y dormitorio principal) y B abajo. */
  ground: {
    A: { left: 50.4, top: 20.8, width: 43.5, height: 19.3 },
    B: { left: 46.2, top: 40.1, width: 47.7, height: 15.7 },
  },
} satisfies Record<string, Record<string, ProjectFloorPlanArea>>;

export const featuredProjects: Project[] = [
  {
    slug: "aura-signature",
    name: "Aura Signature",
    status: "En construcción",
    city: "Cajamarca",
    address: "Av. Jesús de Nazaret, Barrio Mollepampa",
    image: "/images/seccion_principal.png",
    imageAlt: "Edificio residencial Aura Signature al atardecer",
    cardImage: "/images/aura_asignature_cajamarca.jpeg",
    propertyType: "Departamentos y Minidepartamentos",
    area: "desde 43 m²",
    startingPrice: "S/ 107,500",
    details: {
      eyebrow: "Vista demostrativa · Información del proyecto",
      title: "¡Tu nuevo depa está en Aura Signature!",
      description:
        "Proyecto multifamiliar exclusivo con departamentos de 2, 3 y 4 habitaciones, ubicado en Av. Jesús de Nazaret y Pasaje Leticia S/N, Barrio Mollepampa. Diseñado para brindarte el confort, modernidad y calidad de vida que tu familia merece, con excelente conectividad y acabados de primera calidad.",
      highlights: [
        "Entrega: Mayo 2028",
        "Etapa: Pre Venta",
        "Departamentos de 2, 3 y 4 Hab.",
        "Planos 2D Recibidos",
      ],
      address: "Av. Jesús de Nazaret y Paj Leticia S/N, Barrio Mollepampa",
      badge: "Vigente",
      delivery: "Mayo 2028",
      currentStatus: "Vigente",
      photoCaption: [
        { label: "Etapa", value: "Pre Venta" },
        { label: "Entrega", value: "Mayo 2028" },
      ],
      amenities: [
        { icon: "water", label: "Agua" },
        { icon: "elevator", label: "Ascensor" },
        { icon: "parking", label: "2 Cocheras" },
        { icon: "terrace", label: "Terraza" },
      ],
      companyNote: {
        title: "CREAX",
        text: "Creax Grupo Inmobiliario es la marca comercial registrada, y Corporación Inmobiliaria, es la empresa que desarrolla y construye el presente proyecto inmobiliario.",
      },
      brochure: "/documents/brochure-aura-signature.pdf",
      floors: [
        {
          floor: "Piso 10",
          units: [
            { name: "Depa 1001", area: "50 m²", status: "Disponible", plan: { level: "10", option: "01" } },
            { name: "Depa 1002", area: "48 m²", status: "Disponible", plan: { level: "10", option: "02" } },
            { name: "Depa 1003", area: "47.5 m²", status: "Disponible", plan: { level: "10", option: "03" } },
            { name: "Depa 1004", area: "43 m²", status: "Disponible", plan: { level: "10", option: "04" } },
          ],
        },
        {
          floor: "Piso 9",
          units: [
            { name: "Depa 901", area: "50 m²", status: "Disponible", plan: { level: "9", option: "01" } },
            { name: "Depa 902", area: "48 m²", status: "Disponible", plan: { level: "9", option: "02" } },
            { name: "Depa 903", area: "47.5 m²", status: "Disponible", plan: { level: "9", option: "03" } },
            { name: "Depa 904", area: "43 m²", status: "Disponible", plan: { level: "9", option: "04" } },
          ],
        },
        {
          floor: "Piso 8",
          units: [
            { name: "Depa 801", area: "50 m²", status: "Disponible", plan: { level: "8", option: "01" } },
            { name: "Depa 802", area: "48 m²", status: "Disponible", plan: { level: "8", option: "02" } },
            { name: "Depa 803", area: "47.5 m²", status: "Disponible", plan: { level: "8", option: "03" } },
            { name: "Depa 804", area: "43 m²", status: "Disponible", plan: { level: "8", option: "04" } },
          ],
        },
        {
          floor: "Piso 7",
          units: [
            { name: "Depa 701", area: "50 m²", status: "Disponible", plan: { level: "7", option: "01" } },
            { name: "Depa 702", area: "48 m²", status: "Disponible", plan: { level: "7", option: "02" } },
            { name: "Depa 703", area: "47.5 m²", status: "Disponible", plan: { level: "7", option: "03" } },
            { name: "Depa 704", area: "43 m²", status: "Disponible", plan: { level: "7", option: "04" } },
          ],
        },
        {
          floor: "Piso 6",
          units: [
            { name: "Depa 601", area: "50 m²", status: "Disponible", plan: { level: "6", option: "01" } },
            { name: "Depa 602", area: "48 m²", status: "Disponible", plan: { level: "6", option: "02" } },
            { name: "Depa 603", area: "47.5 m²", status: "Disponible", plan: { level: "6", option: "03" } },
            { name: "Depa 604", area: "43 m²", status: "Disponible", plan: { level: "6", option: "04" } },
          ],
        },
        {
          floor: "Piso 5",
          units: [
            { name: "Depa 501", area: "50 m²", status: "Disponible", plan: { level: "5", option: "01" } },
            { name: "Depa 502", area: "48 m²", status: "Disponible", plan: { level: "5", option: "02" } },
            { name: "Depa 503", area: "47.5 m²", status: "Disponible", plan: { level: "5", option: "03" } },
            { name: "Depa 504", area: "43 m²", status: "Disponible", plan: { level: "5", option: "04" } },
          ],
        },
        {
          floor: "Piso 4",
          units: [
            { name: "Depa 401", area: "50 m²", status: "Disponible", plan: { level: "4", option: "01" } },
            { name: "Depa 402", area: "48 m²", status: "Disponible", plan: { level: "4", option: "02" } },
            { name: "Depa 403", area: "47.5 m²", status: "Disponible", plan: { level: "4", option: "03" } },
            { name: "Depa 404", area: "43 m²", status: "Disponible", plan: { level: "4", option: "04" } },
          ],
        },
        {
          floor: "Piso 3",
          units: [
            { name: "Depa 301", area: "50 m²", status: "Disponible", plan: { level: "3", option: "01" } },
            { name: "Depa 302", area: "48 m²", status: "Disponible", plan: { level: "3", option: "02" } },
            { name: "Depa 303", area: "47.5 m²", status: "Disponible", plan: { level: "3", option: "03" } },
            { name: "Depa 304", area: "43 m²", status: "Disponible", plan: { level: "3", option: "04" } },
          ],
        },
        {
          floor: "Piso 2",
          units: [
            { name: "Depa 201", area: "50 m²", status: "Disponible", plan: { level: "2", option: "01" } },
            { name: "Depa 202", area: "48 m²", status: "Disponible", plan: { level: "2", option: "02" } },
            { name: "Depa 203", area: "47.5 m²", status: "Disponible", plan: { level: "2", option: "03" } },
            { name: "Depa 204", area: "43 m²", status: "Disponible", plan: { level: "2", option: "04" } },
          ],
        },
        {
          floor: "Piso 1",
          units: [
            { name: "Depa 101", area: "50 m²", status: "Disponible" },
          ],
        },
      ],
    },
    virtualTour: "/images/aura_asignature/aura-signature.html?v=2",
    locationMap: { src: "/images/aura_asignature/ubicacion_aura.jpeg", width: 1365, height: 768 },
    nearbyPlaces: [
      { name: "Universidad Nacional de Cajamarca", category: "education" },
      { name: "Colegio San Fernando", category: "education" },
      { name: "Mercado San Martín", category: "shopping" },
    ],
    floorPlans: [
      { label: "2", name: "Segundo nivel", image: "/images/aura_asignature/AuraSignature_Piso2.png", units: ["01", "02", "03", "04"], hasLogo: true, unitAreas: auraUnitAreas },
      { label: "3", name: "Tercer nivel", image: "/images/aura_asignature/AuraSignature_Piso3.png", units: ["01", "02", "03", "04"], hasLogo: true, unitAreas: auraUnitAreas },
      { label: "4", name: "Cuarto nivel", image: "/images/aura_asignature/AuraSignature_Piso4.png", units: ["01", "02", "03", "04"], hasLogo: true, unitAreas: auraUnitAreas },
      { label: "5", name: "Quinto nivel", image: "/images/aura_asignature/AuraSignature_Piso5.png", units: ["01", "02", "03", "04"], hasLogo: true, unitAreas: auraUnitAreas },
      { label: "6", name: "Sexto nivel", image: "/images/aura_asignature/AuraSignature_Piso6.png", units: ["01", "02", "03", "04"], hasLogo: true, unitAreas: auraUnitAreas },
      { label: "7", name: "Séptimo nivel", image: "/images/aura_asignature/AuraSignature_Piso7.png", units: ["01", "02", "03", "04"], hasLogo: true, unitAreas: auraUnitAreas },
      { label: "8", name: "Octavo nivel", image: "/images/aura_asignature/AuraSignature_Piso8.png", units: ["01", "02", "03", "04"], hasLogo: true, unitAreas: auraUnitAreas },
      { label: "9", name: "Noveno nivel", image: "/images/aura_asignature/AuraSignature_Piso9.png", units: ["01", "02", "03", "04"], hasLogo: true, unitAreas: auraUnitAreas },
      { label: "10", name: "Décimo nivel", image: "/images/aura_asignature/AuraSignature_Piso10.png", units: ["01", "02", "03", "04"], hasLogo: true, unitAreas: auraUnitAreas },
    ],
  },
  {
    slug: "prime-tower",
    name: "Prime Tower",
    status: "En construcción",
    city: "Cajamarca",
    address: "Jean Octavio Alva Leon N 266, Mz D, Lote 14 Cd 2",
    image: "/images/prime_tower_oficial.png",
    imageAlt: "Fachada del edificio residencial Prime Tower",
    cardImage: "/images/prime_tower_cajamarca.jpeg",
    propertyType: "Departamentos",
    area: "70 m²",
    startingPrice: "S/ 154,000",
    details: {
      eyebrow: "Vista demostrativa · Información del proyecto",
      title: "¡Tu nuevo depa está en Prime Tower!",
      description:
        "Proyecto multifamiliar exclusivo de 21 departamentos de 70 m² a + (panorámicos e interiores) con 2 dormitorios, estudio y 2.5 baños, ubicado en Jean Octavio Alva Leon N 266, Mz D, Lote 14 Cd 2. Diseñado para brindarte el confort, modernidad y calidad de vida que tu familia merece.",
      highlights: [
        "Entrega: Diciembre 2027",
        "Etapa: Construcción (2do Nivel)",
        "21 Departamentos (70 m²)",
        "Planos 2D Recibidos",
      ],
      badge: "Vigente",
      delivery: "Diciembre 2027",
      currentStatus: "Vigente",
      photoCaption: [
        { label: "Etapa", value: "Construcción (2do Nivel)" },
        { label: "Entrega", value: "Diciembre 2027" },
      ],
      amenities: [
        { icon: "water", label: "Agua" },
        { icon: "elevator", label: "Ascensor" },
        { icon: "parking", label: "2 Cocheras" },
        { icon: "terrace", label: "Terraza" },
      ],
      companyNote: {
        title: "CREAX",
        text: "Creax Grupo Inmobiliario es la marca comercial registrada, y Corporación Inmobiliaria, es la empresa que desarrolla y construye el presente proyecto inmobiliario.",
      },
      brochure: "/documents/brochure-prime-tower.pdf",
      floors: [
        {
          floor: "Piso 10",
          units: [
            { name: "Depa 1001", area: "70.18 m²", status: "Disponible" },
            { name: "Depa 1002", area: "70.00 m²", status: "Disponible" },
          ],
        },
        {
          floor: "Piso 9",
          units: [
            { name: "Depa 901", area: "70.18 m²", status: "Disponible" },
            { name: "Depa 902", area: "70.00 m²", status: "Disponible" },
          ],
        },
        {
          floor: "Piso 8",
          units: [
            { name: "Depa 801", area: "70.18 m²", status: "Disponible" },
            { name: "Depa 802", area: "70.00 m²", status: "Disponible" },
          ],
        },
        {
          floor: "Piso 7",
          units: [
            { name: "Depa 701", area: "70.18 m²", status: "Disponible" },
            { name: "Depa 702", area: "70.00 m²", status: "Disponible" },
          ],
        },
        {
          floor: "Piso 6",
          units: [
            { name: "Depa 601", area: "70.18 m²", status: "Disponible" },
            { name: "Depa 602", area: "70.00 m²", status: "Disponible" },
          ],
        },
        {
          floor: "Piso 5",
          units: [
            { name: "Depa 501", area: "70.18 m²", status: "Disponible" },
            { name: "Depa 502", area: "70.00 m²", status: "Disponible" },
          ],
        },
        {
          floor: "Piso 4",
          units: [
            { name: "Depa 401", area: "70.18 m²", status: "Disponible" },
            { name: "Depa 402", area: "70.00 m²", status: "Disponible" },
          ],
        },
        {
          floor: "Piso 3",
          units: [
            { name: "Depa 301", area: "70.18 m²", status: "Disponible" },
            { name: "Depa 302", area: "70.00 m²", status: "Disponible" },
          ],
        },
        {
          floor: "Piso 2",
          units: [
            { name: "Depa 201", area: "70.18 m²", status: "Disponible" },
            { name: "Depa 202", area: "70.00 m²", status: "Disponible" },
          ],
        },
        {
          floor: "Piso 1",
          units: [
            { name: "Depa 102", area: "70.00 m²", status: "Disponible" },
          ],
        },
        {
          floor: "Cocheras",
          units: [
            { name: "Cochera 1", area: "14 m²", status: "Disponible" },
            { name: "Cochera 2", area: "14 m²", status: "Disponible" },
          ],
        },
      ],
    },
    virtualTour: "/images/prime_tower/prime-tower.html",
    locationMap: { src: "/images/eterna_primavera/ubi_prime_tower.jpg", width: 1514, height: 688 },
    nearbyPlaces: [
      { name: "Aeropuerto Armando Revoredo Iglesias", category: "transport" },
      { name: "Mega Plaza Cajamarca", category: "shopping" },
      { name: "Open Plaza Cajamarca", category: "shopping" },
      { name: "Real Plaza Cajamarca", category: "shopping" },
      { name: "I.E. Davy College", category: "education" },
    ],
    gallery: [
      { src: "/images/dormitorio_prime_tower.jpeg", name: "Dormitorio", alt: "Dormitorio de un departamento de Prime Tower" },
      { src: "/images/sala_prime_tower.jpeg", name: "Sala 01", alt: "Sala de un departamento de Prime Tower" },
      { src: "/images/sala_prime_tower02.jpeg", name: "Sala 02", alt: "Otra vista de la sala de un departamento de Prime Tower" },
      { src: "/images/servicios_prime_tower.jpeg", name: "Servicios", alt: "Áreas de servicio de Prime Tower" },
    ],
  },
  {
    slug: "eterna-primavera",
    name: "Eterna Primavera",
    status: "En construcción",
    city: "Cajamarca",
    address: "Las Torrecitas Mz. F Lote 3",
    image: "/images/eterna_primavera/eterna_primavera_card.jpeg",
    imageAlt: "Fachada del proyecto residencial Eterna Primavera",
    cardImage: "/images/eterna_primavera/eterna_primavera_card.jpeg",
    propertyType: "Departamentos  y minidepartamentos",
    area: "77 m² ",
    areaLabel: "Unidades",
    startingPrice: "S/ 175,000",
    details: {
      eyebrow: "Tu inversión segura en Las Torrecitas",
      title: "¡Tu nuevo depa está en Eterna Primavera!",
      description:
        "Eterna Primavera es un exclusivo edificio multifamiliar de 20 departamentos (77 m² panorámicos y 84 m² interiores) en Habilitación Urbana Las Torrecitas Mz. F Lote 3. Con construcción activa en el 8vo piso y entrega programada para Marzo 2027, diseñado para brindarte comodidad y plusvalía.",
      highlights: [
        "Entrega: Marzo 2027",
        "Etapa: Construcción (8vo Piso)",
        "20 Departamentos",
        "Planos 2D Recibidos",
      ],
      address: "Habilitación Urbana Las Torrecitas Mz. F Lote 3",
      badge: "Vigente",
      photoCaption: [
        { label: "Etapa", value: "Construcción (8vo Piso)" },
        { label: "Entrega", value: "Marzo 2027" },
      ],
      amenities: [
        { icon: "water", label: "Agua" },
        { icon: "elevator", label: "Ascensor" },
        { icon: "parking", label: "2 Cocheras" },
        { icon: "terrace", label: "Terraza" },
      ],
      companyNote: {
        title: "CREAX",
        text: "Creax Grupo Inmobiliario es la marca comercial registrada, y Corporación Inmobiliaria, es la empresa que desarrolla y construye el presente proyecto inmobiliario.",
      },
      brochure: "/documents/brochure-eterna-primavera.pdf",
      delivery: "Marzo 2027",
      constructionStage: "Construcción (Piso 8)",
      totalUnits: "20 Departamentos",
      currentStatus: "Vigente",
      floors: [
        {
          floor: "Piso 10",
          units: [
            { name: "Depa 1002 (B)", area: "95 m²", status: "Disponible", plan: { level: "10", option: "B" } },
            { name: "Azotea", status: "Disponible", plan: { level: "10", option: "Azotea" } },
          ],
        },
        {
          floor: "Piso 9",
          units: [
            { name: "Depa 901", area: "77 m²", status: "Disponible", plan: { level: "9", option: "A" } },
            { name: "Depa 902", area: "85 m²", status: "Disponible", plan: { level: "9", option: "B" } },
            { name: "Depa 903", area: "15 m²", status: "Disponible", plan: { level: "9" } },
          ],
        },
        {
          floor: "Piso 8",
          units: [
            { name: "Depa 801", status: "Vendido" },
            { name: "Depa 802", status: "Vendido" },
          ],
        },
        {
          floor: "Piso 7",
          units: [
            { name: "Depa 701", area: "77 m²", status: "Disponible", plan: { level: "7", option: "A" } },
            { name: "Depa 702", status: "Vendido" },
          ],
        },
        {
          floor: "Piso 6",
          units: [
            { name: "Depa 601", status: "Vendido" },
            { name: "Depa 602", status: "Vendido" },
          ],
        },
        {
          floor: "Piso 5",
          units: [
            { name: "Depa 501", status: "Vendido" },
            { name: "Depa 502", status: "Vendido" },
          ],
        },
        {
          floor: "Piso 4",
          units: [
            { name: "Depa 401", status: "Vendido" },
            { name: "Depa 402", status: "Vendido" },
          ],
        },
        {
          floor: "Piso 3",
          units: [
            { name: "Depa 301", status: "Vendido" },
            { name: "Depa 302", status: "Vendido" },
          ],
        },
        {
          floor: "Piso 2",
          units: [
            { name: "Depa 201", status: "Vendido" },
            { name: "Depa 202", status: "Vendido" },
          ],
        },
        {
          floor: "Piso 1",
          units: [
            { name: "Cochera 1", status: "Vendido" },
            { name: "Cochera 2", status: "Vendido" },
            { name: "Depa 102 (B)", status: "Vendido" },
          ],
        },
      ],
    },
    virtualTour: "/images/eterna_primavera/eterna-primavera-ventas.html",
    locationMap: { src: "/images/eterna_primavera/eterna_primavera_ubicacion.jpg", width: 1498, height: 672 },
    nearbyPlaces: [
      { name: "Aeropuerto Armando Revoredo Iglesias", category: "transport" },
      { name: "Mega Plaza Cajamarca", category: "shopping" },
      { name: "Open Plaza Cajamarca", category: "shopping" },
      { name: "Real Plaza Cajamarca", category: "shopping" },
      { name: "I.E. Davy College", category: "education" },
    ],
    floorPlans: [
      { label: "1", name: "Primer nivel", image: "/images/eterna_primavera/Primer nivel.png", units: ["A", "B"], unitAreas: eternaUnitAreas.ground },
      { label: "2", name: "Segundo nivel", image: "/images/eterna_primavera/Segundo nivel@1x.png", units: ["A", "B"], unitAreas: eternaUnitAreas.straight },
      { label: "3", name: "Tercer nivel", image: "/images/eterna_primavera/Tercer nivel@1x.png", units: ["A", "B"], unitAreas: eternaUnitAreas.slantBottom },
      { label: "4", name: "Cuarto nivel", image: "/images/eterna_primavera/Cuarto nivel@1x.png", units: ["A", "B"], unitAreas: eternaUnitAreas.slantBottom },
      { label: "5", name: "Quinto nivel", image: "/images/eterna_primavera/Quinto nivel@1x.png", units: ["A", "B"], unitAreas: eternaUnitAreas.straight },
      { label: "6", name: "Sexto nivel", image: "/images/eterna_primavera/Sexto nivel@1x.png", units: ["A", "B"], unitAreas: eternaUnitAreas.slantBottom },
      { label: "7", name: "Séptimo nivel", image: "/images/eterna_primavera/Séptimo nivel@1x.png", units: ["A", "B"], unitAreas: eternaUnitAreas.slantTop },
      { label: "8", name: "Octavo nivel", image: "/images/eterna_primavera/Octavo nivel@1x.png", units: ["A", "B"], unitAreas: eternaUnitAreas.slantTop },
      { label: "9", name: "Noveno nivel", image: "/images/eterna_primavera/Noveno nivel@1x - copia.png", units: ["A", "B"], unitAreas: eternaUnitAreas.slantTop },
      { label: "10", name: "Décimo nivel", image: "/images/eterna_primavera/Décimo nivel@1x.png", units: ["Azotea", "B"], unitAreas: eternaUnitAreas.rooftop },
    ],
  },
  {
    slug: "yurimaguas-river",
    name: "Yurimaguas River",
    status: "En construcción",
    city: "Cajamarca",
    address: "Jr. Yurimaguas 370",
    image: "/images/river_sobre_nosotros.png",
    imageAlt: "Fachada del proyecto residencial Yurimaguas River",
    cardImage: "/images/yurimaguas_riber.jpeg",
    virtualTour: "/images/river/yurimaguas-river.html?v=2",
    locationMap: { src: "/images/river/River.jpg", width: 1563, height: 688 },
    nearbyPlaces: [
      { name: "Hospital Regional de Cajamarca", category: "health" },
      { name: "Universidad Nacional de Cajamarca", category: "education" },
    ],
    propertyType: "Departamentos y Minidepartamentos",
    area: "desde 45 m²",
    startingPrice: "S/ 115,000",
    details: {
      eyebrow: "Vista demostrativa · Información del proyecto",
      title: "¡Tu nuevo depa está en Yurimaguas River!",
      description:
        "Proyecto multifamiliar exclusivo de minidepartamentos ubicado en Jr. Yurimaguas 370, Cajamarca. Diseñado para brindarte el confort, modernidad y practicidad que necesitas, con excelente ubicación y acabados de primera calidad.",
      highlights: ["Entrega: Agosto 2027", "Etapa: Cimentación", "Minidepartamentos", "Planos 2D Recibidos"],
      address: "Jr. Yurimaguas 370, Cajamarca",
      badge: "Vigente",
      delivery: "Agosto 2027",
      currentStatus: "Vigente",
      photoCaption: [
        { label: "Etapa", value: "Cimentación" },
        { label: "Entrega", value: "Agosto 2027" },
      ],
      amenities: [
        { icon: "water", label: "Agua" },
        { icon: "elevator", label: "Ascensor" },
        { icon: "parking", label: "2 Cocheras" },
        { icon: "terrace", label: "Terraza" },
      ],
      companyNote: {
        title: "CREAX",
        text: "Creax Grupo Inmobiliario es la marca comercial registrada, y Corporación Inmobiliaria, es la empresa que desarrolla y construye el presente proyecto inmobiliario.",
      },
      brochure: "/documents/brochure-yurimaguas-river.pdf",
      floors: [
        {
          floor: "Piso 7",
          units: [
            { name: "Depa 701", area: "49 m²", status: "Disponible", plan: { level: "7", option: "01" } },
            { name: "Depa 702", area: "49 m²", status: "Disponible", plan: { level: "7", option: "02" } },
            { name: "Depa 703", area: "46 m²", status: "Disponible", plan: { level: "7", option: "03" } },
          ],
        },
        {
          floor: "Piso 6",
          units: [
            { name: "Depa 601", area: "49 m²", status: "Disponible", plan: { level: "6", option: "01" } },
            { name: "Depa 602", area: "49 m²", status: "Disponible", plan: { level: "6", option: "02" } },
            { name: "Depa 603", area: "46 m²", status: "Disponible", plan: { level: "6", option: "03" } },
          ],
        },
        {
          floor: "Piso 5",
          units: [
            { name: "Depa 501", area: "49 m²", status: "Disponible", plan: { level: "5", option: "01" } },
            { name: "Depa 502", area: "49 m²", status: "Disponible", plan: { level: "5", option: "02" } },
            { name: "Depa 503", area: "46 m²", status: "Disponible", plan: { level: "5", option: "03" } },
          ],
        },
        {
          floor: "Piso 4",
          units: [
            { name: "Depa 401", area: "49 m²", status: "Disponible", plan: { level: "4", option: "01" } },
            { name: "Depa 402", area: "49 m²", status: "Disponible", plan: { level: "4", option: "02" } },
            { name: "Depa 403", area: "46 m²", status: "Disponible", plan: { level: "4", option: "03" } },
          ],
        },
        {
          floor: "Piso 3",
          units: [
            { name: "Depa 301", area: "49 m²", status: "Disponible", plan: { level: "3", option: "01" } },
            { name: "Depa 302", area: "49 m²", status: "Disponible", plan: { level: "3", option: "02" } },
            { name: "Depa 303", area: "46 m²", status: "Disponible", plan: { level: "3", option: "03" } },
          ],
        },
        {
          floor: "Piso 2",
          units: [
            { name: "Depa 201", area: "49 m²", status: "Disponible", plan: { level: "2", option: "01" } },
            { name: "Depa 202", area: "49 m²", status: "Disponible", plan: { level: "2", option: "02" } },
            { name: "Depa 203", area: "46 m²", status: "Disponible", plan: { level: "2", option: "03" } },
          ],
        },
      ],
    },
    floorPlans: [
      { label: "2", name: "Segundo nivel", image: "/images/river/YurimaguasRiver_Piso2.png", units: ["01", "02", "03"], hasLogo: true, unitAreas: riverUnitAreas },
      { label: "3", name: "Tercer nivel", image: "/images/river/YurimaguasRiver_Piso3.png", units: ["01", "02", "03"], hasLogo: true, unitAreas: riverUnitAreas },
      { label: "4", name: "Cuarto nivel", image: "/images/river/YurimaguasRiver_Piso4.png", units: ["01", "02", "03"], hasLogo: true, unitAreas: riverUnitAreas },
      { label: "5", name: "Quinto nivel", image: "/images/river/YurimaguasRiver_Piso5.png", units: ["01", "02", "03"], hasLogo: true, unitAreas: riverUnitAreas },
      { label: "6", name: "Sexto nivel", image: "/images/river/YurimaguasRiver_Piso6.png", units: ["01", "02", "03"], hasLogo: true, unitAreas: riverUnitAreas },
      { label: "7", name: "Séptimo nivel", image: "/images/river/YurimaguasRiver_Piso7.png", units: ["01", "02", "03"], hasLogo: true, unitAreas: riverUnitAreas },
    ],
  },
];

/** Textos en inglés de los proyectos (mismo orden que featuredProjects). */
export const featuredProjectsEn: Translation<Project[]> = [
  {
    status: "Under construction",
    imageAlt: "Aura Signature residential building at sunset",
    propertyType: "Apartments and Mini-apartments",
    area: "from 77 m²",
    details: {
      eyebrow: "Demo view · Project information",
      title: "Your new apartment is at Aura Signature!",
      description:
        "An exclusive multifamily project with 2, 3 and 4 bedroom apartments, located on Av. Jesús de Nazaret and Pasaje Leticia S/N, Barrio Mollepampa. Designed to give you the comfort, modernity and quality of life your family deserves, with excellent connectivity and top-quality finishes.",
      highlights: [
        "Delivery: May 2028",
        "Stage: Pre-sale",
        "2, 3 and 4 Bedroom Apartments",
        "2D Plans Received",
      ],
      badge: "Active",
      delivery: "May 2028",
      currentStatus: "Active",
      photoCaption: [
        { label: "Stage", value: "Pre-sale" },
        { label: "Delivery", value: "May 2028" },
      ],
      amenities: [
        { label: "Water" },
        { label: "Elevator" },
        { label: "2 Parking spaces" },
        { label: "Terrace" },
      ],
      companyNote: {
        text: "Creax Grupo Inmobiliario is the registered trade name, and Corporación Inmobiliaria is the company that develops and builds this real estate project.",
      },
      floors: [
        { floor: "Floor 10", units: [{ name: "Apt 1001" }, { name: "Apt 1002" }, { name: "Apt 1003" }, { name: "Apt 1004" }] },
        { floor: "Floor 9", units: [{ name: "Apt 901" }, { name: "Apt 902" }, { name: "Apt 903" }, { name: "Apt 904" }] },
        { floor: "Floor 8", units: [{ name: "Apt 801" }, { name: "Apt 802" }, { name: "Apt 803" }, { name: "Apt 804" }] },
        { floor: "Floor 7", units: [{ name: "Apt 701" }, { name: "Apt 702" }, { name: "Apt 703" }, { name: "Apt 704" }] },
        { floor: "Floor 6", units: [{ name: "Apt 601" }, { name: "Apt 602" }, { name: "Apt 603" }, { name: "Apt 604" }] },
        { floor: "Floor 5", units: [{ name: "Apt 501" }, { name: "Apt 502" }, { name: "Apt 503" }, { name: "Apt 504" }] },
        { floor: "Floor 4", units: [{ name: "Apt 401" }, { name: "Apt 402" }, { name: "Apt 403" }, { name: "Apt 404" }] },
        { floor: "Floor 3", units: [{ name: "Apt 301" }, { name: "Apt 302" }, { name: "Apt 303" }, { name: "Apt 304" }] },
        { floor: "Floor 2", units: [{ name: "Apt 201" }, { name: "Apt 202" }, { name: "Apt 203" }, { name: "Apt 204" }] },
        { floor: "Floor 1", units: [{ name: "Apt 101" }] },
      ],
    },
    floorPlans: [
      { name: "Second level" },
      { name: "Third level" },
      { name: "Fourth level" },
      { name: "Fifth level" },
      { name: "Sixth level" },
      { name: "Seventh level" },
      { name: "Eighth level" },
      { name: "Ninth level" },
      { name: "Tenth level" },
    ],
  },
  {
    status: "Under construction",
    imageAlt: "Facade of the Prime Tower residential building",
    propertyType: "Apartments",
    area: "70 m²",
    details: {
      eyebrow: "Demo view · Project information",
      title: "Your new apartment is at Prime Tower!",
      description:
        "An exclusive multifamily project with 21 apartments of 70 m² (panoramic and interior) featuring 2 bedrooms, a study and 2.5 bathrooms, located at Jean Octavio Alva Leon N 266, Block D, Lot 14 Cd 2. Designed to give you the comfort, modernity and quality of life your family deserves.",
      highlights: [
        "Delivery: December 2027",
        "Stage: Construction (2nd Level)",
        "21 Apartments (70 m²)",
        "2D Plans Received",
      ],
      badge: "Active",
      delivery: "December 2027",
      currentStatus: "Active",
      photoCaption: [
        { label: "Stage", value: "Construction (2nd Level)" },
        { label: "Delivery", value: "December 2027" },
      ],
      amenities: [
        { label: "Water" },
        { label: "Elevator" },
        { label: "2 Parking spaces" },
        { label: "Terrace" },
      ],
      companyNote: {
        text: "Creax Grupo Inmobiliario is the registered trade name, and Corporación Inmobiliaria is the company that develops and builds this real estate project.",
      },
      floors: [
        { floor: "Floor 10", units: [{ name: "Apt 1001" }, { name: "Apt 1002" }] },
        { floor: "Floor 9", units: [{ name: "Apt 901" }, { name: "Apt 902" }] },
        { floor: "Floor 8", units: [{ name: "Apt 801" }, { name: "Apt 802" }] },
        { floor: "Floor 7", units: [{ name: "Apt 701" }, { name: "Apt 702" }] },
        { floor: "Floor 6", units: [{ name: "Apt 601" }, { name: "Apt 602" }] },
        { floor: "Floor 5", units: [{ name: "Apt 501" }, { name: "Apt 502" }] },
        { floor: "Floor 4", units: [{ name: "Apt 401" }, { name: "Apt 402" }] },
        { floor: "Floor 3", units: [{ name: "Apt 301" }, { name: "Apt 302" }] },
        { floor: "Floor 2", units: [{ name: "Apt 201" }, { name: "Apt 202" }] },
        { floor: "Floor 1", units: [{ name: "Apt 102" }] },
        { floor: "Parking", units: [{ name: "Parking 1" }, { name: "Parking 2" }] },
      ],
    },
    gallery: [
      { name: "Bedroom", alt: "Bedroom of a Prime Tower apartment" },
      { name: "Living Room 01", alt: "Living room of a Prime Tower apartment" },
      { name: "Living Room 02", alt: "Another view of a Prime Tower apartment living room" },
      { name: "Services", alt: "Prime Tower service areas" },
    ],
  },
  {
    status: "Under construction",
    imageAlt: "Facade of the Eterna Primavera residential project",
    propertyType: "Apartments",
    area: "20 apartments",
    areaLabel: "Units",
    startingPrice: "Inquire",
    details: {
      eyebrow: "Your safe investment in Las Torrecitas",
      title: "Your new apartment is at Eterna Primavera!",
      description:
        "Eterna Primavera is an exclusive multifamily building with 20 apartments (77 m² panoramic and 84 m² interior) in the Las Torrecitas Urban Development, Block F Lot 3. With construction currently on the 8th floor and delivery scheduled for March 2027, it is designed to give you comfort and appreciation.",
      highlights: ["Delivery: March 2027", "Stage: Construction (8th Floor)", "20 Apartments", "2D Plans Received"],
      address: "Las Torrecitas Urban Development, Block F Lot 3",
      badge: "Active",
      photoCaption: [
        { label: "Stage", value: "Construction (8th Floor)" },
        { label: "Delivery", value: "March 2027" },
      ],
      amenities: [
        { label: "Water" },
        { label: "Elevator" },
        { label: "2 Parking spaces" },
        { label: "Terrace" },
      ],
      companyNote: {
        text: "Creax Grupo Inmobiliario is the registered trade name, and Corporación Inmobiliaria is the company that develops and builds this real estate project.",
      },
      delivery: "March 2027",
      constructionStage: "Construction (Floor 8)",
      totalUnits: "20 Apartments",
      currentStatus: "Active",
      floors: [
        { floor: "Floor 10", units: [{ name: "Apt 1002 (B)" }, { name: "Rooftop", plan: { option: "Rooftop" } }] },
        { floor: "Floor 9", units: [{ name: "Apt 901" }, { name: "Apt 902" }, { name: "Apt 903" }] },
        { floor: "Floor 8", units: [{ name: "Apt 801" }, { name: "Apt 802" }] },
        { floor: "Floor 7", units: [{ name: "Apt 701" }, { name: "Apt 702" }] },
        { floor: "Floor 6", units: [{ name: "Apt 601" }, { name: "Apt 602" }] },
        { floor: "Floor 5", units: [{ name: "Apt 501" }, { name: "Apt 502" }] },
        { floor: "Floor 4", units: [{ name: "Apt 401" }, { name: "Apt 402" }] },
        { floor: "Floor 3", units: [{ name: "Apt 301" }, { name: "Apt 302" }] },
        { floor: "Floor 2", units: [{ name: "Apt 201" }, { name: "Apt 202" }] },
        { floor: "Floor 1", units: [{ name: "Parking 1" }, { name: "Parking 2" }, { name: "Apt 102 (B)" }] },
      ],
    },
    floorPlans: [
      { name: "First level" },
      { name: "Second level" },
      { name: "Third level" },
      { name: "Fourth level" },
      { name: "Fifth level" },
      { name: "Sixth level" },
      { name: "Seventh level" },
      { name: "Eighth level" },
      { name: "Ninth level" },
      { name: "Tenth level", units: ["Rooftop"] },
    ],
  },
  {
    status: "Under construction",
    imageAlt: "Facade of the Yurimaguas River residential project",
    propertyType: "Mini-apartments",
    area: "from 45 m²",
    details: {
      eyebrow: "Demo view · Project information",
      title: "Your new apartment is at Yurimaguas River!",
      description:
        "An exclusive multifamily project of mini-apartments located at Jr. Yurimaguas 370, Cajamarca. Designed to give you the comfort, modernity and practicality you need, with an excellent location and top-quality finishes.",
      highlights: ["Delivery: August 2027", "Stage: Foundations", "Mini-apartments", "2D Plans Received"],
      badge: "Active",
      delivery: "August 2027",
      currentStatus: "Active",
      photoCaption: [
        { label: "Stage", value: "Foundations" },
        { label: "Delivery", value: "August 2027" },
      ],
      amenities: [
        { label: "Water" },
        { label: "Elevator" },
        { label: "2 Parking spaces" },
        { label: "Terrace" },
      ],
      companyNote: {
        text: "Creax Grupo Inmobiliario is the registered trade name, and Corporación Inmobiliaria is the company that develops and builds this real estate project.",
      },
      floors: [
        { floor: "Floor 7", units: [{ name: "Apt 701" }, { name: "Apt 702" }, { name: "Apt 703" }] },
        { floor: "Floor 6", units: [{ name: "Apt 601" }, { name: "Apt 602" }, { name: "Apt 603" }] },
        { floor: "Floor 5", units: [{ name: "Apt 501" }, { name: "Apt 502" }, { name: "Apt 503" }] },
        { floor: "Floor 4", units: [{ name: "Apt 401" }, { name: "Apt 402" }, { name: "Apt 403" }] },
        { floor: "Floor 3", units: [{ name: "Apt 301" }, { name: "Apt 302" }, { name: "Apt 303" }] },
        { floor: "Floor 2", units: [{ name: "Apt 201" }, { name: "Apt 202" }, { name: "Apt 203" }] },
      ],
    },
    floorPlans: [
      { name: "Second level" },
      { name: "Third level" },
      { name: "Fourth level" },
      { name: "Fifth level" },
      { name: "Sixth level" },
      { name: "Seventh level" },
    ],
  },
];

/**
 * Disponibilidad general (referencial) que usan todos los proyectos sin tabla propia.
 * Para un proyecto concreto, agrega `floors` dentro de su `details` con el mismo formato.
 */
export const defaultUnitAvailability: ProjectUnitFloor[] = [
  {
    floor: "Piso 10",
    units: [
      { name: "Depa 1002", area: "95 m²", status: "Vendido" },
    ],
  },
  {
    floor: "Piso 9",
    units: [
      { name: "Depa 901", area: "77 m²", status: "Disponible" },
      { name: "Depa 902", area: "85 m²", status: "Disponible" },
      { name: "Cuarto 903", area: "15 m²", status: "Vendido" },
    ],
  },
  {
    floor: "Piso 8",
    units: [
      { name: "Depa 801", status: "Vendido" },
      { name: "Depa 802", status: "Vendido" },
    ],
  },
  {
    floor: "Piso 7",
    units: [
      { name: "Depa 701", area: "77 m²", status: "Disponible" },
      { name: "Depa 702", status: "Vendido" },
    ],
  },
  {
    floor: "Piso 6",
    units: [
      { name: "Depa 601", status: "Vendido" },
      { name: "Depa 602", status: "Vendido" },
    ],
  },
  {
    floor: "Piso 5",
    units: [
      { name: "Depa 501", status: "Vendido" },
      { name: "Depa 502", status: "Vendido" },
    ],
  },
  {
    floor: "Piso 4",
    units: [
      { name: "Depa 401", status: "Vendido" },
      { name: "Depa 402", status: "Vendido" },
    ],
  },
  {
    floor: "Piso 3",
    units: [
      { name: "Depa 301", status: "Vendido" },
      { name: "Depa 302", status: "Vendido" },
    ],
  },
  {
    floor: "Piso 2",
    units: [
      { name: "Depa 201", status: "Vendido" },
      { name: "Depa 202", status: "Vendido" },
    ],
  },
  {
    floor: "Piso 1",
    units: [
      { name: "Depa 102", status: "Disponible" },
    ],
  },
  {
    floor: "Cocheras",
    units: [
      { name: "Cochera 1", status: "Disponible" },
      { name: "Cochera 2", status: "Vendido" },
    ],
  },
];

/** Textos en inglés de la disponibilidad general (mismo orden). */
export const defaultUnitAvailabilityEn: Translation<ProjectUnitFloor[]> = [
  { floor: "Floor 10", units: [{ name: "Apt 1002" }] },
  { floor: "Floor 9", units: [{ name: "Apt 901" }, { name: "Apt 902" }, { name: "Room 903" }] },
  { floor: "Floor 8", units: [{ name: "Apt 801" }, { name: "Apt 802" }] },
  { floor: "Floor 7", units: [{ name: "Apt 701" }, { name: "Apt 702" }] },
  { floor: "Floor 6", units: [{ name: "Apt 601" }, { name: "Apt 602" }] },
  { floor: "Floor 5", units: [{ name: "Apt 501" }, { name: "Apt 502" }] },
  { floor: "Floor 4", units: [{ name: "Apt 401" }, { name: "Apt 402" }] },
  { floor: "Floor 3", units: [{ name: "Apt 301" }, { name: "Apt 302" }] },
  { floor: "Floor 2", units: [{ name: "Apt 201" }, { name: "Apt 202" }] },
  { floor: "Floor 1", units: [{ name: "Apt 102" }] },
  { floor: "Parking", units: [{ name: "Parking 1" }, { name: "Parking 2" }] },
];
