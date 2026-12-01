import type { ImageMetadata } from "astro";
import fuegoMuro from "../assets/fotos/fuego-muro.jpg";
import fuegoHorizontal from "../assets/fotos/fuego-horizontal.jpg";
import noCombustibilidad from "../assets/fotos/no-combustibilidad.jpg";
import extintores from "../assets/fotos/extintores.jpg";
import inspeccionEscalera from "../assets/fotos/inspeccion-escalera.jpg";
import transmitancia from "../assets/fotos/transmitancia.jpg";

export type TagId = "fire" | "test" | "norm" | "field" | "thermal";

export interface Project {
  title: string;
  description: string;
  image: ImageMetadata;
  alt: string;
  tags: TagId[];
}

// Ensayos e inspecciones ejecutados como laboratorista e inspector en IDIEM (1979–2023).
export const PROJECTS: Project[] = [
  {
    title: "Resistencia al fuego vertical",
    description:
      "Ensayos de muros, tabiques y puertas en horno vertical bajo NCh 935/1 y NCh 935/2, evaluando estabilidad, integridad y aislación térmica.",
    image: fuegoMuro,
    alt: "Panel expuesto al fuego durante un ensayo de resistencia al fuego en horno vertical",
    tags: ["fire", "test", "norm"],
  },
  {
    title: "Resistencia al fuego horizontal",
    description:
      "Ensayos de losas, techumbres y entrepisos bajo NCh 935/1, con control de temperaturas y registro del comportamiento del elemento.",
    image: fuegoHorizontal,
    alt: "Ensayo de resistencia al fuego en horno horizontal",
    tags: ["fire", "test", "norm"],
  },
  {
    title: "Comportamiento al fuego",
    description:
      "Ensayos de no combustibilidad y de comportamiento al fuego de plásticos flexibles y autosoportantes, telas, alfombras, maderas y barnices.",
    image: noCombustibilidad,
    alt: "Ensayo de no combustibilidad en horno de laboratorio",
    tags: ["fire", "test"],
  },
  {
    title: "Ensayo y certificación de extintores",
    description:
      "Ensayo, inspección y certificación de extintores desde los años 90, cuando IDIEM comenzó la certificación oficial de estos equipos.",
    image: extintores,
    alt: "Ensayo de extintor sobre un fuego de prueba",
    tags: ["fire", "test"],
  },
  {
    title: "Inspecciones en terreno",
    description:
      "Inspecciones a lo largo del país: resistencia al fuego de escaleras, aislación térmica, pinturas intumescentes y acústica.",
    image: inspeccionEscalera,
    alt: "Inspección de una escalera de madera en obra",
    tags: ["field"],
  },
  {
    title: "Ensayos térmicos",
    description:
      "Ensayos de transmitancia y conductividad térmica en cámara térmica; la mayoría de los ensayos de transmitancia de IDIEM en los años 80 y 90.",
    image: transmitancia,
    alt: "Preparación de un ensayo de transmitancia térmica",
    tags: ["thermal", "test"],
  },
];
