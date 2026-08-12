import Reveal from './Reveal.jsx'
import { aboutFacts } from '../data/content.js'

export default function About() {
  return (
    <section id="about" className="border-b border-line py-16 md:py-28">
      <div className="max-w-page mx-auto px-5 md:px-10 lg:px-14 grid md:grid-cols-[1.1fr_.9fr] gap-10 md:gap-20 items-start">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="font-display font-medium text-[28px] md:text-[44px] leading-tight mb-5 text-paper">
            Data that arrives over time, and a bias toward seeing change coming.
          </h2>
          <p className="lede">
            I'm a Data Science undergraduate at NSBM Green University, based in Trincomalee on Sri Lanka's east
            coast — a city shaped as much by its harbour and monsoon rains as by anything else. That geography
            shows up in the problems I gravitate toward: I like data where the goal isn't just to explain what
            happened, but to see what's about to. Outside coursework, I've forecast fifteen years of flight-landing
            traffic, dug through 43,000+ food-delivery records for the conditions that slow drivers down, and helped
            a five-person team build an AR café-ordering system from scratch. I also spent a year teaching science to
            O-Level students, which taught me more about explaining a model clearly than any textbook did.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-6 border-t border-line pt-6">
            {aboutFacts.map((f) => (
              <div key={f.label}>
                <strong className="block font-mono text-2xl md:text-3xl text-river mb-1.5">{f.value}</strong>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate">{f.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
