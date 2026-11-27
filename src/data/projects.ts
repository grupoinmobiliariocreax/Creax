import type { Translation } from "@/i18n/LanguageProvider";
import type { Project } from "@/types/project";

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
    area: "desde 77 m²",
    startingPrice: "S/ 150,000",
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
    },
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
    },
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
    image: "/images/eterna_primavera.png",
    imageAlt: "Fachada del proyecto residencial Eterna Primavera",
    cardImage: "/images/eterna_primavera.png",
    area: "20 departamentos",
    areaLabel: "Unidades",
    startingPrice: "S/ 150,000",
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
      availableUnits: 5,
      soldOrReservedUnits: 15,
      floors: [
        {
          floor: "Piso 10",
          units: [
            {
              name: "Depa 1001",
              details: "95 m² · Interior · S/ 220,000",
              status: "Disponible",
            },
            {
              name: "Depa 1002",
              details: "77 m² · Panorámico",
              status: "Vendido",
            },
          ],
        },
        {
          floor: "Piso 9",
          units: [
            {
              name: "Depa 901",
              details: "77 m² · Panorámico · S/ 200,000",
              status: "Disponible",
            },
            {
              name: "Depa 902",
              details: "84 m² · Interior · S/ 180,000",
              status: "Disponible",
            },
          ],
        },
        {
          floor: "Piso 8",
          units: [
            {
              name: "Depa 801",
              details: "77 m² · Panorámico",
              status: "Vendido",
            },
            {
              name: "Depa 802",
              details: "84 m² · Interior",
              status: "Vendido",
            },
          ],
        },
        {
          floor: "Piso 7",
          units: [
            {
              name: "Depa 701",
              details: "77 m² · Panorámico · S/ 170,000",
              status: "Disponible",
            },
            {
              name: "Depa 702",
              details: "84 m² · Interior",
              status: "Vendido",
            },
          ],
        },
        {
          floor: "Pisos 1 al 6",
          units: [
            {
              name: "10 Unidades (Pisos 1-6)",
              details: "10 departamentos · Vendidos / Reservados",
              status: "Pre-vendidos",
            },
          ],
        },
      ],
    },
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
    },
  },
];

/** Textos en inglés de los proyectos (mismo orden que featuredProjects). */
export const featuredProjectsEn: Translation<Project[]> = [
  {
    status: "Under construction",
    imageAlt: "Aura Signature residential building at sunset",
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
    },
  },
  {
    status: "Under construction",
    imageAlt: "Facade of the Prime Tower residential building",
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
        {
          floor: "Floor 10",
          units: [
            { name: "Apt 1001", details: "95 m² · Interior · S/ 220,000" },
            { name: "Apt 1002", details: "77 m² · Panoramic" },
          ],
        },
        {
          floor: "Floor 9",
          units: [
            { name: "Apt 901", details: "77 m² · Panoramic · S/ 200,000" },
            { name: "Apt 902", details: "84 m² · Interior · S/ 180,000" },
          ],
        },
        {
          floor: "Floor 8",
          units: [
            { name: "Apt 801", details: "77 m² · Panoramic" },
            { name: "Apt 802", details: "84 m² · Interior" },
          ],
        },
        {
          floor: "Floor 7",
          units: [
            { name: "Apt 701", details: "77 m² · Panoramic · S/ 170,000" },
            { name: "Apt 702", details: "84 m² · Interior" },
          ],
        },
        {
          floor: "Floors 1 to 6",
          units: [{ name: "10 Units (Floors 1-6)", details: "10 apartments · Sold / Reserved" }],
        },
      ],
    },
  },
  {
    status: "Under construction",
    imageAlt: "Facade of the Yurimaguas River residential project",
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
    },
  },
];
