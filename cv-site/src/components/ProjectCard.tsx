import type { Project } from '../data'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="mb-4 rounded-lg border border-gray-200 border-l-4 border-l-blue-900 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {project.preview && (
        <video
          className="mb-4 w-full rounded-md border border-gray-200"
          src={project.preview.video}
          poster={project.preview.poster}
          aria-label={project.preview.alt}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
      <h3 className="text-lg font-semibold">{project.name}</h3>
      <p className="mb-2 text-sm text-gray-500">{project.role}</p>
      <p>{project.description}</p>
      <ul className="my-3 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <li key={t} className="rounded-full bg-blue-50 px-3 py-0.5 text-sm text-blue-900">
            {t}
          </li>
        ))}
      </ul>
      {project.link && (
        <a
          href={project.link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-blue-900 underline"
        >
          {project.link.label}
        </a>
      )}
    </article>
  )
}