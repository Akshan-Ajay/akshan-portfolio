import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { projects } from '../data/content.js'

function ProjectRow({ p, index, isLast }) {
  return (
    <Reveal
      as="div"
      className={`grid md:grid-cols-[.9fr_1.5fr] gap-8 md:gap-16 py-11 border-t border-line ${
        isLast ? 'border-b' : ''
      }`}
    >
      <div>
        <span className="font-mono text-[11.5px] uppercase tracking-wider text-amber">{p.type}</span>
        <h3 className="font-display text-2xl md:text-[32px] text-paper mt-2.5 mb-2.5 leading-tight">{p.title}</h3>
        <p className="font-mono text-xs text-slate">{p.stack}</p>
        <a
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 mt-4.5 font-mono text-xs text-river no-underline border-b border-transparent hover:border-river transition-colors"
        >
          View on GitHub <ArrowUpRight size={14} />
        </a>
      </div>
      <div>
        <ul className="list-none m-0 p-0 mb-5">
          {p.points.map((pt) => (
            <li key={pt} className="relative pl-4.5 mb-2.5 text-paperDim text-[14.5px] leading-relaxed">
              <span className="absolute left-0 top-0 text-riverDim">—</span>
              {pt}
            </li>
          ))}
        </ul>
        {p.stats.length > 0 && (
          <div className="flex gap-6 flex-wrap my-5 py-4 border-t border-b border-dashed border-lineStrong">
            {p.stats.map((s) => (
              <div key={s.label}>
                <strong className="block font-mono text-river text-xl">{s.value}</strong>
                <span className="font-mono text-[10.5px] text-slate uppercase tracking-wider">{s.label}</span>
              </div>
            ))}
          </div>
        )}
        {p.note && <p className="font-mono text-xs text-slate mt-3">{p.note}</p>}
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="work" className="bg-inkSoft border-b border-line py-16 md:py-28">
      <div className="max-w-page mx-auto px-5 md:px-10 lg:px-14">
        <Reveal>
          <p className="eyebrow">Selected Work</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display font-medium text-[28px] md:text-[44px] text-paper">
            Three projects, three kinds of forecasting problem.
          </h2>
        </Reveal>
        <div className="flex flex-col mt-6">
          {projects.map((p, i) => (
            <ProjectRow p={p} index={i} isLast={i === projects.length - 1} key={p.title} />
          ))}
        </div>
      </div>
    </section>
  )
}
