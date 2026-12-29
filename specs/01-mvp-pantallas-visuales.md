# SPEC 01 — MVP visual: pantallas de Arcade Vault

> **Status:** Implementado
> **Depends on:** —
> **Date:** 2026-12-28
> **Objective:** Implementar en Next.js todas las pantallas de `references/templates/` con datos mock, sin ningún juego real.

---

## Alcance

**Dentro:**

- Layout común: `Nav` (con panel móvil) y footer.
- Biblioteca (`/`): hero, buscador, chips de categoría, grid de tarjetas con tilt, estado "NO HAY RESULTADOS".
- Detalle (`/juegos/[id]`): portada, tags, descripción, stats, acciones y leaderboard.
- Reproductor (`/juegos/[id]/jugar`): HUD, CRT, partida simulada, pausa, fin y modal.
- Autenticación (`/auth`): pestañas iniciar sesión / crear cuenta, invitado, botones sociales.
- Salón de la Fama (`/salon`): pestañas por juego, podio, tabla y fila "tu mejor marca".
- Sesión mock en `localStorage`.
- Página 404 con estilo arcade.
- Responsive igual que el template.

**Fuera de alcance (specs futuros):**

- Cualquier juego jugable.
- Autenticación real, backend y base de datos.
- Persistencia o lectura de puntuaciones.
- OAuth con Google y GitHub (botones sin acción).
- Sistema de créditos (el contador "CRÉDITOS · 03" es fijo).
- Framework de tests.

---

## Modelo de datos

`lib/games.ts`, port tipado de `references/templates/data.jsx`:

```ts
type Category = "ARCADE" | "PUZZLE" | "SHOOTER" | "VERSUS";

type Game = {
  id: string; // slug, p. ej. "bloque-buster"
  title: string;
  short: string;
  long: string;
  cat: Category;
  cover: string; // clase CSS, p. ej. "cover-bricks"
  color: "cyan" | "magenta" | "yellow" | "green";
  best: number;
  plays: string; // p. ej. "12.4K"
};

type ScoreRow = { rank: number; name: string; score: number; date: string };
```

Exporta `GAMES` (8 juegos), `CATS` (`"TODOS"` + categorías), `PLAYERS` y `seededScores(seed, count)`.

`lib/session.ts`, sesión mock:

```ts
type User = { name: string }; // mayúsculas, máx. 10 caracteres
```

Convenciones:

- Clave de `localStorage`: `av_user`.
- `seededScores` es determinista. Semillas del template: detalle `id.length * 17 + 3` (10 filas), salón `id.length * 23 + 7` (12 filas).
- Números con `toLocaleString("es-ES")`.

---

## Estructura de archivos

| Archivo | Contenido |
| --- | --- |
| `lib/games.ts` | Datos mock |
| `lib/session.ts` | Lectura y escritura de `av_user`, hook `useUser` |
| `components/Nav.tsx` | Barra y panel móvil (cliente) |
| `components/Footer.tsx` | Pie |
| `components/Library.tsx`, `GameCard.tsx` | Biblioteca (cliente) |
| `components/GamePlayer.tsx` | Reproductor (cliente) |
| `components/AuthForm.tsx` | Auth (cliente) |
| `components/HallOfFame.tsx` | Salón (cliente) |
| `app/layout.tsx` | Modificado: añade `Nav`, `<main className="av-main">` y `Footer` |
| `app/page.tsx` | Modificado: renderiza la biblioteca |
| `app/juegos/[id]/page.tsx` | Detalle (servidor) |
| `app/juegos/[id]/jugar/page.tsx` | Reproductor |
| `app/auth/page.tsx` | Auth |
| `app/salon/page.tsx` | Salón |
| `app/not-found.tsx` | 404 |

---

## Plan de implementación

Antes de escribir código, leer las guías relevantes en `node_modules/next/dist/docs/` (ver `AGENTS.md`).

1. Crear `lib/games.ts`. Verificar con `npm run lint`.
2. Crear `Nav` y `Footer`; montarlos en `app/layout.tsx` y mover `<main className="av-main">` al layout. La home sigue mostrando el hero.
3. Crear `Library` y `GameCard`; usarlos en `app/page.tsx`.
4. Crear `app/not-found.tsx` y la página de detalle, con `generateStaticParams` para los 8 juegos y `notFound()` para IDs inexistentes.
5. Crear `GamePlayer` y su ruta: HUD, CRT y puntuación simulada con pausa.
6. Añadir a `GamePlayer` el fin de partida, el modal, guardar (solo visual) y reinicio.
7. Crear `lib/session.ts`, `AuthForm` y `/auth`; conectar `Nav` y el nombre del jugador del reproductor.
8. Crear `HallOfFame` y `/salon`, incluida la fila del usuario.

