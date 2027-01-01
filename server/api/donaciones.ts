import { fetchSessions, readConfig, summarize } from '../donations.ts'

const headers = { 'Access-Control-Allow-Origin': '*', 'X-Content-Type-Options': 'nosniff' }

/** Los donativos con tarjeta, para la web. La caché evita preguntar a Stripe en cada visita. */
export async function GET(): Promise<Response> {
  try {
    const { key, paymentLink } = readConfig(process.env)
    return Response.json(summarize(await fetchSessions(key, paymentLink)), {
      headers: {
        ...headers,
        'Cache-Control': 'public, max-age=0, s-maxage=15, stale-while-revalidate=60',
      },
    })
  } catch (error) {
    // El detalle queda en el registro de Vercel; fuera no se cuenta nada.
    console.error(error instanceof Error ? error.message : 'Error desconocido')
    return Response.json(
      { error: 'No disponible' },
      { status: 502, headers: { ...headers, 'Cache-Control': 'no-store' } },
    )
  }
}
