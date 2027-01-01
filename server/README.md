# Donativos con tarjeta, al momento

La web enlaza a una página de pago de Stripe (Payment Link) de la fundación. Esta función, en
Vercel, lee los pagos de ese enlace y publica solo importe, hora y el nombre que cada uno escriba
para la web. No cobra, no guarda nada y no hay base de datos: los datos están en Stripe.

## Conectarlo

Todo en el panel de Stripe **de la fundación**. Primero en modo de prueba; después, igual en real.

1. **Enlace de pago** (<https://dashboard.stripe.com/payment-links/create>): el cliente elige el
   precio, en euros, de 1 € en adelante; propuesta, 20 €.
   - Campo personalizado de texto, opcional: «Nombre para la web, con tu importe».
     Es el único campo de texto que debe haber. No pidas el DNI ahí:
     [Stripe no permite datos personales en esos campos](https://docs.stripe.com/payment-links/customize#add-custom-fields).
   - Después del pago, redirigir a <https://ebotiab.github.io/un-euro-un-kilometro/#recaudado>.
2. **Clave restringida** (<https://dashboard.stripe.com/apikeys>): permisos personalizados, solo
   **lectura** de Checkout Sessions, PaymentIntents y Charges. El resto, ninguno. La función rechaza
   una clave con acceso completo.
3. **Vercel**: importar el repositorio con `server` como _Root Directory_ y dos variables de
   entorno: `STRIPE_KEY` (`rk_…`, marcada como secreta) y `STRIPE_PAYMENT_LINK` (`plink_…`, está en
   la dirección del enlace en el panel). La clave no se escribe en ningún otro sitio.
4. **Encenderlo**: las dos direcciones públicas en `src/live/live.json`. Con las dos en blanco, la
   web funciona como antes.

## Día a día

- **El total se reparte en dos.** `campaign.json` lleva Bizum y transferencias, sin los pagos de este
  enlace; la tarjeta se suma sola. Si se apuntan también a mano, se cuentan dos veces.
- **Quitar un nombre:** en el panel, abre el pago y añade el metadato `ocultar` con valor `si`. Sale
  como «Anónimo» en menos de un minuto.
- **Devoluciones y reclamaciones** se descuentan solas.
