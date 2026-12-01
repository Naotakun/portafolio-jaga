# Portafolio JAGA

Portafolio personal de **JAGA**, consultor en resistencia al fuego con 44 años de experiencia como laboratorista e inspector en IDIEM (Universidad de Chile), construido con [Astro](https://astro.build) y [Tailwind CSS v4](https://tailwindcss.com).

## Stack

- [Astro 7](https://astro.build) — sitio estático
- [Tailwind CSS 4](https://tailwindcss.com) — estilos (plugin `@tailwindcss/vite`, configuración CSS-first)
- [TypeScript](https://www.typescriptlang.org)
- Fuente variable [Onest](https://fontsource.org/fonts/onest)

## Requisitos

- Node.js >= 22
- [pnpm](https://pnpm.io) (el repositorio usa pnpm; el lockfile es `pnpm-lock.yaml`)

## Comandos

```sh
pnpm dev       # servidor de desarrollo (por defecto en localhost:4321)
pnpm build     # astro check + build de producción en dist/
pnpm preview   # previsualizar el build local
pnpm astro ... # utilidades de la CLI de Astro
```

## Estructura

```text
src/
├── assets/
│   ├── favicon.svg
│   ├── og-image.svg / .png   # imagen para redes (el PNG se genera desde el SVG)
│   └── fotos/                # fotos de ensayos, optimizadas a WebP en el build
├── components/               # Hero, Highlights, Services, About, Projects,
│                             # Experience, Faq, Contact, Header, Footer, Logo, Icon
├── data/                     # todo el contenido editable
│   ├── site.ts               # nombre, contacto, años de experiencia, foto
│   ├── services.ts           # servicios, "Cómo trabajo" y preguntas frecuentes
│   ├── experience.ts         # trayectoria
│   ├── projects.ts           # ensayos e inspecciones (con foto)
│   ├── norms.ts              # normas y especialidades
│   └── nav.ts                # enlaces del menú
├── layouts/Layout.astro      # <head>, SEO y JSON-LD
├── pages/                    # index.astro y 404.astro
└── styles/global.css         # tema (colores, tipografía) y clases base
```

## Contenido

El contenido vive en `src/data/` y se basa en el testimonio "Historia JAGA"
(PDF en la raíz del proyecto, ignorado por git porque tiene información personal).

### Agregar la foto de Joaquín

1. Guarda la foto en `src/assets/fotos/` (por ejemplo `retrato.jpg`, idealmente cuadrada).
2. En `src/data/site.ts` impórtala y asígnala a `portrait`:

   ```ts
   import retrato from "../assets/fotos/retrato.jpg";
   // ...
   portrait: retrato,
   ```

Mientras `portrait` sea `null`, el inicio muestra sus iniciales.

## Diseño

Tema claro y sobrio con un único acento naranja fuego (`--color-brand`), definido en
`src/styles/global.css`. La guía de diseño se apoyó en la skill `ui-ux-pro-max`
instalada en `.claude/skills/`.

## Deploy

Sitio estático generado en `dist/`. El proyecto está configurado con `site` y
`base` (`/portafolio-jaga`) para GitHub Pages; para desplegar en otro host sin
subruta, elimina `base` de `astro.config.mjs`.
