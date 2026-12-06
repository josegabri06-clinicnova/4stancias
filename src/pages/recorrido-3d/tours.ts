// Recorridos virtuales: cada escena es una foto real; los puntos (x, y) son
// fracciones de la foto (0–1) donde está la puerta o el paso a otra estancia.

export type Hotspot = {
  x: number;
  y: number;
  to: string;
  label: string;
  kind?: 'door' | 'look';
};

export type Scene = {
  id: string;
  title: string;
  img: string;
  w: number;
  h: number;
  hotspots: Hotspot[];
};

export type Tour = {
  slug: string;
  name: string;
  area: string;
  start: string;
  scenes: Scene[];
  idealista?: string;
};

export type TourListing = {
  slug: string;
  name: string;
  area: string;
  available: boolean;
};

const img = (slug: string, file: string) =>
  `${import.meta.env.BASE_URL}recorrido/${slug}/${file}.jpg`;

const L = 1600;
const S = 1066;
const m8 = (file: string) => img('moreras-8', file);
const m12 = (file: string) => img('moreras-12', file);
// Fotos que ya usa la web en la página de Moreras
const web = (id: string) => `https://static.readdy.ai/image/0b264fabe3cbe6b589542eff2ec9fe25/${id}.jpeg`;

export const tours: Tour[] = [
  {
    slug: 'moreras-8',
    name: 'Moreras 8',
    area: 'El Puntal, Murcia · 42 m²',
    start: 'fachada',
    idealista: 'https://www.idealista.com/inmueble/109136174/',
    scenes: [
      {
        id: 'fachada', title: 'Fachada', img: m8('fachada'), w: L, h: S,
        hotspots: [
          { x: 0.49, y: 0.5, to: 'cocina-salon', label: 'Entrar' },
          { x: 0.3, y: 0.62, to: 'terraza', label: 'Terraza' },
        ],
      },
      {
        id: 'terraza', title: 'Terraza', img: m8('terraza'), w: L, h: S,
        hotspots: [
          { x: 0.9, y: 0.42, to: 'cocina-salon', label: 'Entrar a la vivienda' },
          { x: 0.2, y: 0.56, to: 'fachada', label: 'Volver a la calle' },
        ],
      },
      {
        id: 'cocina-salon', title: 'Cocina y salón', img: m8('cocina-salon'), w: L, h: S,
        hotspots: [
          { x: 0.27, y: 0.55, to: 'cocina', label: 'Cocina' },
          { x: 0.8, y: 0.7, to: 'sofa', label: 'Zona de estar' },
        ],
      },
      {
        id: 'cocina', title: 'Cocina', img: m8('cocina'), w: L, h: S,
        hotspots: [
          { x: 0.07, y: 0.5, to: 'fachada', label: 'Salir a la calle' },
          { x: 0.88, y: 0.55, to: 'salon-entrada', label: 'Salón' },
        ],
      },
      {
        id: 'salon-entrada', title: 'Salón', img: m8('salon-entrada'), w: L, h: S,
        hotspots: [
          { x: 0.49, y: 0.53, to: 'dormitorio-vestidor', label: 'Dormitorio' },
          { x: 0.66, y: 0.55, to: 'fachada', label: 'Puerta de entrada' },
          { x: 0.8, y: 0.75, to: 'cocina', label: 'Cocina' },
        ],
      },
      {
        id: 'sofa', title: 'Zona de estar', img: m8('sofa'), w: L, h: S,
        hotspots: [
          { x: 0.96, y: 0.55, to: 'dormitorio-vestidor', label: 'Dormitorio' },
        ],
      },
      {
        id: 'dormitorio-vestidor', title: 'Dormitorio y vestidor', img: m8('dormitorio-vestidor'), w: L, h: S,
        hotspots: [
          { x: 0.08, y: 0.5, to: 'cocina-salon', label: 'Cocina y salón' },
          { x: 0.62, y: 0.72, to: 'dormitorio', label: 'Cama' },
        ],
      },
      {
        id: 'dormitorio', title: 'Dormitorio', img: m8('dormitorio'), w: L, h: S,
        hotspots: [
          { x: 0.22, y: 0.55, to: 'dormitorio-cocina', label: 'Vestidor' },
          { x: 0.5, y: 0.38, to: 'cabecero', label: 'Ver de cerca', kind: 'look' },
          { x: 0.93, y: 0.55, to: 'dormitorio-bano', label: 'Hacia el baño' },
        ],
      },
      {
        id: 'dormitorio-cocina', title: 'Dormitorio, vista a la cocina', img: m8('dormitorio-cocina'), w: L, h: S,
        hotspots: [
          { x: 0.48, y: 0.55, to: 'cocina', label: 'Cocina' },
          { x: 0.25, y: 0.62, to: 'rincon-ventana', label: 'Rincón de lectura' },
          { x: 0.86, y: 0.68, to: 'dormitorio', label: 'Cama' },
        ],
      },
      {
        id: 'dormitorio-bano', title: 'Dormitorio, acceso al baño', img: m8('dormitorio-bano'), w: L, h: S,
        hotspots: [
          { x: 0.73, y: 0.55, to: 'bano', label: 'Baño' },
          { x: 0.4, y: 0.62, to: 'cama', label: 'Cama' },
          { x: 0.86, y: 0.7, to: 'rincon-ventana', label: 'Rincón de lectura' },
        ],
      },
      {
        id: 'cama', title: 'Dormitorio', img: m8('cama'), w: S, h: L,
        hotspots: [
          { x: 0.94, y: 0.55, to: 'bano', label: 'Baño' },
          { x: 0.33, y: 0.43, to: 'cabecero', label: 'Ver de cerca', kind: 'look' },
        ],
      },
      {
        id: 'cabecero', title: 'Detalle del dormitorio', img: m8('cabecero'), w: L, h: S,
        hotspots: [
          { x: 0.5, y: 0.72, to: 'dormitorio', label: 'Volver al dormitorio' },
        ],
      },
      {
        id: 'rincon-ventana', title: 'Rincón de lectura', img: m8('rincon-ventana'), w: L, h: S,
        hotspots: [
          { x: 0.39, y: 0.5, to: 'bano', label: 'Baño' },
          { x: 0.3, y: 0.72, to: 'dormitorio', label: 'Cama' },
        ],
      },
      {
        id: 'bano', title: 'Baño', img: m8('bano'), w: L, h: S,
        hotspots: [
          { x: 0.9, y: 0.5, to: 'ducha', label: 'Ducha' },
          { x: 0.06, y: 0.6, to: 'dormitorio-bano', label: 'Salir al dormitorio' },
        ],
      },
      {
        id: 'ducha', title: 'Ducha', img: m8('ducha'), w: L, h: S,
        hotspots: [
          { x: 0.06, y: 0.55, to: 'dormitorio-bano', label: 'Dormitorio' },
          { x: 0.6, y: 0.75, to: 'bano', label: 'Lavabo' },
        ],
      },
    ],
  },
  {
    slug: 'moreras-12',
    name: 'Moreras 12',
    area: 'El Puntal, Murcia · 40 m²',
    start: 'entrada',
    idealista: 'https://www.idealista.com/inmueble/109140761/',
    scenes: [
      {
        id: 'entrada', title: 'Salón y entrada', img: m12('entrada'), w: L, h: S,
        hotspots: [
          { x: 0.62, y: 0.72, to: 'sofa', label: 'Zona de estar' },
        ],
      },
      {
        id: 'sofa', title: 'Zona de estar', img: m12('sofa'), w: L, h: S,
        hotspots: [
          { x: 0.88, y: 0.6, to: 'dormitorio', label: 'Dormitorio' },
        ],
      },
      {
        id: 'salon-cocina', title: 'Salón y cocina', img: m12('salon-cocina'), w: L, h: S,
        hotspots: [
          { x: 0.4, y: 0.65, to: 'entrada', label: 'Salón' },
          { x: 0.72, y: 0.6, to: 'cocina', label: 'Cocina' },
        ],
      },
      {
        id: 'cocina', title: 'Cocina', img: m12('cocina'), w: L, h: S,
        hotspots: [
          { x: 0.12, y: 0.6, to: 'entrada', label: 'Salón y entrada' },
        ],
      },
      {
        id: 'cocina-dormitorio', title: 'Cocina, vista al dormitorio', img: m12('cocina-dormitorio'), w: L, h: S,
        hotspots: [
          { x: 0.73, y: 0.66, to: 'dormitorio', label: 'Dormitorio' },
          { x: 0.85, y: 0.55, to: 'bano', label: 'Baño' },
        ],
      },
      {
        id: 'dormitorio', title: 'Dormitorio', img: m12('dormitorio'), w: L, h: S,
        hotspots: [
          { x: 0.13, y: 0.5, to: 'entrada', label: 'Entrada' },
          { x: 0.35, y: 0.55, to: 'cocina', label: 'Cocina' },
          { x: 0.7, y: 0.5, to: 'cama', label: 'Ver la cama', kind: 'look' },
        ],
      },
      {
        id: 'cama-entrada', title: 'Dormitorio, vista a la entrada', img: m12('cama-entrada'), w: L, h: S,
        hotspots: [
          { x: 0.43, y: 0.5, to: 'entrada', label: 'Entrada' },
          { x: 0.57, y: 0.58, to: 'cocina', label: 'Cocina' },
        ],
      },
      {
        id: 'cama', title: 'Cama', img: m12('cama'), w: L, h: S,
        hotspots: [
          { x: 0.08, y: 0.5, to: 'cocina-dormitorio', label: 'Cocina' },
          { x: 0.92, y: 0.55, to: 'armario', label: 'Armario' },
        ],
      },
      {
        id: 'armario', title: 'Armario y vestidor', img: m12('armario'), w: L, h: S,
        hotspots: [
          { x: 0.4, y: 0.68, to: 'cama-entrada', label: 'Mirar hacia la entrada' },
          { x: 0.95, y: 0.5, to: 'bano', label: 'Baño' },
        ],
      },
      {
        id: 'bano', title: 'Baño', img: m12('bano'), w: L, h: S,
        hotspots: [
          { x: 0.13, y: 0.6, to: 'dormitorio', label: 'Dormitorio' },
          { x: 0.82, y: 0.62, to: 'ducha', label: 'Ducha' },
        ],
      },
      {
        id: 'ducha', title: 'Ducha', img: m12('ducha'), w: L, h: S,
        hotspots: [
          { x: 0.8, y: 0.55, to: 'dormitorio', label: 'Salir' },
          { x: 0.15, y: 0.62, to: 'bano', label: 'Lavabo' },
        ],
      },
    ],
  },
  {
    slug: 'moreras-13',
    name: 'Moreras 13',
    area: 'El Puntal, Murcia · 40 m²',
    start: 'dormitorio',
    idealista: 'https://www.idealista.com/inmueble/109141144/',
    scenes: [
      {
        id: 'dormitorio', title: 'Dormitorio', img: web('4581d7ec3eb35abe3e2048031189a4eb'), w: 2000, h: 1333,
        hotspots: [
          { x: 0.24, y: 0.55, to: 'salon', label: 'Salón' },
        ],
      },
      {
        id: 'salon', title: 'Salón', img: web('b4c553df8c4d6ca48cd9a075a6403b67'), w: 2000, h: 1333,
        hotspots: [
          { x: 0.28, y: 0.48, to: 'dormitorio', label: 'Dormitorio' },
        ],
      },
      {
        id: 'cocina', title: 'Cocina', img: web('fe2eefa3691e5ca44f313f0b951aecc5'), w: 2000, h: 1333,
        hotspots: [
          { x: 0.32, y: 0.6, to: 'salon', label: 'Salón' },
        ],
      },
      {
        id: 'bano', title: 'Baño', img: web('00dbde3b36610482cedad92127dfb4c5'), w: 2000, h: 1333,
        hotspots: [],
      },
    ],
  },
];

export const listings: TourListing[] = [
  { slug: 'moreras-8', name: 'Moreras 8', area: 'El Puntal, Murcia', available: true },
  { slug: 'moreras-12', name: 'Moreras 12', area: 'El Puntal, Murcia', available: true },
  { slug: 'moreras-13', name: 'Moreras 13', area: 'El Puntal, Murcia', available: true },
];

export const getTour = (slug?: string) => tours.find((t) => t.slug === slug);
