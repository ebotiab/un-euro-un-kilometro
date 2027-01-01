import { formatEuros } from '../lib/format.ts'
import { text } from '../text.ts'
import { type Donation, type LiveDonations, timeAgo } from './donations.ts'

const FIRST = 3

function Rows({ donations, now }: { donations: Donation[]; now: number }) {
  return (
    <ul className="divide-y divide-stone-200">
      {donations.map(({ name, amount, at }, index) => (
        <li key={`${at}-${index}`} className="flex items-baseline justify-between gap-4 py-2">
          <span className="min-w-0 wrap-break-word">
            <strong className="block">{name ?? text.anonymous}</strong>
            <span className="text-[15px] text-stone-600">{timeAgo(at, now)}</span>
          </span>
          <span className="shrink-0 font-bold tabular-nums">{formatEuros(amount)}</span>
        </li>
      ))}
    </ul>
  )
}

/** Quién ha donado con tarjeta. Solo sale el nombre de quien lo ha escrito para la web. */
export function DonorList({ donations: { latest, receivedAt } }: { donations: LiveDonations }) {
  if (latest.length === 0) return null
  const rest = latest.slice(FIRST)
  return (
    <section aria-label={text.latestDonations}>
      <h2 className="text-lg font-bold">{text.latestDonations}</h2>
      <Rows donations={latest.slice(0, FIRST)} now={receivedAt} />
      {rest.length > 0 && (
        <details className="border-t border-stone-200">
          <summary className="min-h-11 cursor-pointer py-2.5 font-bold">{text.seeMore}</summary>
          <Rows donations={rest} now={receivedAt} />
        </details>
      )}
    </section>
  )
}
