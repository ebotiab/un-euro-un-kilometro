import { formatEuros } from '../lib/format.ts'
import { text } from '../text.ts'
import { expenses } from './content.ts'

const largest = Math.max(...expenses.map(({ amount }) => amount))

export function Expenses() {
  return (
    <ul className="grid gap-4">
      {expenses.map(({ label, amount, estimate }) => (
        <li key={label} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
          {label}
          <strong className="tabular-nums">
            {estimate ? text[estimate](formatEuros(amount)) : formatEuros(amount)}
          </strong>
          <progress
            aria-hidden="true"
            className={`bar col-span-2 h-2.5 ${estimate === 'upTo' ? 'bar-stone-400' : 'bar-navy'}`}
            max={largest}
            value={amount}
          />
        </li>
      ))}
    </ul>
  )
}
