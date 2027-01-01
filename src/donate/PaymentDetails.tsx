import type { ReactNode } from 'react'

import { CopyButton } from './CopyButton.tsx'
import { payment } from './payment.ts'

interface DetailProps {
  label: string
  value: string
  copyLabel: string
  children: ReactNode
}

function Detail({ label, value, copyLabel, children }: DetailProps) {
  return (
    <div className="py-5">
      <dt className="text-stone-600">{label}</dt>
      <dd className="mt-0.5 mb-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <strong className="text-[clamp(1.1rem,5.2vw,1.45rem)] tabular-nums">{value}</strong>
        <CopyButton value={value.replaceAll(' ', '')} label={copyLabel} />
      </dd>
      <dd>{children}</dd>
    </div>
  )
}

export function PaymentDetails() {
  return (
    <dl className="divide-y divide-stone-200 rounded-3xl bg-white px-6 py-1">
      <Detail
        label="Concepto, para Bizum y transferencia"
        value={payment.concept}
        copyLabel="el concepto"
      >
        Así sabemos que tu donativo es para este viaje. Añade tu nombre si cabe.
      </Detail>
      <Detail
        label="Bizum, en la opción de donar a una ONG"
        value={payment.bizum}
        copyLabel="el código de Bizum"
      >
        <p>
          ¿Tu banco no te deja donar por Bizum a una ONG? Haz una transferencia con el concepto{' '}
          {payment.concept}.
        </p>
        <p className="mt-2">
          Si no te deja escribir el concepto, avísanos por correo del importe y la fecha.
        </p>
      </Detail>
      <Detail
        label="Transferencia a Fundación Near You"
        value={payment.iban}
        copyLabel="el número de cuenta"
      >
        Puedes comprobar los datos en la web oficial,{' '}
        <a href="https://wenearyou.org/donar">wenearyou.org/donar</a>.
      </Detail>
    </dl>
  )
}
