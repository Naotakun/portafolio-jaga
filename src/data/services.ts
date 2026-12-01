import type { IconName } from "../components/Icon.astro";

export interface Service {
  icon: IconName;
  title: string;
  description: string;
  forWho: string;
}

export const SERVICES: Service[] = [
  {
    icon: "clipboard",
    title: "Inspección técnica en terreno",
    description:
      "Reviso en obra los elementos de protección pasiva: escaleras, tabiques y puertas cortafuego, aplicación de pinturas intumescentes y aislación térmica. Te digo qué está bien, qué no y por qué.",
    forWho: "Constructoras, ITO y mandantes",
  },
  {
    icon: "flask",
    title: "Preparación para ensayos de fuego",
    description:
      "Antes de llevar tu producto a laboratorio te ayudo a definir qué norma aplica (NCh 935/1, NCh 935/2 o comportamiento al fuego), cómo armar la muestra y qué esperar del ensayo.",
    forWho: "Fabricantes y proveedores",
  },
  {
    icon: "file-search",
    title: "Revisión de informes de ensayo",
    description:
      "Leo contigo los informes de resistencia y comportamiento al fuego y te explico en lenguaje claro si el producto sirve para lo que tu proyecto exige.",
    forWho: "Arquitectura, ingeniería y mandantes",
  },
  {
    icon: "graduation",
    title: "Capacitación técnica",
    description:
      "Charlas y clases prácticas sobre resistencia al fuego, ensayos normalizados y protección pasiva, con ejemplos reales de laboratorio y de obra.",
    forWho: "Equipos técnicos y de obra",
  },
];

export interface Step {
  title: string;
  description: string;
}

export const PROCESS: Step[] = [
  {
    title: "Conversemos",
    description:
      "Me cuentas tu caso por WhatsApp o correo: qué producto u obra es y qué necesitas resolver.",
  },
  {
    title: "Reviso los antecedentes",
    description:
      "Estudio planos, fichas técnicas o informes. Si hace falta, visito la obra o la planta.",
  },
  {
    title: "Te entrego una recomendación",
    description:
      "Por escrito y en lenguaje claro: qué norma aplica, qué riesgos veo y cuáles son los pasos a seguir.",
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: "¿Emites certificados de resistencia al fuego?",
    answer:
      "No. Los certificados oficiales los emiten laboratorios acreditados ante el INN. Mi trabajo es ayudarte a llegar preparado al ensayo, revisar la obra y entender los resultados.",
  },
  {
    question: "¿Atiendes fuera de Santiago?",
    answer:
      "Sí. Durante años hice inspecciones a lo largo de todo Chile, así que podemos coordinar visitas a obra o planta en regiones.",
  },
  {
    question: "¿Cuánto cuesta una asesoría?",
    answer:
      "Depende del alcance. Después de la primera conversación te envío una propuesta con el trabajo, los plazos y el valor.",
  },
];
