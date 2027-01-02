# SPEC 02 — Home page de Arcade Vault

> **Status:** Implementado
> **Depends on:** SPEC 01
> **Date:** 2027-01-02
> **Objective:** Añadir en `/` la home de `references/home-about/` y mover la biblioteca a `/biblioteca`.

---

## Alcance

**Dentro:**

- Home en `/` con las secciones del template: hero con siluetas flotantes, "¿Por qué Arcade Vault?", juegos disponibles, estadísticas, actividad en vivo, precios + FAQ y CTA final.
- Animación de aparición al hacer scroll.
- Biblioteca movida a `/biblioteca`.
- Nav: enlaces "Inicio", "Biblioteca" y "Salón de la Fama", en barra y panel móvil.
- Estilos de la home portados a `app/globals.css`.
- Responsive igual que el template.

**Fuera de alcance (specs futuros):**

- Página "Acerca de" (`about.jsx`) y su enlace en el nav.
- Estilos de about, gamepad y variantes de tema de `references/home-about/styles.css`.
- Actividad y rankings reales, backend o persistencia.
- Cambios en la home según la sesión.
- Redirección desde enlaces antiguos a la biblioteca.
- Framework de tests.

---

## Modelo de datos

`lib/home.ts`, datos mock de "Actividad en vivo":

```ts
import type { Game } from "@/lib/games";

type RecentScore = {
  player: string;
  gameId: Game["id"];
  score: number;
  ago: string; // texto fijo, p. ej. "hace 2 min"
  color: Game["color"];
};

type TopPlayer = { player: string; score: number };
```

Exporta `RECENT_SCORES` (7 filas) y `TOP_PLAYERS` (5 filas).

Reglas:

- El título de cada fila sale de `GAMES` por `gameId`, no se escribe a mano.
- `RECENT_SCORES` usa los jugadores, juegos, puntos, tiempos y colores de `home.jsx` (ya son coherentes: ningún punto supera el `best` del juego).
- `TOP_PLAYERS` sustituye las cifras del template por los 5 mejores `best` de `GAMES`, en orden descendente: 184220 `NEONFOX`, 96400 `PX_KAI`, 54190 `M00NRYU`, 41200 `VAULT_07`, 28450 `GLITCHA`.

Estadísticas, calculadas desde `GAMES`:

| Cifra | Unidad | Subtítulo | Origen |
| --- | --- | --- | --- |
| `8` | JUEGOS | Y CONTANDO | `GAMES.length` |
| `124K+` | PARTIDAS | EN EL VAULT | suma de `plays`, en miles, truncada |
| `GLOBAL` | RANKING | COMPITE CON EL MUNDO | literal |

El resto del copy (features, precios, FAQ, CTA) es literal del template.

---

## Estructura de archivos

| Archivo | Contenido |
| --- | --- |
| `app/page.tsx` | Modificado: renderiza la home (servidor) |
| `app/biblioteca/page.tsx` | Nuevo: renderiza `Library` |
| `components/Home.tsx` | Secciones de la home (servidor) |
| `components/Reveal.tsx` | `<section>` con `IntersectionObserver` (cliente) |
| `components/FloatingSilhouettes.tsx` | 8 siluetas SVG del hero |
| `components/FeatureIcon.tsx` | 4 iconos SVG |
| `lib/home.ts` | Datos mock de actividad |
| `app/globals.css` | Modificado: estilos de home, actividad y precios |
| `components/Nav.tsx` | Modificado: enlace "Inicio" y estados activos |
| `components/AuthForm.tsx` | Modificado: login e invitado van a `/biblioteca` |
| `components/GamePlayer.tsx`, `components/HallOfFame.tsx` | Modificados: enlaces a la biblioteca |
| `app/juegos/[id]/page.tsx` | Modificado: "VOLVER AL VAULT" va a `/biblioteca` |

---

## Plan de implementación

Antes de escribir código, leer las guías relevantes en `node_modules/next/dist/docs/` (ver `AGENTS.md`). Para la interfaz, usar `/frontend-design` sin salirse del template.

1. Crear `app/biblioteca/page.tsx` y cambiar a `/biblioteca` los enlaces y redirects que hoy apuntan a la biblioteca (`AuthForm`, `GamePlayer`, `HallOfFame`, detalle). `/` sigue mostrando la biblioteca.
2. Actualizar `Nav`: "Inicio" (`/`), "Biblioteca" (`/biblioteca`, activa también en `/juegos/*`), "Salón de la Fama". El logo sigue yendo a `/`.
3. Portar a `app/globals.css` los bloques "HOME PAGE", "ACTIVITY" y "PRICING" de `references/home-about/styles.css`, sin duplicar lo ya existente (`.fade-in`, `.slide-in`).
4. Crear `Home`, `FloatingSilhouettes` y el hero; usar `Home` en `app/page.tsx`.
5. Añadir `Reveal`, `FeatureIcon` y las secciones "¿Por qué?", juegos disponibles (`GAMES.slice(0, 6)`) y estadísticas.
6. Crear `lib/home.ts` y añadir la sección de actividad.
7. Añadir precios + FAQ y CTA final.

