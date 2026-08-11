# Portafolio JAGA

Portafolio personal de **JAGA**, laboratorista en resistencia al fuego con más de 45 años de experiencia, construido con [Astro](https://astro.build) y [Tailwind CSS v4](https://tailwindcss.com).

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
/
├── src/
│   ├── assets/                  # imágenes (avatar, favicon, proyectos)
│   │   ├── avatar.svg
│   │   ├── favicon.svg
│   │   └── projects/            # imágenes de proyectos
│   ├── components/             # componentes Astro (.astro)
│   │   └── icons/              # iconos SVG
│   ├── data/                   # contenido (experiencia, servicios, normas, proyectos, contactos)
│   │   ├── experience.ts
│   │   ├── services.ts
│   │   ├── norms.ts
│   │   ├── projects.ts
│   │   └── site.ts
│   ├── layouts/
│   │   └── Layout.astro        # layout global con SEO
│   ├── pages/
│   │   └── index.astro         # única página
│   └── styles/
│       └── global.css          # estilos globales + config Tailwind
├── astro.config.mjs
└── pnpm-workspace.yaml
```

## Contenido

Los datos del sitio (experiencia, proyectos y contacto) viven en `src/data/`.
Para actualizar el contenido real, edita los archivos de esa carpeta sin tocar los componentes.

## Deploy

Sitio estático generado en `dist/`. El proyecto está configurado con `site` y
`base` (`/portafolio-jaga`) para GitHub Pages; para desplegar en otro host sin
subruta, elimina `base` de `astro.config.mjs`.
