export interface Norm {
  code: string;
  name: string;
}

// Solo normas y ensayos que aparecen en la trayectoria documentada.
export const NORMS: Norm[] = [
  {
    code: "NCh 935/1",
    name: "Resistencia al fuego de elementos de construcción: muros, tabiques, losas, techumbres y entrepisos",
  },
  {
    code: "NCh 935/2",
    name: "Resistencia al fuego de puertas y otros elementos de cierre",
  },
  {
    code: "Comportamiento al fuego",
    name: "No combustibilidad, autoextinción y retardo en pinturas; plásticos, telas, alfombras, maderas y barnices",
  },
  {
    code: "Extintores",
    name: "Ensayo, inspección y certificación de extintores",
  },
  {
    code: "Térmica",
    name: "Ensayos de conductividad y transmitancia térmica",
  },
  {
    code: "Laboratorio acreditado",
    name: "Experiencia en el Laboratorio de Incendios de IDIEM, con ensayo de resistencia al fuego acreditado ante el INN desde 2005",
  },
];
