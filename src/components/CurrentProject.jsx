import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { currentProject } from '../data/content.js'

export default function CurrentProject() {
  return (
    <section className="border-b border-line py-16 md:py-24">
      <div className="max-w-page mx-auto px-5 md:px-10 lg:px-14">
        <Reveal>
          <p className="eyebrow">In progress</p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="border border-lineStrong p-7 md:p-11 relative bg-gradient-to-b from-river/5 to-transparent">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-amber border border-amber/40 px-3 py-1.5 rounded-full mb-5">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-amber"
                animate={{ opacity: [1, 0.4, 1], scale: [1, 1.6, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              />
              {currentProject.status}
            </span>
            <h3 className="font-display text-[26px] md:text-4xl text-paper mb-3">{currentProject.title}</h3>
            <span className="block font-mono text-xs text-river mb-4.5">{currentProject.role}</span>
            <p className="lede mb-6">{currentProject.description}</p>
            <div className="flex flex-wrap gap-2">
              {currentProject.stack.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
