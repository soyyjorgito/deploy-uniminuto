---
name: run
description: Levanta el servidor de desarrollo de CarviDC y verifica visualmente en el navegador cualquier componente nuevo o modificado (secciones, componentes de layout, componentes de ui), sin importar de cuál se trate.
---

# Levantar y verificar la app (CarviDC)

Este proyecto es un sitio Next.js (App Router) con Tailwind v4 y pnpm. Esta skill aplica de forma **general**: cada vez que se cree o modifique un componente (en `components/sections/`, `components/layout/`, `components/ui/` o `components/icons/`), se debe verificar visualmente, no solo cuando se trate de una sección específica.

## 1. Levantar el servidor

```bash
pnpm dev
```

- Antes de levantar un servidor nuevo, revisa si ya hay uno corriendo en `http://localhost:3000` (Next.js avisa "Another next dev server is already running" con el PID). Si ya existe uno, **reutilízalo** en vez de matarlo o levantar otro en un puerto distinto.
- Solo mata un proceso existente si el usuario lo pide explícitamente.

## 2. Ubicar dónde se usa el componente

Antes de abrir el navegador, identifica en qué página(s) quedó montado el componente nuevo/modificado:

- Si es una sección (`components/sections/*`), busca en qué archivo de `app/` (o en otra sección) se importa y en qué posición del árbol quedó (p. ej. `app/page.tsx`).
- Si es un componente de `components/ui/` o `components/icons/`, busca todos los lugares que lo consumen (puede haber más de uno) y verifica cada uno.
- Si es de `components/layout/`, generalmente aplica a todas las páginas (Header/Footer se renderizan desde `app/layout.tsx`).

## 3. Verificar en el navegador

Para cada lugar donde se usa el componente:

- Navega hasta esa ruta/posición en `http://localhost:3000` (o el puerto real que reporte `next dev`) y desplázate hasta la sección correspondiente.
- Confirma que el contenido (texto, imágenes, iconos) coincide con los datos pasados (props o config de `lib/*.ts`).
- Revisa estados interactivos si aplica: hover, focus, y el colapso a layout móvil (breakpoints `sm`/`lg` de Tailwind).
- Confirma que las imágenes cargan (sin roto/404) y que el `alt` tiene sentido (decorativo vs. informativo).
- Toma una captura de pantalla como evidencia.

## 4. Reportar

Resume en español, de forma breve, qué se verificó y si algo no se ve como se esperaba (layout roto, imagen faltante, texto que no coincide, problema de responsive, etc.).
