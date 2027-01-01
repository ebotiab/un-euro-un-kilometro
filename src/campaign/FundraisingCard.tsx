import { formatDay, formatEuros } from '../lib/format.ts'
import { text } from '../text.ts'
import type { LiveDonations } from '../live/donations.ts'
import { DonorList } from '../live/DonorList.tsx'
import { type Campaign, shareOfGoal } from './campaign.ts'
import { ShareLink } from './ShareLink.tsx'

function status({ goal, raised, donors }: Campaign): string {
  if (raised === 0) return text.notStarted
  const rest = raised < goal ? text.missing(formatEuros(goal - raised)) : text.goalReached
  return donors > 0 ? `${text.donors(donors)} ${rest}` : rest
}

/** Lo recaudado y los botones para donar y compartir. En pantallas anchas acompaña al bajar. */
export function FundraisingCard({
  campaign,
  donations,
}: {
  campaign: Campaign
  donations: LiveDonations | null
}) {
  const { goal, raised, updatedAt } = campaign
  const updated = donations ? text.updatedLive : text.updated
  return (
    <aside
      id="recaudado"
      aria-label={text.fundraising}
      className="grid gap-4 rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/8 lg:sticky lg:top-6 lg:self-start"
    >
      <p className="text-stone-600">
        <strong className="block text-5xl font-bold tracking-tight text-navy tabular-nums">
          {formatEuros(raised)}
        </strong>
        {text.raisedOf(formatEuros(goal))}
      </p>
      <progress
        aria-label={text.progress}
        className="bar h-3 bar-gold"
        max={1}
        value={shareOfGoal(raised, goal)}
      />
      <p>{status(campaign)}</p>
      <a className="button bg-gold text-navy hover:bg-gold-light" href="#donar">
        {text.donate}
      </a>
      <ShareLink className="button bg-navy text-white hover:bg-navy-light">
        {text.shareOnWhatsApp}
      </ShareLink>
      <p className="text-[15px] text-stone-600">
        El dinero llega directamente a la cuenta de la fundación.
        {updatedAt && ` ${updated(formatDay(updatedAt))}`}
      </p>
      {donations && <DonorList donations={donations} />}
    </aside>
  )
}
