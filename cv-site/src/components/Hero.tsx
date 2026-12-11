import { useState } from 'react'
import { profile } from '../data'

const sections = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
]

const linkClass =
  'rounded-full border-2 border-white px-4 py-2 font-semibold text-white transition hover:bg-white hover:text-blue-900 focus-visible:bg-white focus-visible:text-blue-900'

export function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <header className="bg-linear-to-br from-blue-900 to-blue-600 px-6 pb-10 pt-16 text-center text-white">
      {!photoFailed && (
        <img
          src="/profile.jpg"
          alt={`Photo of ${profile.name}`}
          onError={() => setPhotoFailed(true)}
          className="mx-auto mb-4 h-32 w-32 rounded-full border-4 border-white object-cover"
        />
      )}
      <h1 className="text-4xl font-bold sm:text-5xl">{profile.name}</h1>
      <p className="mt-2 text-xl font-semibold">{profile.title}</p>
      <p className="opacity-85">{profile.tagline}</p>
      <p className="opacity-85">{profile.location}</p>
      <p>
        <a href={`mailto:${profile.email}`} className="underline hover:opacity-80">
          {profile.email}
        </a>
      </p>
      <nav className="mt-6 flex flex-wrap justify-center gap-3">
        <a href={profile.cv} download className={linkClass}>
          Download CV
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
          LinkedIn
        </a>
      </nav>
      <nav
        aria-label="Sections"
        className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold"
      >
        {sections.map((section) => (
          <a key={section.href} href={section.href} className="transition hover:text-amber-300">
            {section.label}
          </a>
        ))}
      </nav>
    </header>
  )
}