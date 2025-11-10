'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Phone } from 'lucide-react'
import { skills,por,projects,contact,education } from '../data/resume'
export default function Home() {
  return (
    <main className="container py-10 md:py-14">
      {/* Header / Hero */}
      <section className="mb-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Suryansh Ayush</h1>
            <p className="text-zinc-600 dark:text-zinc-400 mt-1">
              B.Tech (DS &amp; AI), IIIT Dharwad — Full-stack &amp; AI/ML Developer
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <a className="badge" href={`tel:${contact.phone}`}>
              <Phone className="h-4 w-4 mr-2" /> {contact.phone}
            </a>
            <a className="badge" href={`mailto:${contact.email}`}>
              <Mail className="h-4 w-4 mr-2" /> {contact.email}
            </a>
            <a className="badge" href={contact.linkedin} target="_blank" rel="noreferrer">
              <Linkedin className="h-4 w-4 mr-2" /> LinkedIn
            </a>
            <a className="badge" href={contact.github} target="_blank" rel="noreferrer">
              <Github className="h-4 w-4 mr-2" /> GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Skills */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <h2 className="section-title">Skills</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {skills.map((group : any) => (
            <div key={group.title} className="card p-5">
              <h3 className="font-semibold mb-3">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((s : any) => (
                  <span key={s} className="badge">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Education */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <h2 className="section-title">Education</h2>
        <div className="space-y-4">
          {education.map((e : any) => (
            <div key={e.institute} className="card p-5">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                <div>
                  <div className="font-semibold">{e.institute}</div>
                  <div className="text-sm text-zinc-600 dark:text-zinc-400">{e.degree}</div>
                </div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">{e.duration}</div>
              </div>
              {e.note && <div className="text-sm mt-2">{e.note}</div>}
            </div>
          ))}
        </div>
      </motion.section>

      {/* Projects */}
      {/* Projects */}
<motion.section
  initial={{ opacity: 0, y: 12 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.4 }}
  className="mb-10"
>
  <h2 className="section-title">Projects</h2>
  <div className="grid md:grid-cols-2 gap-4">
    {projects.map((p) => (
      <div key={p.title} className="card p-5 hover:shadow-md transition-shadow">
        <div className="font-semibold mb-1">{p.title}</div>
        <div className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
          Tech: {p.tech.join(', ')}
        </div>
        <p className="text-sm leading-relaxed">{p.description}</p>

        <div className="flex gap-3 mt-3 text-sm">
          {p.links.github && (
            <a
              href={p.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="badge hover:opacity-80"
              aria-label={`${p.title} GitHub repository`}
            >
              GitHub
            </a>
          )}
          {p.links.demo && (
            <a
              href={p.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="badge hover:opacity-80"
              aria-label={`${p.title} Live Demo`}
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    ))}
  </div>
</motion.section>


      {/* Positions of Responsibility */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-12"
      >
        <h2 className="section-title">Positions of Responsibility</h2>
        <div className="card p-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
            <div>
              <div className="font-semibold">
                Technical Team Member — Return 0 (Coding Club, IIIT Dharwad)
              </div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">
                IIIT Dharwad, Dharwad, India
              </div>
            </div>
            <div className="text-sm text-zinc-600 dark:text-zinc-400">Apr 2024 — Present</div>
          </div>
          <ul className="list-disc pl-5 mt-3 space-y-1 text-sm">
            {por.bullets.map((b : any, idx : any) => (
              <li key={idx}>{b}</li>
            ))}
          </ul>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-zinc-600 dark:text-zinc-500">
        © {new Date().getFullYear()} Suryansh Ayush — Built with Next.js & Tailwind
      </footer>
    </main>
  )
}



