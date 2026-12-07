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
const m13 = (file: string) => img('moreras-13', file);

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
    start: 'entrada',
    idealista: 'https://www.idealista.com/inmueble/109141144/',
    scenes: [
      {
        id: 'entrada', title: 'Entrada y salón', img: m13('entrada'), w: L, h: S,
        hotspots: [
          { x: 0.29, y: 0.62, to: 'escritorio', label: 'Escritorio' },
          { x: 0.6, y: 0.7, to: 'salon-entrada', label: 'Salón' },
        ],
      },
      {
        id: 'salon-entrada', title: 'Salón', img: m13('salon-entrada'), w: L, h: S,
        hotspots: [
          { x: 0.37, y: 0.55, to: 'entrada', label: 'Puerta de entrada' },
          { x: 0.53, y: 0.63, to: 'escritorio', label: 'Escritorio' },
        ],
      },
      {
        id: 'escritorio', title: 'Escritorio', img: m13('escritorio'), w: L, h: S,
        hotspots: [
          { x: 0.75, y: 0.7, to: 'salon', label: 'Salón' },
        ],
      },
      {
        id: 'salon', title: 'Salón y cocina', img: m13('salon'), w: L, h: S,
        hotspots: [
          { x: 0.68, y: 0.6, to: 'cocina', label: 'Cocina' },
          { x: 0.79, y: 0.52, to: 'armario', label: 'Dormitorio' },
          { x: 0.9, y: 0.66, to: 'comedor', label: 'Mesa' },
        ],
      },
      {
        id: 'salon-fondo', title: 'Salón, vista al fondo', img: m13('salon-fondo'), w: L, h: S,
        hotspots: [
          { x: 0.42, y: 0.58, to: 'cocina-frontal', label: 'Cocina y dormitorio' },
          { x: 0.56, y: 0.68, to: 'comedor', label: 'Mesa' },
        ],
      },
      {
        id: 'comedor', title: 'Mesa, vista a la entrada', img: m13('comedor'), w: L, h: S,
        hotspots: [
          { x: 0.44, y: 0.55, to: 'entrada', label: 'Entrada' },
          { x: 0.6, y: 0.64, to: 'salon', label: 'Salón' },
        ],
      },
      {
        id: 'cocina-salon', title: 'Cocina, vista al salón', img: m13('cocina-salon'), w: L, h: S,
        hotspots: [
          { x: 0.12, y: 0.55, to: 'entrada', label: 'Entrada' },
          { x: 0.33, y: 0.65, to: 'salon', label: 'Salón' },
        ],
      },
      {
        id: 'cocina', title: 'Cocina', img: m13('cocina'), w: L, h: S,
        hotspots: [
          { x: 0.1, y: 0.6, to: 'salon-fondo', label: 'Salón' },
          { x: 0.71, y: 0.62, to: 'armario', label: 'Dormitorio' },
          { x: 0.79, y: 0.45, to: 'bano-lavadora', label: 'Baño' },
        ],
      },
      {
        id: 'cocina-frontal', title: 'Cocina y separador', img: m13('cocina-frontal'), w: L, h: S,
        hotspots: [
          { x: 0.6, y: 0.43, to: 'bano-puerta', label: 'Baño' },
          { x: 0.62, y: 0.66, to: 'cama', label: 'Dormitorio' },
          { x: 0.82, y: 0.72, to: 'comedor', label: 'Mesa' },
        ],
      },
      {
        id: 'cocina-dormitorio', title: 'Cocina, vista al dormitorio', img: m13('cocina-dormitorio'), w: L, h: S,
        hotspots: [
          { x: 0.3, y: 0.6, to: 'detalle-cocina', label: 'Ver de cerca', kind: 'look' },
          { x: 0.82, y: 0.62, to: 'cama', label: 'Dormitorio' },
        ],
      },
      {
        id: 'detalle-cocina', title: 'Detalle de la cocina', img: m13('detalle-cocina'), w: L, h: S,
        hotspots: [
          { x: 0.5, y: 0.68, to: 'cocina-dormitorio', label: 'Volver' },
        ],
      },
      {
        id: 'armario', title: 'Dormitorio y armario', img: m13('armario'), w: L, h: S,
        hotspots: [
          { x: 0.84, y: 0.55, to: 'bano-lavadora', label: 'Baño' },
          { x: 0.42, y: 0.66, to: 'dormitorio-entrada', label: 'Mirar hacia la entrada' },
        ],
      },
      {
        id: 'cama', title: 'Cama', img: m13('cama'), w: L, h: S,
        hotspots: [
          { x: 0.08, y: 0.5, to: 'cocina-dormitorio', label: 'Cocina' },
          { x: 0.9, y: 0.5, to: 'armario', label: 'Armario' },
        ],
      },
      {
        id: 'dormitorio-entrada', title: 'Dormitorio, vista a la entrada', img: m13('dormitorio-entrada'), w: L, h: S,
        hotspots: [
          { x: 0.43, y: 0.52, to: 'entrada', label: 'Entrada' },
          { x: 0.58, y: 0.6, to: 'cocina-dormitorio', label: 'Cocina' },
        ],
      },
      {
        id: 'dormitorio', title: 'Dormitorio', img: m13('dormitorio'), w: S, h: L,
        hotspots: [
          { x: 0.2, y: 0.5, to: 'entrada', label: 'Entrada' },
          { x: 0.45, y: 0.6, to: 'cocina', label: 'Cocina' },
        ],
      },
      {
        id: 'bano-lavadora', title: 'Baño', img: m13('bano-lavadora'), w: L, h: S,
        hotspots: [
          { x: 0.25, y: 0.55, to: 'ducha', label: 'Ducha' },
          { x: 0.48, y: 0.6, to: 'lavabo', label: 'Lavabo', kind: 'look' },
        ],
      },
      {
        id: 'bano-puerta', title: 'Baño, vista a la puerta', img: m13('bano-puerta'), w: L, h: S,
        hotspots: [
          { x: 0.37, y: 0.6, to: 'lavabo', label: 'Lavabo', kind: 'look' },
          { x: 0.86, y: 0.5, to: 'armario', label: 'Dormitorio' },
        ],
      },
      {
        id: 'lavabo', title: 'Lavabo', img: m13('lavabo'), w: L, h: S,
        hotspots: [
          { x: 0.25, y: 0.5, to: 'ducha', label: 'Ducha' },
        ],
      },
      {
        id: 'ducha', title: 'Ducha', img: m13('ducha'), w: L, h: S,
        hotspots: [
          { x: 0.85, y: 0.62, to: 'bano-puerta', label: 'Salir del baño' },
        ],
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
