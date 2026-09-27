import type { StaticImageData } from "next/image";
import { slugify } from "@/lib/slugify";

import estacionTotalTorre from "@/assets/fotos/estacion-total-torre.webp";
import medidorTierra from "@/assets/fotos/medidor-tierra.webp";
import torqueBasePoste from "@/assets/fotos/torque-base-poste.webp";
import medicionBaseTorre from "@/assets/fotos/medicion-base-torre.webp";
import vernier from "@/assets/fotos/vernier.webp";
import estacionTotalSitio from "@/assets/fotos/estacion-total-sitio.webp";
import llaveTorque from "@/assets/fotos/llave-torque.webp";
import amperimetroGancho from "@/assets/fotos/amperimetro-gancho.webp";
import medicionCable from "@/assets/fotos/medicion-cable.webp";
import medicionAzotea from "@/assets/fotos/medicion-azotea.webp";
import gruaMonopolo from "@/assets/fotos/grua-monopolo.webp";
import seccionMonopolo from "@/assets/fotos/seccion-monopolo.webp";
import monopoloAntenas from "@/assets/fotos/monopolo-antenas.webp";
import izajeMonopolo from "@/assets/fotos/izaje-monopolo.webp";
import tecnicoMonopolo from "@/assets/fotos/tecnico-monopolo.webp";
import bridaMonopolo from "@/assets/fotos/brida-monopolo.webp";
import baseTorre from "@/assets/fotos/base-torre.webp";
import torreCelosia from "@/assets/fotos/torre-celosia.webp";
import baseTorreTierra from "@/assets/fotos/base-torre-tierra.webp";
import escalerillaCables from "@/assets/fotos/escalerilla-cables.webp";
import radioTorreCampo from "@/assets/fotos/radio-torre-campo.webp";
import radioTorre from "@/assets/fotos/radio-torre.webp";
import radioConectores from "@/assets/fotos/radio-conectores.webp";
import antenaPanel from "@/assets/fotos/antena-panel.webp";
import antenaPanelCielo from "@/assets/fotos/antena-panel-cielo.webp";
import gabineteRack from "@/assets/fotos/gabinete-rack.webp";
import barrasTierra from "@/assets/fotos/barras-tierra.webp";
import radioMastilCiudad from "@/assets/fotos/radio-mastil-ciudad.webp";
import jumperRadio from "@/assets/fotos/jumper-radio.webp";
import gabineteAbierto from "@/assets/fotos/gabinete-abierto.webp";
import conectorMastil from "@/assets/fotos/conector-mastil.webp";
import cablesEtiquetados from "@/assets/fotos/cables-etiquetados.webp";
import transformadorPoste from "@/assets/fotos/transformador-poste.webp";
import subestacionPedestal from "@/assets/fotos/subestacion-pedestal.webp";
import subestacionPoste from "@/assets/fotos/subestacion-poste.webp";
import lineaAerea from "@/assets/fotos/linea-aerea.webp";
import camionGrua from "@/assets/fotos/camion-grua.webp";
import equipoEmbalado from "@/assets/fotos/equipo-embalado.webp";
import mastilTecnico from "@/assets/fotos/mastil-tecnico.webp";
import mastilAscenso from "@/assets/fotos/mastil-ascenso.webp";
import mastilEquipo from "@/assets/fotos/mastil-equipo.webp";
import mastilTrabajo from "@/assets/fotos/mastil-trabajo.webp";
import mastilAntenas from "@/assets/fotos/mastil-antenas.webp";
import torreRojaBlanca from "@/assets/fotos/torre-roja-blanca.webp";
import torreAntenas from "@/assets/fotos/torre-antenas.webp";
import porton from "@/assets/fotos/porton.webp";
import muroBlock from "@/assets/fotos/muro-block.webp";
import casetaTorre from "@/assets/fotos/caseta-torre.webp";
import impermeabilizacion from "@/assets/fotos/impermeabilizacion.webp";
import azotea from "@/assets/fotos/azotea.webp";
import deshierbe from "@/assets/fotos/deshierbe.webp";

export type Photo = {
  src: StaticImageData;
  alt: string;
  position?: string;
};

export type ItemGroup = {
  title?: string;
  items: string[];
};

export type CategoryId = "telecom" | "electro" | "civil" | "mantenimiento";

export type Service = {
  slug: string;
  name: string;
  category: CategoryId;
  variant?: "fiber";
  intro?: string;
  groups: ItemGroup[];
  photos: Photo[];
};

