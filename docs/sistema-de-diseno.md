# Adopta — guía visual

Adopta usa el estilo del proyecto FaunaZulia (Astro + Tailwind 4).

## Colores (`src/styles/global.css`, bloque `@theme`)

| Token Tailwind | Valor | Uso |
| --- | --- | --- |
| `sapphire-deep` | #2B54A8 | Botones principales, antetítulos, enlaces, footer. Único azul apto para texto blanco (7.2:1). |
| `sapphire-deeper` | #204284 | Hover de `sapphire-deep`. |
| `electric-sapphire` | #5671F9 | Logo, decoración. No usar con texto blanco pequeño (4.1:1). |
| `fresh-sky` | #37B5FE | CTA llamativo («Quiero adoptar», «Donar»), siempre con texto `slate-900`. |
| `frozen-lake` | #9AD9FE | Navbar translúcido, destacados sobre fondos oscuros. |
| `periwinkle` | #C4CDFD | Bordes suaves y texto secundario sobre `sapphire-deep`. |
| `white-smoke` | #F3F3F3 | Fondo general. |
| `coral-sunset` | #FF7A59 | **Color nuevo.** Acciones de cariño y donación (enviar propuesta, publicar, donar, seguimiento), siempre con texto `slate-900` (6.9:1). |
| `coral-ember` | #B33A0B | Texto e iconos coral sobre blanco (6:1) o sobre `coral-mist` (4.9:1). |
| `coral-mist` | #FFE4DC | Fondos cálidos: sección de seguimiento, avisos «Antes de adoptar». |
| `ok`, `pendiente`, `alerta` (+ `-soft`) | | Estados de seguimiento y denuncias. |

Texto: `slate-900` títulos, `slate-600`/`slate-500` párrafos. Tarjetas: `bg-white rounded-3xl border border-slate-100 shadow-sm`.

## Tipografía
Baloo 2 (títulos, `font-display`) e Inter (texto).

## Estructura
- `src/components/sections/*Section.astro`: una sección de la home por archivo.
- `src/components/SectionHeader.astro`: antetítulo + título + bajada.
- `src/data/*.ts`: textos y datos editables.

## Clases reutilizables (`@layer components` en global.css)
`btn` + `btn-primario` / `btn-cielo` / `btn-coral` / `btn-contorno` / `btn-alerta` / `btn-sm`, `tarjeta`, `etiqueta`, `campo`, `ayuda`.

## Páginas
| Ruta | Para quién |
| --- | --- |
| `/` | Home |
| `/mascotas`, `/mascotas/[id]` | Mercado y ficha con «Proponer un encuentro» |
| `/dar-en-adopcion` | Publicar mascota |
| `/registro`, `/login`, `/recuperar` | Cuenta |
| `/seguimiento/[id]` | Fotos diarias, pedir foto, reportar |
| `/reportar`, `/soporte`, `/donar`, `/privacidad` | Todos |
| `/panel` | Rol usuario |
| `/panel/soporte` | Rol soporte: denuncias, seguimientos atrasados, tickets |
| `/panel/admin` | Rol administrador: usuarios y roles, moderación, ajustes |

Todas usan datos de ejemplo de `src/data/`; los formularios aún no envían nada (falta Supabase).
