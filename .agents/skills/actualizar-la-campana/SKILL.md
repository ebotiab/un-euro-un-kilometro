---
name: actualizar-la-campana
description: >-
  Actualiza lo recaudado, el número de donantes o la última novedad en la web de donaciones. Úsala
  cuando alguien dé un total nuevo («llevamos 350 €») o quiera contar una novedad del viaje.
---

# Actualizar la campaña

El total es el acumulado que confirma la fundación, no lo que ha entrado hoy. Si no está claro cuál
de los dos te dan, o si el nuevo es menor que el publicado, pregunta antes de seguir.

Si la tarjeta está encendida (`src/live/live.json`), el total que se apunta es el de Bizum y
transferencias: los pagos con tarjeta de la web se suman solos. Pregunta si el que te dan los incluye.

1. Mira lo publicado en `src/campaign/campaign.json`.
2. La novedad es pública: máximo 280 caracteres, sin nombres de donantes ni datos del vehículo. En
   blanco se conserva la anterior.
3. Lanza la acción, que valida, guarda en `main` y publica:

   ```sh
   gh workflow run actualizar.yml -f total="350,50" -f donantes="12" -f novedad="Ya en Lyon"
   ```

   Sin permiso para lanzarla, dale al responsable el enlace
   <https://github.com/ebotiab/un-euro-un-kilometro/actions/workflows/actualizar.yml> y los valores
   que debe escribir.

4. Cuando termine, abre <https://ebotiab.github.io/un-euro-un-kilometro/> y comprueba la cifra y la
   fecha. La caché puede tardar hasta diez minutos.
