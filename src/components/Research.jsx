import Reveal from './Reveal.jsx'
import FloodCanvas from './FloodCanvas.jsx'
import { research } from '../data/content.js'

export default function Research() {
  return (
    <section id="research" className="bg-inkSoft border-b border-line py-16 md:py-28">
      <div className="max-w-page mx-auto px-5 md:px-10 lg:px-14 grid md:grid-cols-2 gap-10 md:gap-18 items-center">
        <Reveal>
          <p className="eyebrow">{research.eyebrow}</p>
          <h2 className="font-display font-medium text-[28px] md:text-[42px] leading-tight mb-5 text-paper">
            {research.title}
          </h2>
          <p className="lede">{research.body}</p>

          <div className="flex flex-wrap gap-2.5 mt-7">
            {research.pipeline.map((step, i) => (
              <span key={step} className="contents">
                <span className="font-mono text-[11.5px] text-paperDim bg-ink border border-lineStrong px-3 py-1.5">
                  {step}
                </span>
                {i < research.pipeline.length - 1 && <span className="text-riverDim self-center">→</span>}
              </span>
            ))}
          </div>

          <div className="mt-7 pl-4.5 py-4 border-l-2 border-amber bg-amber/[0.06] font-mono text-xs text-paperDim leading-relaxed">
            {research.scopeNote}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <FloodCanvas />
        </Reveal>
      </div>
    </section>
  )
}
