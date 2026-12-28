import { type Volunteer, volunteers } from './content.ts'

function Portrait({ name, photo }: Volunteer) {
  const frame = 'mb-2 aspect-square w-full rounded-2xl'
  if (photo)
    return (
      <img
        className={`${frame} object-cover`}
        src={`./voluntarios/${photo}`}
        alt=""
        width={320}
        height={320}
        loading="lazy"
      />
    )
  return (
    <span
      aria-hidden="true"
      className={`${frame} grid place-items-center bg-navy text-6xl font-bold text-gold`}
    >
      {name.charAt(0)}
    </span>
  )
}

export function Volunteers() {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
      {volunteers.map((volunteer) => (
        <li key={volunteer.name} className="leading-snug">
          <Portrait {...volunteer} />
          <strong>{volunteer.name}</strong>
          <span className="block text-[15px] text-stone-600">{volunteer.role}</span>
        </li>
      ))}
    </ul>
  )
}
