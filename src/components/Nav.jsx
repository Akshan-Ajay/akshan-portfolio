import { motion, useScroll, useSpring } from 'framer-motion'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#research', label: 'Research' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 })

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-ink/80 backdrop-blur-md border-b border-line">
      <div className="max-w-page mx-auto px-5 md:px-10 lg:px-14 py-4 flex items-center justify-between">
        <a href="#top" className="font-mono text-[13px] tracking-wide text-paper flex items-baseline gap-1.5 no-underline">
          AKSHAN<span className="text-amber">.</span>SUTHAKARAN
        </a>
        <ul className="hidden md:flex gap-5 lg:gap-7 list-none m-0 p-0 font-mono text-xs tracking-wider uppercase">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-slate hover:text-paper transition-colors duration-300 relative group no-underline"
              >
                {l.label}
                <span className="absolute left-0 right-full bottom-[-3px] h-px bg-river transition-all duration-300 group-hover:right-0" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="h-0.5 w-full bg-line relative overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-riverDim to-river"
          style={{ scaleX: progress, transformOrigin: '0% 50%', width: '100%' }}
        />
      </div>
    </header>
  )
}
