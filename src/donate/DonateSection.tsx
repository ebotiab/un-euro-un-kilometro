import { formatEuros } from '../lib/format.ts'
import { cardUrl } from '../live/config.ts'
import { text } from '../text.ts'
import { costAfterDeduction } from './deduction.ts'
import { payment, suggestedAmounts } from './payment.ts'
import { PaymentDetails } from './PaymentDetails.tsx'

interface DonateSectionProps {
  /** Enlace de pago de Stripe; sin él, no se ofrece la tarjeta. */
  paymentLink: string | undefined
  amount: number
  onAmountChange: (amount: number) => void
}

export function DonateSection({ paymentLink, amount, onAmountChange }: DonateSectionProps) {
  return (
    <section id="donar" className="bg-gold text-navy">
      <div className="wrap grid gap-10 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16">
        <div>
          <h2>{text.howMany}</h2>
          <fieldset className="mt-5 mb-4 flex flex-wrap gap-2.5">
            <legend className="sr-only">{text.amount}</legend>
            {suggestedAmounts.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === amount}
                className="button bg-white px-5 aria-pressed:bg-navy aria-pressed:text-white"
                onClick={() => onAmountChange(option)}
              >
                {formatEuros(option)}
              </button>
            ))}
          </fieldset>
          <p aria-live="polite" className="text-xl leading-snug font-bold">
            {text.amountResult(
              formatEuros(amount),
              amount,
              formatEuros(costAfterDeduction(amount)),
            )}
          </p>
          {paymentLink && (
            <div className="mt-5">
              <a
                className="button w-full bg-navy text-white hover:bg-navy-light sm:w-auto"
                href={cardUrl(paymentLink, amount)}
                rel="noreferrer"
              >
                {text.donateByCard(formatEuros(amount))}
              </a>
              <p className="mt-3">
                Pagas en la página segura de Stripe, a la cuenta de la fundación. Allí puedes
                cambiar el importe. En la web saldrá tu donativo como «{text.anonymous}», o con tu
                nombre si lo escribes. Stripe le cobra a la fundación una comisión.
              </p>
            </div>
          )}
          <h3 className="mt-6 mb-1 text-lg font-bold">Para desgravar</h3>
          <p>
            Pide tu certificado a <a href={`mailto:${payment.email}`}>{payment.email}</a> con tu
            nombre completo, tu DNI, el importe y la fecha. En el IRPF se deduce el 80&nbsp;% de los
            primeros 250&nbsp;€ que dones en el año entre todas las entidades, y el 40&nbsp;% del
            resto. Lo que llegue hasta el 31 de diciembre de 2026 entra en la declaración de 2026.
          </p>
        </div>
        <PaymentDetails />
      </div>
    </section>
  )
}
