# Un euro, un kilómetro

Instrucciones para agentes de código. Claude Code las lee desde `CLAUDE.md`; otros, directamente.
Las personas empiezan por el [README](README.md).

## Objetivo

Que alguien que llega desde WhatsApp, casi siempre con el móvil, entienda en unos segundos para qué
es el dinero, se fíe y sepa donar. Un cambio está terminado cuando:

- Se ve lo recaudado y se llega a donar sin buscar, en un móvil de 360 px y en un ordenador.
- Los datos de pago son los de <https://wenearyou.org/donar>.
- La página se lee sin JavaScript, no tiene fallos de accesibilidad y no se desborda.
- `npm run check` termina bien.

## Límites

- **Todo es público**: el código, el historial, los pull requests y este archivo. Nunca subas
  claves, datos de donantes, correos personales, matrículas ni bastidores. Las fotos van sin
  metadatos y con permiso de quien sale.
- **Un cambio en `main` se publica solo.** Pide permiso antes de fusionar o subir a `main`.
- No cambies el Bizum, la cuenta, el concepto ni el objetivo sin que lo pida el responsable y sin
  comprobarlo en la web oficial.
- La página no cobra, no usa cookies ni guarda datos, y no carga nada de otros dominios, salvo la
  lista de donativos con tarjeta (`src/live/live.json`). La política de seguridad (`vite.config.ts`)
  impide lo demás: no la relajes.
- De quien dona solo se publica lo que escribe para la web. El correo no sale de Stripe.
- No inventes cifras, citas ni hechos del viaje. Lo que no conste, pregúntalo.
- No quites ni debilites una prueba para que pase.

## Dónde está cada cosa

| Tarea                              | Dónde                                               |
| ---------------------------------- | --------------------------------------------------- |
| Cambiar lo recaudado o la novedad  | Skill `actualizar-la-campana`                       |
| Llevar un cambio a la web          | Skill `publicar-un-cambio`                          |
| Tarjeta, validación, actualización | `src/campaign/`                                     |
| Importes, desgravación, pago       | `src/donate/`                                       |
| Tarjeta y donativos al momento     | `src/live/` y `server/` (empieza por su README)     |
| Mapa y ruta                        | `src/map/` (`map.json` son trazados: no lo edites)  |
| Historia, voluntarios y gastos     | `src/story/`                                        |
| Textos y formato                   | `src/text.ts`, `src/lib/format.ts`                  |
| Compilación y prerenderizado       | `vite.config.ts`, `src/prerender.tsx`, `scripts/`   |
| Publicación                        | `.github/workflows/publicar.yml` y `actualizar.yml` |

## Comandos

- `npm run dev` abre la página en local. `npm run fmt` da formato.
- `npm test` pasa las pruebas unitarias; una sola, `npx vitest run src/map/route.test.ts`.
- `npm run build && npm run test:e2e` prueba en el navegador la web compilada, no la de desarrollo.
  Si Playwright no puede descargar su navegador, `E2E_CHROME_PATH=/ruta/a/chrome`.
- `npm run check` lo pasa todo, igual que GitHub Actions.

## Convenciones

- Código e identificadores en inglés; textos, comentarios y documentación en español.
- Una carpeta por funcionalidad. La lógica va en funciones puras, con su `*.test.ts` al lado y los
  casos de error incluidos. Lo que hace la persona se prueba en `e2e/`.
- Los textos repetidos o que buscan las pruebas van en `src/text.ts`; las pruebas los importan.
- Clases de Tailwind en `className`; `src/index.css` solo guarda el tema y las utilidades propias.
  Sin estilos en línea: la política de seguridad los bloquea.
- El primer dibujado debe coincidir con el HTML prerenderizado: nada que dependa de la fecha, del
  azar o de `window` fuera de un efecto.
- No añadas una dependencia si el navegador o unas líneas bastan. Versiones con al menos siete días
  (`.npmrc`) y acciones de GitHub fijadas por commit.
- Los gastos (`src/story/content.ts`) suman el objetivo (`campaign.json`); una prueba lo comprueba.

## Commits

Una frase en inglés, en imperativo y sin punto final, con un emoji delante: ✨ función, 🐛 error,
📝 documentación, ♻️ refactorización, ✅ pruebas, 👷 CI, ⬆️ dependencias, 🔧 configuración, 🍱 fotos y
datos. El porqué va en el cuerpo.
