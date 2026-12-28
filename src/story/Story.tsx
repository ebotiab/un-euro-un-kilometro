import { text } from '../text.ts'
import { Expenses } from './Expenses.tsx'
import { Volunteers } from './Volunteers.tsx'

export function Story({ news }: { news: string | null }) {
  return (
    <div className="grid gap-10 [&>section]:grid [&>section]:gap-4">
      <p className="flex items-center gap-3.5 border-b border-stone-200 pb-6">
        <img src="./icon.png" alt="" width={52} height={52} className="size-13 rounded-full" />
        <span>
          <strong>{text.foundation}</strong> organiza esta campaña. Registro de Fundaciones, número
          3043.
        </span>
      </p>

      {news && (
        <section className="rounded-2xl bg-cream p-6">
          <h2>{text.latestNews}</h2>
          <p>{news}</p>
        </section>
      )}

      <section>
        <p className="text-xl leading-relaxed">
          El 1 de enero, mientras media España duerme la Nochevieja, saldremos de Barcelona al
          volante de una ambulancia cargada de material médico. Nos esperan unos 2.605 km hasta la
          frontera de Polonia con Ucrania, donde la entregaremos.
        </p>
        <p>
          Te pedimos un euro por cada kilómetro. En el mapa, la línea dorada avanza con cada
          donativo.
        </p>
      </section>

      <section>
        <h2>Tercer viaje, cuarta ambulancia</h2>
        <p>
          Near You ya ha hecho dos viajes como este y ha entregado tres ambulancias. Con esta serán
          cuatro. Las dona la empresa SSG Vehículos, de Sevilla, y Near You se ocupa de llevarlas
          hasta la frontera y entregarlas a sus contactos en Ucrania.
        </p>
        <p>
          En el último viaje fueron dos. Hubo una avería cerca de Chamonix, frenos recalentados en
          los Alpes y otra avería en la nieve, y{' '}
          <a href="https://wenearyou.org/noticias/camino-a-ucrania-dos-ambulancias">
            las dos llegaron
          </a>
          .
        </p>
      </section>

      <section>
        <h2>Quiénes la llevamos</h2>
        <Volunteers />
      </section>

      <section>
        <h2>A qué va cada euro</h2>
        <Expenses />
        <p className="text-stone-600">
          Lo de trenes y avión ya está gastado; el resto son estimaciones. Dos noches dormiremos en
          un alojamiento y el resto, en la ambulancia. Los gastos del viaje los paga la fundación, y
          tu donativo los cubre. Si reunimos más, la diferencia irá al{' '}
          <a href="https://wenearyou.org/proyectos/centro-ayuda-humanitaria-ucrania">
            centro de ayuda humanitaria
          </a>{' '}
          que apoya en Ucrania. A la vuelta publicaremos aquí las cuentas.
        </p>
      </section>
    </div>
  )
}
