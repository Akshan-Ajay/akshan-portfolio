import { motion } from 'framer-motion'
import { profile, heroStats } from '../data/content.js'

const contours = [
  'M-50,150 C 200,80 400,220 650,140 S 1100,80 1300,180',
  'M-50,260 C 220,190 420,330 680,250 S 1120,190 1300,290',
  'M-50,370 C 240,300 440,440 700,360 S 1140,300 1300,400',
  'M-50,480 C 260,410 460,550 720,470 S 1160,410 1300,510',
  'M-50,590 C 280,520 480,660 740,580 S 1180,520 1300,620',
  'M-50,700 C 300,630 500,770 760,690 S 1200,630 1300,730',
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } },
}

export default function Hero() {
  return (
    <section className="min-h-[100svh] flex items-center pt-24 border-b border-line relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-50" aria-hidden="true">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          {contours.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              fill="none"
              stroke="#2E8E85"
              strokeWidth="1"
              opacity="0.35"
              animate={{ y: [0, 14, 0, -14, 0] }}
              transition={{ duration: 9 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
            />
          ))}
        </svg>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-page mx-auto px-5 md:px-10 lg:px-14 w-full"
      >
        <motion.p variants={item} className="eyebrow">
          Data Science Undergraduate · {profile.location}
        </motion.p>
        <motion.h1
          variants={item}
          className="font-display font-medium text-[42px] md:text-7xl lg:text-8xl leading-[1.02] tracking-tight text-paper"
        >
          {profile.name}
        </motion.h1>
        <motion.p variants={item} className="font-display italic font-normal text-river text-xl md:text-3xl mt-3.5">
          {profile.tagline}
        </motion.p>
        <motion.p variants={item} className="lede mt-6">
          {profile.summary}
        </motion.p>
        <motion.div variants={item} className="flex gap-4 flex-wrap mt-10">
          <a href="#work" className="btn btn-primary">
            View my work →
          </a>
          <a href="#contact" className="btn btn-ghost">
            Get in touch
          </a>
        </motion.div>
        <motion.div variants={item} className="flex gap-6 md:gap-14 flex-wrap mt-16 font-mono text-xs text-slate tracking-wide">
          {heroStats.map((s) => (
            <div key={s.label}>
              <strong className="block text-paper text-[15px] font-sans font-semibold mb-1">{s.value}</strong>
              {s.label}
            </div>
          ))}
        </motion.div>
      </motion.div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 font-mono text-[10px] text-slate tracking-[.2em] uppercase flex flex-col items-center gap-2">
        <span>Scroll</span>
        <motion.span
          className="w-px h-8 bg-gradient-to-b from-river to-transparent origin-top"
          animate={{ scaleY: [0, 1, 1, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', times: [0, 0.5, 0.5, 1] }}
        />
      </div>
    </section>
  )
}
