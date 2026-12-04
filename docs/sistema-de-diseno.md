# Adopta

Plataforma comunitaria y sin fines de lucro para dar y recibir mascotas en adopción entre personas, con seguimiento después de la adopción y sostenida por donaciones.

## Voz y tono

Cercana, clara y responsable. Se habla de tú. Celebramos cada adopción, pero sin infantilizar: el seguimiento y las denuncias son temas serios y se escriben sin rodeos.
Ejemplos: «Luna busca hogar», «Te falta enviar la foto de hoy», «Reportar un posible caso de maltrato».

## La paleta

Hay dos colores de identidad y cada uno tiene un trabajo distinto:

- **`brand` (verde bosque)** transmite confianza y cuidado. Va en la navegación, los enlaces, el botón primario y el estado «disponible». Es el color dominante.
- **`accent` (terracota)** transmite calidez y llama a actuar. Se reserva para el CTA principal («Quiero adoptar», «Donar») y como mucho una vez por pantalla. Si todo es terracota, nada destaca.
- **Neutros cálidos** (`surface-100…300`, `ink`, `muted`, `line`): el fondo crema hace que las fotos de las mascotas sean las protagonistas.

### Colores de estado

Los estados del seguimiento y de los casos usan colores semánticos. Cada uno tiene una versión `-soft` para el fondo, con el texto encima en su color fuerte:

| Estado | Token | Ejemplo |
| --- | --- | --- |
| Disponible / adoptada | `brand`, `success` | Chip «Disponible», «Adopción concretada» |
| Seguimiento pendiente | `warning` | «Falta la foto de hoy (día 6 de 14)» |
| Seguimiento vencido / denuncia | `danger` | «2 días sin foto», «Caso reportado» |
| Soporte | `info` | Tickets y mensajes del equipo |

El estado nunca se comunica solo con color: siempre va acompañado de un texto o un icono.

### Roles

Las insignias de rol se diferencian por color **y** por texto:
- Usuario: `brand-soft` con texto en `brand`.
- Soporte: `info-soft` con texto en `info`.
- Administrador: `ink` con texto en `surface-100`.

## Contraste

Todo par texto/fondo cumple al menos 4.5:1 en los temas claro y oscuro: `ink` y `muted` sobre las surfaces, `on-brand` sobre `brand` y `on-accent` sobre `accent`. Los colores de estado fuertes cumplen 4.5:1 sobre `surface-100` y sobre su `-soft`. `line` es solo decorativo; para el borde de los controles se usa `line-strong` (3:1).

## Tipografía

Nunito (títulos, redondeada y amable) y Nunito Sans (texto), ambas de Google Fonts.

## Formas

Esquinas generosas (`radius-lg` en las tarjetas, `radius-full` en chips y avatares): una sensación suave y doméstica. Sin sombras fuertes; la separación se logra con las surfaces y `line`.
