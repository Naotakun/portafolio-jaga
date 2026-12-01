import type { ImageMetadata } from "astro";

export const SITE = {
  name: "JAGA",
  fullName: "Joaquín Abieser Gutiérrez Acuña",
  shortName: "Joaquín Gutiérrez Acuña",
  role: "Consultor en resistencia al fuego",
  city: "Santiago, Chile",
  email: "jaga.rfuego@gmail.com",
  whatsapp: "56935413217",
  phoneDisplay: "+56 9 3541 3217",
  linkedin:
    "https://www.linkedin.com/in/joaqu%C3%ADn-abieser-guti%C3%A9rrez-acu%C3%B1a-5ab13b242/",
  yearsOfExperience: 44,
  /**
   * Foto de Joaquín para el inicio. Mientras sea `null` se muestran sus iniciales.
   * Para agregarla: guarda la foto en src/assets/fotos/ e impórtala aquí, por ejemplo:
   *   import retrato from "../assets/fotos/retrato.jpg";  →  portrait: retrato,
   */
  portrait: null as ImageMetadata | null,
};

const whatsappGreeting =
  "Hola Joaquín, vi tu página web y quiero hacerte una consulta sobre resistencia al fuego.";

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(whatsappGreeting)}`;
export const MAIL_URL = `mailto:${SITE.email}?subject=${encodeURIComponent("Consulta desde la web")}`;
