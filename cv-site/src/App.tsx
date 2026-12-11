import { Briefcase, Code, FolderGit2, GraduationCap, User } from 'lucide-react'
import { Hero } from './components/Hero'
import { Section } from './components/Section'
import { Reveal } from './components/Reveal'
import { ExperienceItem } from './components/ExperienceItem'
import { ProjectCard } from './components/ProjectCard'
import { education, experience, profile, projects, skills } from './data'

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Hero />
      <main>
        <Section id="about" title="About" icon={<User aria-hidden="true" />} tone="tinted">
          <Reveal>
            <p>{profile.summary}</p>
          </Reveal>
        </Section>

        <Section id="experience" title="Experience" icon={<Briefcase aria-hidden="true" />} tone="white">
          <ol className="relative border-l-2 border-blue-200 pl-8">
            {experience.map((item) => (
              <li key={item.organisation} className="relative pb-8 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[41px] top-6 h-4 w-4 rounded-full border-4 border-white bg-blue-900 ring-2 ring-blue-900"
                />
                <Reveal>
                  <ExperienceItem item={item} />
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects" icon={<FolderGit2 aria-hidden="true" />} tone="tinted">
          {projects.map((project) => (
            <Reveal key={project.name}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </Section>

        <Section id="skills" title="Skills" icon={<Code aria-hidden="true" />} tone="white">
          {skills.map((group) => (
            <Reveal key={group.label}>
              <div className="mb-4">
                <h3 className="mb-1 font-semibold">{group.label}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full bg-blue-50 px-3 py-0.5 text-sm text-blue-900">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </Section>

        <Section id="education" title="Education" icon={<GraduationCap aria-hidden="true" />} tone="tinted">
          <Reveal>
            <article className="rounded-lg border border-gray-200 border-l-4 border-l-blue-900 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <h3 className="text-lg font-semibold">{education.qualification}</h3>
              <p className="mb-2 text-sm text-gray-500">
                {education.institution} · {education.period}
              </p>
              <p>{education.note}</p>
            </article>
          </Reveal>
        </Section>
      </main>
      <footer className="border-t border-gray-200 p-6 text-center text-gray-500">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </div>
  )
}

export default App