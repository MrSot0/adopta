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
| `ok`, `pendiente`, `alerta` (+ `-soft`) | | Estados de seguimiento y denuncias. |

Texto: `slate-900` títulos, `slate-600`/`slate-500` párrafos. Tarjetas: `bg-white rounded-3xl border border-slate-100 shadow-sm`.

## Tipografía
Baloo 2 (títulos, `font-display`) e Inter (texto).

## Estructura
- `src/components/sections/*Section.astro`: una sección de la home por archivo.
- `src/components/SectionHeader.astro`: antetítulo + título + bajada.
- `src/data/*.ts`: textos y datos editables.