Destinos de los botones, todos con `<Link>`:

| Botón | Destino |
| --- | --- |
| EXPLORAR JUEGOS, VER TODOS LOS JUEGOS, INSERTAR MONEDA | `/biblioteca` |
| CREAR CUENTA, EMPEZAR GRATIS | `/auth` |
| VER SALÓN | `/salon` |
| Mini tarjeta de juego | `/juegos/[id]` |

---

## Criterios de aceptación

**Generales**

- [ ] `npm run lint` termina sin errores.
- [ ] `npm run build` termina sin errores.
- [ ] La consola no muestra errores ni avisos de hidratación en `/` y `/biblioteca`.
- [ ] La home coincide visualmente con el template en escritorio (1280 px) y móvil (390 px), salvo las cifras indicadas en este spec y el enlace "Acerca de".
- [ ] No hay scroll horizontal en 320 px, 390 px, 768 px ni 1280 px.

**Navegación**

- [ ] "Inicio" queda activa solo en `/`; "Biblioteca" en `/biblioteca`, detalle y reproductor.
- [ ] El logo abre `/`.
- [ ] El panel móvil incluye "Inicio" y se cierra al elegirlo.
- [ ] No existe ningún enlace "Acerca de".
- [ ] "VOLVER AL VAULT" del detalle, el login, "JUGAR COMO INVITADO" y los enlaces a la biblioteca del reproductor y del salón abren `/biblioteca`.
- [ ] El botón del 404 abre `/`.

**Home**

- [ ] Se ven, en orden: hero, "¿Por qué?" (4 tarjetas), 6 mini tarjetas, estadísticas, actividad, precios y CTA final.
- [ ] Cada botón y mini tarjeta abre el destino de la tabla.
- [ ] Las secciones bajo el hero aparecen al entrar en pantalla y siguen visibles al volver a la home desde otra ruta.
- [ ] Las estadísticas muestran `8` y `124K+`.
- [ ] La actividad muestra 7 puntuaciones y 5 jugadores, con las cifras del modelo de datos.
- [ ] La home se ve igual con y sin sesión.

**Biblioteca**

- [ ] `/biblioteca` muestra los 8 juegos; búsqueda y categorías funcionan como antes.

---

## Decisiones

- **Sí:** home en `/`, biblioteca en `/biblioteca`. Igual que el template.
- **No:** home en `/inicio`. La landing no sería la puerta de entrada.
- **Sí:** cifras y actividad coherentes con `GAMES`. No prometer datos que el vault no tiene.
- **No:** generar la actividad con `seededScores`. Una lista fija es más simple.
- **Sí:** dejar literal el copy de marketing, incluidos "Arkanoid, Tetris, Snake", "Sin anuncios" y "Nuevos juegos cada mes".
- **Sí:** home estática, sin leer la sesión. Como el template.
- **Sí:** 404 sigue apuntando a `/`.
- **Sí:** home como componente de servidor; solo `Reveal` es de cliente.
- **No:** portar `.live-led` ni otras clases que `home.jsx` no usa.
- **Sí:** "DESLIZA" va debajo de los botones del hero. En el template se solapa con ellos.
- **Sí:** corregir la portada `cover-snake`: el CSS del template es inválido y no dibuja la serpiente.
- **Sí:** en móvil, cada puntuación ocupa 2 líneas, la lista no tiene tope de altura y las cabeceras pueden partirse. El template recorta filas y trunca títulos.

---

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| React `<Activity>` limpia y vuelve a ejecutar efectos al navegar | El observer se crea y desconecta en el efecto de cada `Reveal` |
| `.reveal` empieza invisible: sin JavaScript no se ven las secciones | Aceptado |
| Un tercer enlace puede desbordar el nav en anchos intermedios | Verificar 320–1280 px y ajustar los breakpoints del nav |
| Los nombres de clase nuevos pueden chocar con los existentes en `globals.css` | Revisar duplicados al portar y comparar las pantallas de SPEC 01 |

---

## Lo que **no** está en este spec

- Página "Acerca de".
- Datos reales de actividad.
- Juegos jugables.
- Autenticación real y backend.
- Tests automatizados.

Cada uno, si llega, va en su propio spec.
