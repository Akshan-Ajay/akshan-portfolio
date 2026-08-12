import { Mail, Phone, Linkedin, Github } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { profile } from '../data/content.js'

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-28">
      <div className="max-w-page mx-auto px-5 md:px-10 lg:px-14">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="font-display font-medium text-[34px] md:text-[60px] max-w-[14ch] text-paper leading-tight">
            Working on something forecasting-shaped? Let's talk.
          </h2>
          <p className="lede mt-4.5">Open to Data Scientist and Machine Learning internship roles.</p>
          <div className="flex flex-wrap gap-4 mt-11">
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-[13px] no-underline text-paper border border-lineStrong px-5 py-3.5 inline-flex items-center gap-2.5 hover:border-river hover:text-river hover:-translate-y-0.5 transition-all duration-300"
            >
              <Mail size={15} /> {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              className="font-mono text-[13px] no-underline text-paper border border-lineStrong px-5 py-3.5 inline-flex items-center gap-2.5 hover:border-river hover:text-river hover:-translate-y-0.5 transition-all duration-300"
            >
              <Phone size={15} /> {profile.phone}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] no-underline text-paper border border-lineStrong px-5 py-3.5 inline-flex items-center gap-2.5 hover:border-river hover:text-river hover:-translate-y-0.5 transition-all duration-300"
            >
              <Linkedin size={15} /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] no-underline text-paper border border-lineStrong px-5 py-3.5 inline-flex items-center gap-2.5 hover:border-river hover:text-river hover:-translate-y-0.5 transition-all duration-300"
            >
              <Github size={15} /> GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