const data: Omit<Service, "slug">[] = [
  {
    name: "Dictamen de torre",
    category: "telecom",
    groups: [
      {
        items: [
          "Revisión general de la estructura",
          "Análisis de fuerza de vientos",
          "Estudio de verticalidad con estación total",
          "Análisis de esfuerzos y desplazamientos",
          "Revisión detallada de base y soportes",
          "Seguridad estructural",
          "Sistema de tierras",
        ],
      },
    ],
    photos: [
      { src: estacionTotalTorre, alt: "Estación total frente a torre para estudio de verticalidad" },
      { src: medidorTierra, alt: "Medidor de resistencia de tierra conectado en base de torre" },
      { src: torqueBasePoste, alt: "Aplicación de torque a tornillería en base de poste" },
      { src: medicionBaseTorre, alt: "Medición en la base de una torre" },
      { src: vernier, alt: "Medición de espesor con vernier en torre" },
      { src: estacionTotalSitio, alt: "Estación total en sitio junto a torre" },
      { src: llaveTorque, alt: "Llave de torque sobre elemento de torre" },
      { src: amperimetroGancho, alt: "Medición con amperímetro de gancho" },
      { src: medicionCable, alt: "Instrumento de medición montado en cable de torre" },
      { src: medicionAzotea, alt: "Instrumento de medición en torre sobre azotea" },
    ],
  },
  {
    name: "Instalación de torres y sitios celulares",
    category: "telecom",
    intro:
      "Instalación y mantenimiento preventivo y correctivo para torres de telecomunicaciones y sitios celulares de operadores, con cobertura geográfica nacional.",
    groups: [],
    photos: [
      { src: gruaMonopolo, alt: "Grúa en la parte alta de un monopolo con antenas" },
      { src: seccionMonopolo, alt: "Grúa izando una sección de monopolo" },
      { src: monopoloAntenas, alt: "Monopolo con antenas instaladas" },
      { src: izajeMonopolo, alt: "Izaje de sección de monopolo en sitio" },
      { src: tecnicoMonopolo, alt: "Técnico con arnés en sección de monopolo" },
      { src: bridaMonopolo, alt: "Brida de unión en monopolo" },
    ],
  },
  {
    name: "Servicios especializados en radio bases",
    category: "telecom",
    groups: [
      {
        title: "Mantenimiento de torre",
        items: ["Pintura general", "Cambio de tornillería", "Torque de tornillería", "Refuerzo estructural", "Inventarios de antenas"],
      },
      {
        title: "Reparación y adecuación de sistema de tierras",
        items: [
          "Estudio de resistividad",
          "Revisión de soldaduras, estado general de electrodos y pararrayos, con reporte gráfico y fotográfico",
          "Instalación de pararrayos",
          "Cálculo e implementación de mallas",
        ],
      },
    ],
    photos: [
      { src: baseTorre, alt: "Base de torre con tornillería de anclaje" },
      { src: torreCelosia, alt: "Torre de celosía con vista al campo" },
      { src: baseTorreTierra, alt: "Base de torre con conexión a tierra" },
      { src: escalerillaCables, alt: "Escalerilla con cableado en sitio" },
    ],
  },
  {
    name: "Radiofrecuencia y cambio de antenas en radio bases",
    category: "telecom",
    groups: [],
    photos: [
      { src: radioTorreCampo, alt: "Equipo de radio en torre con vista al campo" },
      { src: radioTorre, alt: "Unidad de radio instalada en torre" },
      { src: radioConectores, alt: "Conectores en equipo de radio" },
      { src: antenaPanel, alt: "Antena de panel y equipo montados en mástil" },
      { src: antenaPanelCielo, alt: "Antena de panel en mástil" },
      { src: gabineteRack, alt: "Gabinete con equipo y cableado" },
      { src: barrasTierra, alt: "Barras con conexiones de cableado" },
      { src: radioMastilCiudad, alt: "Equipo de radio en mástil con vista a la ciudad" },
      { src: jumperRadio, alt: "Conexión de cable a equipo de radio" },
      { src: gabineteAbierto, alt: "Gabinete de equipo abierto en sitio" },
      { src: conectorMastil, alt: "Conector en mástil de antena" },
      { src: cablesEtiquetados, alt: "Cables etiquetados junto a equipo" },
    ],
  },
  {
    name: "Fibra óptica",
    category: "telecom",
    variant: "fiber",
    intro:
      "Redes, productos y servicios de banda ancha, integración de servicios de voz, datos y video, e internet de alta capacidad por medios alámbricos e inalámbricos.",
    groups: [
      {
        items: [
          "Construcción de fibra óptica",
          "Instalación y mantenimiento de fibra óptica",
          "Planta externa: redes principales, secundarias y ramales",
          "Planta interna",
          "Voz por IP",
          "Pruebas de operación con medidores OTDR, analizadores de espectro óptico y medidores de potencia",
          "Personal certificado para mantenimientos preventivos, correctivos y emergencias",
        ],
      },
    ],
    photos: [],
  },
  {
    name: "Electromecánica y subestaciones",
    category: "electro",
    intro:
      "Diseño de instalaciones eléctricas, sistemas de distribución aéreos y subterráneos en media y baja tensión y sistemas de tierras; diseño e instalación de subestaciones eléctricas hasta 1000 kVA. Para el sector industrial hacemos ampliaciones de carga y reubicación de equipos y máquinas con sus alimentadores.",
    groups: [
      {
        title: "Mantenimiento a sistemas eléctricos y subestaciones",
        items: [
          "Más de 15 años de experiencia en instalaciones electromecánicas, ampliaciones de áreas, aumentos de carga y reubicación de equipos y máquinas con sus alimentadores",
          "Más de 120 subestaciones instaladas tipo poste, pedestal y azotea, de 15 kVA a 1000 kVA, en toda la República Mexicana",
          "Más de 150 proyectos de ingeniería realizados",
          "Plantas de emergencia",
          "Administración de proyectos que ofrece ahorro en tiempo y dinero, asegurando la funcionalidad y calidad del proyecto",
        ],
      },
      {
        title: "Aire acondicionado",
        items: [
          "Ingeniería, suministro, instalación y mantenimiento o reparación de sistemas de aire acondicionado en radio bases, residencias e industria",
        ],
      },
      {
        title: "Capacitación de nuestro personal",
        items: [
          "Entendiendo la norma: curso taller para aspirantes a diseñadores y verificadores eléctricos, impartido por el CIMENL",
          "Elaboración de proyectos de líneas y redes eléctricas, impartido por CFE",
          "Protección contra descargas atmosféricas: marco normativo",
        ],
      },
      {
        title: "Membresías",
        items: [
          "ACEN (Asociación de Contratistas Eléctricos del Noreste, A.C.)",
          "COPARMEX (Confederación Patronal de la República Mexicana)",
          "CAINTRA (Cámara de la Industria de Transformación de Nuevo León)",
          "CEM (Centro Empresarial Mexicano)",
        ],
      },
    ],
    photos: [
      { src: transformadorPoste, alt: "Transformador de 15 kVA montado en poste" },
      { src: subestacionPedestal, alt: "Subestación tipo pedestal" },
      { src: subestacionPoste, alt: "Técnico en poste con transformador", position: "50% 35%" },
      { src: lineaAerea, alt: "Técnico trabajando en línea aérea", position: "50% 30%" },
      { src: camionGrua, alt: "Camión grúa en camino con árboles", position: "50% 70%" },
      { src: equipoEmbalado, alt: "Equipo eléctrico embalado bajo techumbre" },
      { src: mastilTecnico, alt: "Técnico trabajando en la parte alta de un mástil" },
      { src: mastilAscenso, alt: "Técnico ascendiendo por un mástil" },
      { src: mastilEquipo, alt: "Equipo en la parte alta de un mástil" },
      { src: mastilTrabajo, alt: "Técnico en mástil con equipo" },
      { src: mastilAntenas, alt: "Mástil con antenas y equipo" },
      { src: torreRojaBlanca, alt: "Torre roja y blanca" },
      { src: torreAntenas, alt: "Torre con antenas" },
    ],
  },
  {
    name: "Mantenimiento de obra civil",
    category: "civil",
    intro: "Obra civil menor y mayor en sitios.",
    groups: [
      {
        items: [
          "Reparación, pintura y cambio de portones de acceso",
          "Pintura general de predio",
          "Impermeabilización",
          "Limpieza y deshierbe de predios",
          "Instalación de malla ciclónica",
        ],
      },
    ],
    photos: [
      { src: porton, alt: "Pintura de portón de acceso" },
      { src: muroBlock, alt: "Muro de block con puerta de acceso" },
      { src: casetaTorre, alt: "Caseta de sitio junto a torre" },
      { src: impermeabilizacion, alt: "Azotea impermeabilizada con cableado" },
      { src: azotea, alt: "Azotea de sitio con cableado" },
      { src: deshierbe, alt: "Trabajador deshierbando el terreno de un sitio", position: "50% 60%" },
    ],
  },
];

