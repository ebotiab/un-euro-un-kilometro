---
name: publicar-un-cambio
description: >-
  Lleva un cambio de código, textos o fotos desde una rama hasta la web publicada y comprobada.
  Úsala cuando un cambio esté listo para un pull request o haya que publicarlo.
---

# Publicar un cambio

Para solo cambiar la cifra o la novedad, usa `actualizar-la-campana`.

1. **Rama.** Parte de `main` al día, con un solo cambio por rama.
2. **Comprueba.** `npm run check`. Si cambia algo que se ve, míralo a 360 px y a 1280 px de ancho.
3. **Revisa el diff** pensando en que será público para siempre: claves, datos personales,
   matrículas y metadatos de las fotos. El autor de los commits usa su correo `noreply` de GitHub.
4. **Pull request**, con qué cambia y por qué, cómo verlo y qué se ha comprobado.
5. **Fusiona solo con permiso** del responsable y con «comprobar» en verde: fusionar es publicar.
6. **Comprueba la web** cuando acabe el trabajo «publicar»: la página carga, el cambio está y los
   datos de pago siguen siendo los de <https://wenearyou.org/donar>.

Si algo sale mal, revierte el commit con `git revert`; `main` no admite reescribir el historial.
