# Un euro, un kilómetro

Portal de donaciones de la [Fundación Near You](https://wenearyou.org) para llevar una ambulancia de Barcelona a la frontera de Ucrania. Cada euro recaudado hace avanzar la ambulancia un kilómetro en el mapa.

La página no cobra ni guarda datos de nadie: enseña el Bizum y la cuenta de la fundación, y la cifra se actualiza a mano.

## Actualizar lo recaudado

Desde el móvil o el ordenador, sin tocar código:

1. Abre **Actions → Actualizar lo recaudado → Run workflow**.
2. Escribe el total acumulado y, si quieres, los donantes y una novedad.
3. La página se publica sola en un par de minutos.

## Abrir la web al público

Mientras no se haga esto, las comprobaciones se pasan pero la web no se publica:

1. En **Settings → Pages**, elige **GitHub Actions** como origen.
2. En **Settings → Secrets and variables → Actions → Variables**, crea `PUBLICAR` con el valor `true`.
3. Lanza **Actualizar lo recaudado** o sube cualquier cambio.

## Añadir las fotos

1. Recorta cada foto en cuadrado (640 × 640 px, `.jpg` o `.webp`), quítale los datos de ubicación y guárdala en `public/voluntarios/`.
2. Pon el nombre del archivo en `photo`, dentro de `src/data/content.ts`.

El repositorio es público. No subas fotos con la matrícula a la vista ni datos personales de donantes.

## Desarrollo

Necesita Node 22.18 o posterior.

```sh
npm install
npm run dev     # página en local
npm run check   # formato, lint, pruebas y compilación
```

| Carpeta           | Qué contiene                                        |
| ----------------- | --------------------------------------------------- |
| `src/data/`       | Lo recaudado, los gastos, los voluntarios y el mapa |
| `src/lib/`        | Funciones puras: validación, formato y desgravación |
| `src/components/` | Cada parte de la página                             |
| `scripts/`        | Actualización de lo recaudado                       |
| `tests/`          | Pruebas de los datos y de las funciones             |

Está hecho con Vite y TypeScript, sin framework ni cookies. Cada cambio en `main` pasa las comprobaciones y se publica en GitHub Pages.

## Créditos

Mapa de Natural Earth. Ruta © colaboradores de OpenStreetMap. El logo es de la Fundación Near You.
