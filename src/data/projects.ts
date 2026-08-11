import muroImg from "../assets/projects/muro.svg";
import puertaImg from "../assets/projects/puerta.svg";
import intumescenteImg from "../assets/projects/intumescente.svg";

export type TagId = "fire" | "test" | "norm";

export interface Project {
  title: string;
  description: string;
  image: string;
  tags: TagId[];
}

export const PROJECTS: Project[] = [
  {
    title: "Ensayo de muro cortafuego",
    description:
      "Evaluación de estabilidad al fuego de un sistema de tabiquería en base a paneles de yeso y aislación, siguiendo procedimientos de ensayo normalizados.",
    image: muroImg.src,
    tags: ["fire", "test"],
  },
  {
    title: "Certificación de puertas cortafuego",
    description:
      "Ensayo de integridad y aislamiento térmico de puertas metálicas cortafuego, verificando su desempeño para su uso en vías de evacuación.",
    image: puertaImg.src,
    tags: ["fire", "test", "norm"],
  },
  {
    title: "Recubrimientos intumescentes en acero",
    description:
      "Verificación del comportamiento de pinturas y recubrimientos intumescentes sobre elementos estructurales de acero expuestos a fuego.",
    image: intumescenteImg.src,
    tags: ["fire", "norm"],
  },
];
