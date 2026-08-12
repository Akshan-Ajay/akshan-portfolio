import Reveal from './Reveal.jsx'
import { timeline, certifications, learning } from '../data/content.js'

export default function Timeline() {
  return (
    <section className="bg-inkSoft border-b border-line py-16 md:py-28">
      <div className="max-w-page mx-auto px-5 md:px-10 lg:px-14">
        <Reveal>
          <p className="eyebrow">Education &amp; Experience</p>
        </Reveal>

        <div className="flex flex-col mt-10">
          {timeline.map((t, i) => (
            <Reveal
              as="div"
              key={t.title}
              className={`grid md:grid-cols-[170px_1fr] gap-3 md:gap-6 py-8 border-t border-line ${
                i === timeline.length - 1 ? 'border-b' : ''
              }`}
            >
              <div className="font-mono text-xs text-river tracking-wide">{t.date}</div>
              <div>
                <h3 className="font-display text-[19px] md:text-[23px] text-paper mb-1.5">{t.title}</h3>
                <span className="block font-mono text-xs text-slate mb-3.5">{t.org}</span>
                {t.points && (
                  <ul className="list-none m-0 p-0 mt-3">
                    {t.points.map((p) => (
                      <li key={p} className="relative pl-4.5 mb-2 text-paperDim text-sm leading-relaxed">
                        <span className="absolute left-0 top-0 text-riverDim">—</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
                {t.coursework && (
                  <div className="flex flex-wrap gap-2 mt-3.5">
                    {t.coursework.map((c) => (
                      <span key={c} className="font-mono text-[11px] text-paperDim border border-lineStrong px-2.5 py-1.5">
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-18 mt-6">
          <Reveal>
            <p className="eyebrow">Certifications</p>
            <ul className="list-none m-0 p-0 mt-6">
              {certifications.map((c, i) => (
                <li
                  key={c}
                  className="flex items-baseline gap-3.5 py-4 border-t border-line last:border-b text-[14.5px] text-paperDim"
                >
                  <span className="font-mono text-river text-[11px]">{String(i + 1).padStart(2, '0')}</span>
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow">Currently learning</p>
            <ul className="flex flex-col gap-3.5 mt-6 list-none m-0 p-0">
              {learning.map((l) => (
                <li
                  key={l.area}
                  className="flex justify-between items-center text-sm pb-3.5 border-b border-line text-paperDim gap-4"
                >
                  <span className="font-mono text-xs text-paper uppercase tracking-wide whitespace-nowrap">
                    {l.area}
                  </span>
                  <span className="text-right">{l.focus}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
