import type { Experience } from '../data'

export function ExperienceItem({ item }: { item: Experience }) {
  return (
    <article className="mb-4 rounded-lg border border-gray-200 border-l-4 border-l-blue-900 bg-white p-4 shadow-sm">
      <h3 className="text-lg font-semibold">{item.role}</h3>
      <p className="mb-2 text-sm text-gray-500">
        {item.organisation} · {item.location} · {item.period}
      </p>
      <p>{item.description}</p>
    </article>
  )
}