export type Experience = {
  organisation: string
  role: string
  location: string
  period: string
  start: string // YYYY-MM
  end: string // YYYY-MM, last month included
  description: string
}

export type Project = {
  name: string
  role: string
  description: string
  tech: string[]
  preview?: { video: string; poster: string; alt: string }
  link?: { label: string; url: string }
}

export type SkillGroup = {
  label: string
  items: string[]
}

export const profile = {
  name: 'Kayleigh Zoë James',
  title: 'Junior Software Developer',
  tagline: 'C#/.NET · React · TypeScript · Cypress',
  location: 'Durban, KwaZulu-Natal',
  summary:
    'Computer Science and IT graduate from UKZN who has just completed a software development apprenticeship. I work across .NET backends, React front ends and automated testing, and I am looking for a junior developer role where I can keep learning from experienced developers.',
  email: 'kayleighzoejames27@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kayleigh-james-a69b39259',
  github: 'https://github.com/kayleighzoe',
  cv: '/Kayleigh-Zoe-James-CV.pdf',
}

export const experience: Experience[] = [
  {
    organisation: 'Kaleidocode Pivot',
    role: 'Apprentice Software Developer',
    location: 'Durban, KwaZulu-Natal',
    period: 'Jan 2026 – Dec 2026',
    start: '2026-01',
    end: '2026-12',
    description:
      'Completed a software development apprenticeship, including bootcamps in Agile Methodologies, Test Fundamentals, Business Analysis, Coding, Automation Testing, DevOps, SecOps and Professional Skills. Joined an enterprise team working on a commercial WiFi captive portal product in production: designed test cases, executed manual tests and logged defects, built an end-to-end Cypress automation suite covering the portal’s data capture, video, survey and voucher flows, and delivered backend work on a new feature plus backend refactoring in the .NET API, including database migration scripts and endpoints.',
  },
  {
    organisation: 'University of KwaZulu-Natal',
    role: 'Tutor/Demonstrator',
    location: 'Durban, KwaZulu-Natal',
    period: 'Aug 2023 – Nov 2025',
    start: '2023-08',
    end: '2025-11',
    description:
      'Helped first-year students in COMP107, COMP100, COMP102 and ISTN103 grasp concepts in the foundations of computer science and programming, troubleshoot logic issues in activities and foster a supportive learning environment.',
  },
  {
    organisation: 'QuantifyYourFuture Virtual Internship (SAGEA)',
    role: 'Virtual Intern',
    location: 'Durban, KwaZulu-Natal',
    period: 'Jan 2024 – Feb 2024',
    start: '2024-01',
    end: '2024-02',
    description:
      'Team-based projects facilitated by Absa, FirstRand, FNB and Nedbank, with exposure to data framing, exploration, interpretation, modelling and visualisation. Developed critical thinking, creativity, collaboration and communication skills.',
  },
]

export const projects: Project[] = [
  {
    name: 'Complexion',
    role: 'Full-Stack Developer · Personal project',
    description:
      'A community-based skin shade and undertone matching platform for makeup products. A multi-project .NET backend using Dapper and DBup for database migrations, structured across five schemas, applying SOLID and n-tier architecture, with structured logging in Serilog. Built with iterative code review cycles with a technical coach.',
    tech: ['C#', '.NET', 'Dapper', 'DBup', 'Serilog', 'React', 'NUnit', 'GitHub Actions', 'Docker Compose'],
    link: { label: 'View on GitHub', url: 'https://github.com/kayleighzoe/fsa-complexion' },
        preview: {
      video: '/complexion-demo.mp4',
      poster: '/complexion-poster.jpg',
      alt: 'Screen recording of Complexion: searching community shade recommendations',
    },
  },
]

export const skills: SkillGroup[] = [
  { label: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'SQL', 'HTML/CSS'] },
  { label: 'Frameworks & libraries', items: ['.NET (ASP.NET Core, Minimal APIs)', 'React', 'Entity Framework Core', 'Dapper', 'DBup'] },
  { label: 'Testing', items: ['Cypress', 'NUnit', 'NSubstitute', 'Page Object Model', 'Manual testing'] },
  { label: 'DevOps & tools', items: ['Git/GitHub', 'GitHub Actions', 'Docker', 'Docker Compose', 'Visual Studio', 'VS Code'] },
  { label: 'Practices', items: ['Agile/Scrum', 'REST APIs', 'SOLID', 'n-tier architecture', 'Code reviews'] },
]

export const education = {
  institution: 'University of KwaZulu-Natal',
  qualification: 'BSc Computer Science and Information Technology',
  period: 'Jan 2022 – Nov 2025',
  note: 'Awarded Dean’s Commendation in semester one. Golden Key Honour Society member.',
}