export const services: Service[] = data.map((service) => ({ ...service, slug: slugify(service.name) }));

export type Category = {
  id: CategoryId;
  name: string;
  description: string;
  target: string;
  photo: Photo;
};

export const categories: Category[] = [
  {
    id: "telecom",
    name: "Telecomunicaciones a sitios",
    description: "Dictamen de torre, instalación de torres, radio bases, radiofrecuencia, cambio de antenas y fibra óptica.",
    target: slugify("Dictamen de torre"),
    photo: { src: gruaMonopolo, alt: "" },
  },
  {
    id: "electro",
    name: "Electromecánica",
    description: "Instalaciones eléctricas, subestaciones hasta 1000 kVA, plantas de emergencia y aire acondicionado.",
    target: slugify("Electromecánica y subestaciones"),
    photo: { src: transformadorPoste, alt: "" },
  },
  {
    id: "civil",
    name: "Obra civil",
    description: "Obra civil menor y mayor: portones, pintura, impermeabilización, limpieza de predios y malla ciclónica.",
    target: slugify("Mantenimiento de obra civil"),
    photo: { src: porton, alt: "" },
  },
  {
    id: "mantenimiento",
    name: "Mantenimiento básico",
    description: "Mantenimiento preventivo y correctivo, con personal especializado para la atención de contingencias.",
    target: slugify("Servicios especializados en radio bases"),
    photo: { src: torqueBasePoste, alt: "" },
  },
];

export function categoryName(id: CategoryId): string {
  return categories.find((category) => category.id === id)?.name ?? "";
}