Los estilos salen de las clases ya presentes en `app/globals.css`; los estilos inline del template se conservan donde no exista clase. Los enlaces de navegación usan `<Link>`.

---

## Criterios de aceptación

**Generales**

- [ ] `npm run lint` termina sin errores.
- [ ] `npm run build` termina sin errores.
- [ ] La consola del navegador no muestra errores ni avisos de hidratación al recorrer las 5 pantallas.
- [ ] Cada pantalla coincide visualmente con el template en escritorio (1280 px) y móvil (390 px).
- [ ] El botón atrás del navegador vuelve a la pantalla anterior.

**Navegación**

- [ ] "Biblioteca" queda activa en `/`, detalle y reproductor; "Salón de la Fama" en `/salon`.
- [ ] En móvil, el menú hamburguesa abre el panel y se cierra al elegir un enlace o tocar el fondo.

**Biblioteca**

- [ ] Se muestran 8 juegos.
- [ ] Buscar por nombre filtra sin distinguir mayúsculas y se combina con la categoría.
- [ ] Sin coincidencias aparece "NO HAY RESULTADOS".
- [ ] La tarjeta y su botón "JUGAR" abren el detalle.

**Detalle**

- [ ] Muestra los datos del juego y 10 filas de puntuaciones, iguales tras recargar.
- [ ] "JUGAR AHORA" abre el reproductor y "VOLVER AL VAULT" abre `/`.
- [ ] `/juegos/no-existe` y `/juegos/no-existe/jugar` muestran la página 404 arcade.

**Reproductor**

- [ ] La puntuación sube sola y "PAUSA" la detiene; "REANUDAR" la continúa.
- [ ] El nivel es `floor(puntuación / 2500) + 1`.
- [ ] "FIN" abre el modal con la puntuación final.
- [ ] "GUARDAR PUNTUACIÓN" muestra "PUNTUACIÓN GUARDADA" y no escribe en `localStorage`.
- [ ] "JUGAR DE NUEVO" reinicia puntuación, vidas y nivel.
- [ ] Salir del reproductor y volver a entrar empieza una partida nueva.
- [ ] El jugador es el nombre de la sesión, o "INVITADO" sin sesión.

**Auth**

- [ ] "CREAR CUENTA" muestra además el campo de correo.
- [ ] Enviar el formulario guarda `av_user`, abre `/` y el nav muestra el nombre.
- [ ] Con usuario vacío el nombre es "PLAYER1".
- [ ] La sesión se mantiene tras recargar.
- [ ] Pulsar el nombre en el nav cierra la sesión.
- [ ] "JUGAR COMO INVITADO" abre `/` sin sesión.

**Salón de la Fama**

- [ ] Cambiar de pestaña cambia podio y tabla (12 filas).
- [ ] La fila "TU MEJOR MARCA" aparece solo con sesión.

---

## Decisiones

- **Sí:** rutas reales de App Router. URLs compartibles y botón atrás.
- **No:** SPA con estado y hash como el template. Desaprovecha Next.
- **Sí:** un solo spec. Todo es UI con datos mock.
- **Sí:** sesión mock en `localStorage`. Permite ver los estados con y sin usuario.
- **Sí:** simulación completa del reproductor. Permite ver todos sus estados.
- **No:** guardar en `av_scores`. Nada lo lee todavía.
- **Sí:** visual fiel, corrigiendo bugs. Nivel derivado de la puntuación y 404 para IDs inexistentes.
- **Sí:** reutilizar las clases de `app/globals.css`. No se reescribe el diseño en utilidades Tailwind.
- **Sí:** verificación con lint, build y comparación visual. Sin framework de tests.
- **Sí:** `components/` y `lib/` en la raíz, importados con `@/`.

---

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Con `cacheComponents`, React `<Activity>` conserva el estado al salir del reproductor | Reiniciar la partida al ocultarse la pantalla; limpiar el intervalo en el efecto |
| `localStorage` no existe en servidor y provoca errores de hidratación | Render inicial sin sesión y lectura en cliente (`useSyncExternalStore`) |
| `localStorage` bloqueado o con JSON corrupto | `try/catch`; se trata como sin sesión |
| `params` y `usePathname` en rutas dinámicas pueden exigir `<Suspense>` | Seguir la sección "With Cache Components" de la guía de rutas dinámicas |
| El 404 puede responder con estado 200 si el streaming ya empezó | Aceptado; el criterio es que se vea la página 404 |

---

## Lo que **no** está en este spec

- Juegos jugables.
- Backend, autenticación real y base de datos.
- Puntuaciones persistentes.
- OAuth.
- Créditos funcionales.
- Tests automatizados.

Cada uno, si llega, va en su propio spec.
