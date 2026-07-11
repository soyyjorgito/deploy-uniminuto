# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Sitio de marketing para CARVILDC (productos de abastecimiento de agua / contra incendio: válvulas, tuberías, racores). Next.js App Router, todo el contenido en español. El gestor de paquetes es **pnpm** (existen pnpm-lock.yaml y pnpm-workspace.yaml) — usa `pnpm`, no npm/yarn.

## Comandos

```bash
pnpm dev      # levanta el servidor de desarrollo (localhost:3000)
pnpm build    # build de producción
pnpm start    # sirve el build de producción
pnpm lint     # eslint
```

Este repo no tiene suite de pruebas configurada.

## Arquitectura

**Stack**: Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript, lucide-react para iconos.

**Tailwind v4 no tiene archivo de configuración** — los tokens de tema (colores de marca) se declaran inline vía `@theme` en [app/globals.css](app/globals.css): `brand-blue`, `brand-green`, `brand-green-dark`, `brand-navy`. Usa estas clases de Tailwind (p. ej. `bg-brand-green-dark`) en lugar de valores hex arbitrarios.

**Alias de rutas**: `@/*` apunta a la raíz del repo (ver [tsconfig.json](tsconfig.json)).

### Composición de páginas vs. datos de contenido

Las páginas en `app/` componen secciones de `components/sections/`; esas secciones a su vez renderizan datos que vienen de `lib/`:

- [lib/site-config.ts](lib/site-config.ts) — `siteConfig` (datos de contacto), `navItems` + `isNavItemActive`, `footerColumns`, `footerTagline`, `socialLinks`, `paymentIcons`.
- [lib/catalogs.ts](lib/catalogs.ts) — `catalogGroups` (tarjetas de catálogo mostradas en el home y en `/catalog`), incluyendo los campos de la ficha técnica que se revela al hacer hover.

Al cambiar textos del sitio, la estructura del nav o el listado de catálogos, edita estos archivos `lib/*.ts` en vez del JSX en `components/sections/*` — los componentes deben mantenerse solo de presentación y renderizar lo que la config les dé (p. ej. `CatalogCard` renderiza cualquier conjunto de `specs` sin necesidad de modificar el componente).

### Organización de componentes

- `components/layout/` — `Header` (`TopBar` + `Navbar`), `Footer`, `MobileMenu`. `Navbar` y `MobileMenu` son `"use client"` (estado de dropdown/acordeón, `usePathname`); el resto son componentes de servidor por defecto.
- `components/sections/` — un componente por sección del home (`Hero`, `OurProducts`, `Catalogs`, `HowItWorks`, `ProductLines`), compuestas en [app/page.tsx](app/page.tsx).
- `components/ui/` — primitivos compartidos (`Container` para el ancho máximo de página, `CatalogCard`).
- `components/icons/` — iconos de marca que no están en lucide-react (WhatsApp, Facebook, Instagram, X), con la misma firma de props que los iconos de lucide (`className`).

### Contenido incompleto / placeholder

Varios TODOs marcan datos pendientes del equipo de producto: los `specs` de los catálogos vienen vacíos, los hrefs de `downloadHref`/`socialLinks` son `"#"`, y el item de nav `PRODUCTOS` tiene `children` vacío. No inventes valores reales para esto — conserva los TODOs y el estado vacío/placeholder a menos que se te entregue contenido real para llenarlos.
