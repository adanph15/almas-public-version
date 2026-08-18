import type { CategorySlug, Product } from "@/types/Product";

export interface CategoryContent {
  // HERO
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;

  // GRID
  products: Product[];

  // INFO
  infoTitle: string;
  infoDescription: string;
  infoParagraphs: string[];

  // CTA
  ctaTitle: string;
}

export const categoryData: Record<CategorySlug, CategoryContent> = {
  pavimentos: {
    heroTitle: "Pavimentos",
    heroSubtitle:
      "Renueva tus espacios con pavimentos que combinan diseño y rendimiento. Elige entre una amplia variedad de estilos, texturas y materiales pensados para transformar cualquier ambiente con elegancia y funcionalidad.",
    heroImage: "/img/pavimentos-hero.jpg",

    products: [
      {
        id: "p1",
        slug: "roble-llanos",
        title: "Roble Llanos",
        price: 29.48,
        priceUnit: "m²",
        image: "/2.jpg",
        description:
          "Destaca por sus tonos roble medios y naturales que aportan equilibrio, elegancia y calidez al espacio.",
        onStock: true,
        category: "pavimentos",
        featured: true,
      },
      {
        id: "p2",
        slug: "roble-cali",
        title: "Roble Cali",
        price: 29.48,
        priceUnit: "m²",
        image: "/3.jpg",
        description:
          "Color versátil que permite crear ambientes modernos y acogedores, combinando con estilos contemporáneos o clásicos.",
        onStock: false,
        category: "pavimentos",
      },
      {
        id: "p3",
        slug: "roble-medellin",
        title: "Roble Medellín",
        price: 29.48,
        priceUnit: "m²",
        image: "/4.jpg",
        description:
          "Tonos cálidos y textura natural que aportan armonía en cualquier estancia.",
        onStock: true,
        category: "pavimentos",
        featured: true,
      },
      {
        id: "p4",
        slug: "roble-santander",
        title: "Roble Santander",
        price: 29.48,
        priceUnit: "m²",
        image: "/5.jpg",
        description:
          "Acabado moderno y elegante, ideal para espacios amplios y luminosos.",
        onStock: true,
        category: "pavimentos",
      },
      {
        id: "p5",
        slug: "roble-valle",
        title: "Roble Valle",
        price: 29.48,
        priceUnit: "m²",
        image: "/6.jpg",
        description:
          "Diseño equilibrado que combina con estilos nórdicos y minimalistas.",
        onStock: false,
        category: "pavimentos",
      },
      {
        id: "p6",
        slug: "beige-alameda",
        title: "Beige Alameda",
        price: 29.48,
        priceUnit: "m²",
        image: "/7.jpg",
        description: "Tono beige suave que aporta serenidad y amplitud visual.",
        onStock: false,
        category: "pavimentos",
      },
      {
        id: "p7",
        slug: "gris-penol",
        title: "Gris Peñol",
        price: 29.48,
        priceUnit: "m²",
        image: "/8.jpg",
        description:
          "Acabado gris moderno ideal para ambientes industriales o contemporáneos.",
        onStock: false,
        category: "pavimentos",
      },
      {
        id: "p8",
        slug: "gris-pereira",
        title: "Gris Pereira",
        price: 29.48,
        priceUnit: "m²",
        image: "/9.jpg",
        description:
          "Tono gris neutro que combina con cualquier estilo decorativo.",
        onStock: false,
        category: "pavimentos",
      },
    ],

    infoTitle: "Pavimentos diseñados para durar",
    infoDescription: "Nuestros pavimentos combinan resistencia, estabilidad y diseño.",
    infoParagraphs: [
      "Seleccionamos materiales certificados para garantizar un rendimiento óptimo.",
      "Disponemos de colecciones en laminado, vinílico SPC y madera técnica.",
    ],
    ctaTitle: "Ver pavimentos",
  },

  "rodapies-perfiles": {
    heroTitle: "Rodapiés y Perfiles",
    heroSubtitle: "Detalles que marcan la diferencia",
    heroImage: "/img/rodapies-hero.jpg",

    products: [
      {
        id: "r1",
        slug: "rodapie-blanco-lacado",
        title: "Rodapié Blanco Lacado",
        price: 12.9,
        priceUnit: "ml",
        image: "",
        description:
          "Rodapié resistente a golpes y humedad, acabado lacado premium.",
        onStock: true,
        category: "rodapies-perfiles",
        featured: true,
      },
      {
        id: "r2",
        slug: "perfil-transicion-aluminio",
        title: "Perfil de Transición Aluminio",
        price: 8.5,
        priceUnit: "ml",
        image: "",
        description: "Ideal para unir pavimentos de diferentes alturas.",
        onStock: true,
        category: "rodapies-perfiles",
      },
      {
        id: "r3",
        slug: "rodapie-roble-natural",
        title: "Rodapié Roble Natural",
        price: 14.2,
        priceUnit: "ml",
        image: "",
        description:
          "Perfecto para combinar con suelos laminados de tonos cálidos.",
        onStock: false,
        category: "rodapies-perfiles",
      },
    ],

    infoTitle: "Acabados perfectos para tu hogar",
    infoDescription:
      "Rodapiés y perfiles diseñados para complementar cualquier pavimento.",
    infoParagraphs: [
      "Fabricados con materiales resistentes y fáciles de instalar.",
      "Disponibles en múltiples acabados para combinar con tu estilo.",
    ],
    ctaTitle: "Ver rodapiés",
  },

  "paneles-decorativos": {
    heroTitle: "Paneles Decorativos",
    heroSubtitle: "Transforma tus paredes",
    heroImage: "/img/paneles-hero.jpg",

    products: [
      {
        id: "pd1",
        slug: "panel-acustico-nogal",
        title: "Panel Acústico Nogal",
        price: 49.9,
        priceUnit: "unidad",
        image: "",
        description:
          "Panel decorativo con absorción acústica y acabado en nogal.",
        onStock: true,
        category: "paneles-decorativos",
        featured: true,
      },
      {
        id: "pd2",
        slug: "panel-3d-blanco",
        title: "Panel 3D Blanco",
        price: 39.5,
        priceUnit: "unidad",
        image: "",
        description: "Panel 3D moderno para paredes minimalistas.",
        onStock: true,
        category: "paneles-decorativos",
      },
      {
        id: "pd3",
        slug: "panel-lamas-roble",
        title: "Panel Lamas Roble",
        price: 45,
        priceUnit: "unidad",
        image: "",
        description:
          "Lamas verticales para un efecto elegante y contemporáneo.",
        onStock: false,
        category: "paneles-decorativos",
      },
    ],

    infoTitle: "Diseño y funcionalidad",
    infoDescription:
      "Paneles decorativos para dar personalidad a cualquier estancia.",
    infoParagraphs: [
      "Opciones acústicas, 3D y lamas de madera.",
      "Instalación rápida y mantenimiento mínimo.",
    ],
    ctaTitle: "Ver paneles",
  },

  "jardines-verticales": {
    heroTitle: "Jardines Verticales",
    heroSubtitle: "Naturaleza sin mantenimiento",
    heroImage: "/img/jardines-hero.jpg",

    products: [
      {
        id: "j1",
        slug: "jardin-vertical-selva",
        title: "Jardín Vertical Selva",
        price: 89.9,
        priceUnit: "unidad",
        image: "",
        description:
          "Panel vegetal artificial con efecto selvático realista.",
        onStock: true,
        category: "jardines-verticales",
        featured: true,
      },
      {
        id: "j2",
        slug: "jardin-vertical-musgo-premium",
        title: "Jardín Vertical Musgo Premium",
        price: 79.9,
        priceUnit: "unidad",
        image: "",
        description: "Musgo artificial de alta densidad para interiores.",
        onStock: true,
        category: "jardines-verticales",
      },
      {
        id: "j3",
        slug: "jardin-vertical-mediterraneo",
        title: "Jardín Vertical Mediterráneo",
        price: 95,
        priceUnit: "unidad",
        image: "",
        description:
          "Combinación de plantas mediterráneas artificiales.",
        onStock: false,
        category: "jardines-verticales",
      },
    ],

    infoTitle: "Verde que inspira",
    infoDescription:
      "Jardines verticales artificiales de alta calidad.",
    infoParagraphs: [
      "Aportan frescura y estilo a cualquier espacio.",
      "No requieren riego ni mantenimiento.",
    ],
    ctaTitle: "Ver jardines",
  },
};
