import { useState } from 'react'

import data from './campaign/campaign.json'
import { addDonations, parseCampaign, shareOfGoal } from './campaign/campaign.ts'
import { FundraisingCard } from './campaign/FundraisingCard.tsx'
import { ShareLink } from './campaign/ShareLink.tsx'
import { DonateSection } from './donate/DonateSection.tsx'
import { defaultAmount } from './donate/payment.ts'
import { StickyDonate } from './donate/StickyDonate.tsx'
import { useDonations } from './live/useDonations.ts'
import { RouteMap } from './map/RouteMap.tsx'
import { Story } from './story/Story.tsx'
import { text } from './text.ts'

const published = parseCampaign(data)
const live = import.meta.env.VITE_LIVE

function Header() {
  return (
    <header className="bg-navy">
      <div className="wrap flex items-center justify-between py-3">
        <a href="https://wenearyou.org">
          <img src="./logo-blanco.png" alt={text.foundation} width={126} height={43} />
        </a>
        <ShareLink className="button min-h-11 text-white ring-[1.5px] ring-white/50 ring-inset hover:bg-navy-light">
          {text.share}
        </ShareLink>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-navy text-[15px] text-stone-300">
      <div className="wrap grid gap-2 pt-8 pb-26 lg:pb-10">
        <p>
          {text.foundation}, CIF G21897772. <a href="https://wenearyou.org">wenearyou.org</a>
        </p>
        <p>
          {live && 'Los donativos con tarjeta se suman solos. '}
          {live ? 'Los de Bizum y transferencia se suman' : 'La cifra se actualiza'} a mano con lo
          que llega a la cuenta de la fundación con el concepto UCRANIA, así que tu donativo puede
          tardar en aparecer.
        </p>
        <p>
          Mapa: Natural Earth. Ruta: © colaboradores de{' '}
          <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>.
        </p>
      </div>
    </footer>
  )
}

export function App() {
  const [amount, setAmount] = useState<number>(defaultAmount)
  const donations = useDonations(live?.donationsUrl)
  const campaign = addDonations(published, donations?.total ?? 0)
  const { raised, goal, news } = campaign
  return (
    <>
      <Header />
      <main>
        <div className="wrap grid gap-6 pt-7 pb-14 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-x-11 lg:pt-10 lg:pb-18">
          <h1 className="lg:col-span-2 lg:max-w-[20em]">{text.title}</h1>
          <RouteMap done={shareOfGoal(raised, goal)} next={shareOfGoal(raised + amount, goal)} />
          <div className="lg:row-span-2">
            <FundraisingCard campaign={campaign} donations={donations} />
          </div>
          <Story news={news} />
        </div>
        <DonateSection paymentLink={live?.paymentLink} amount={amount} onAmountChange={setAmount} />
      </main>
      <Footer />
      <StickyDonate after="recaudado" until="donar" />
    </>
  )
}
