# Un euro, un kilómetro

**Web: <https://ebotiab.github.io/un-euro-un-kilometro/>**

Portal de donaciones de la [Fundación Near You](https://wenearyou.org) para llevar una ambulancia de Barcelona a la frontera de Ucrania. Cada euro recaudado hace avanzar la ambulancia un kilómetro en el mapa.

La página no cobra ni guarda datos de nadie: enseña el Bizum y la cuenta de la fundación, y la cifra se actualiza a mano.

## Actualizar lo recaudado

Desde el móvil o el ordenador, sin tocar código:

1. Abre **Actions → Actualizar lo recaudado → Run workflow**.
2. Escribe el total acumulado y, si quieres, los donantes y una novedad.
3. La página se publica sola en un par de minutos.

## Publicación

Cada cambio en `main` pasa las comprobaciones y, si todo va bien, se publica en GitHub Pages. Si algo falla, sigue en pie la versión anterior. `main` no se puede borrar ni reescribir.

Para dejar de publicar, borra la variable `PUBLICAR` en **Settings → Secrets and variables → Actions → Variables**. Para retirar la web, usa **Unpublish site** en **Settings → Pages**.

## Cambiar las fotos

1. Recorta cada foto en cuadrado (640 × 640 px, `.jpg` o `.webp`), quítale los datos de ubicación y guárdala en `public/voluntarios/`.
2. Pon el nombre del archivo en `photo`, dentro de `src/story/content.ts`.

El repositorio es público. No subas fotos con la matrícula a la vista ni datos personales de donantes.

## Desarrollo

Necesita Node 22.18 o posterior.

```sh
npm install
npx playwright install chromium   # solo la primera vez, para las pruebas de navegador
npm run dev                       # página en local
npm run check                     # formato, lint, tipos, pruebas y compilación
```

React 19, TypeScript, Tailwind CSS 4 y Vite. Oxlint y Oxfmt para el código, Vitest y Playwright para las pruebas. La compilación deja la página ya dibujada en el HTML, así que se ve al instante y también sin JavaScript. El resultado (`dist/`) son archivos estáticos que sirven en cualquier alojamiento.

| Carpeta         | Qué contiene                                                    |
| --------------- | --------------------------------------------------------------- |
| `src/campaign/` | Lo recaudado (`campaign.json`), la tarjeta y el botón compartir |
| `src/donate/`   | Importes, desgravación, Bizum y cuenta                          |
| `src/map/`      | El mapa y el avance de la ambulancia                            |
| `src/story/`    | La historia, los voluntarios y los gastos (`content.ts`)        |
| `src/lib/`      | Formato de importes y fechas                                    |
| `src/text.ts`   | Textos de la interfaz                                           |
| `e2e/`          | Pruebas de navegador, en ordenador y en móvil                   |
| `scripts/`      | Prerenderizado y actualización de lo recaudado                  |

Las pruebas unitarias están junto al código que prueban.

### Con Claude Code u otros agentes

[AGENTS.md](AGENTS.md) recoge el objetivo, los límites y las convenciones del proyecto. Hay dos skills en `.agents/skills/`: `actualizar-la-campana` y `publicar-un-cambio`.

## Créditos

Mapa de Natural Earth. Ruta © colaboradores de OpenStreetMap. El logo es de la Fundación Near You.
