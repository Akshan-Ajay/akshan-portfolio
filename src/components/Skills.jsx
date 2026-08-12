import Reveal from './Reveal.jsx'
import { skillGroups } from '../data/content.js'

export default function Skills() {
  return (
    <section id="skills" className="border-b border-line py-16 md:py-28">
      <div className="max-w-page mx-auto px-5 md:px-10 lg:px-14">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="font-display font-medium text-[28px] md:text-[44px] text-paper">The toolkit, by station.</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line mt-12">
            {skillGroups.map((g) => (
              <div className="bg-ink p-7" key={g.title}>
                <h3 className="font-mono text-xs uppercase tracking-wider text-river font-semibold mb-4">
                  {g.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {g.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
