import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { workflowSteps } from '../data/content.js'

function Step({ step, index }) {
  return (
    <motion.div
      className="flex-none w-[150px] text-center relative pt-6"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
    >
      {index > 0 && (
        <div className="absolute top-[30px] left-[-50%] w-full h-px bg-line z-[1]">
          <motion.div
            className="absolute inset-0 bg-riverDim origin-left"
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
            transition={{ duration: 0.6, delay: 0.1 }}
          />
        </div>
      )}
      <motion.div
        className="w-2.5 h-2.5 rounded-full border border-riverDim bg-inkSoft mx-auto mb-3.5 relative z-[2]"
        variants={{
          hidden: { backgroundColor: '#0F2A2F', boxShadow: '0 0 0 0px rgba(79,209,193,0)' },
          show: { backgroundColor: '#4FD1C1', boxShadow: '0 0 0 6px rgba(79,209,193,0.12)' },
        }}
        transition={{ duration: 0.4 }}
      />
      <span className="text-lg block mb-1.5">{step.emoji}</span>
      <div className="font-mono text-[11.5px] uppercase tracking-wider text-paperDim">{step.label}</div>
    </motion.div>
  )
}

export default function Workflow() {
  return (
    <section className="border-b border-line py-16 md:py-20">
      <div className="max-w-page mx-auto px-5 md:px-10 lg:px-14">
      <Reveal>
        <p className="eyebrow">How I work</p>
        <p className="lede mb-0">
          Every project below moves through the same stages — from raw numbers to something someone can actually
          act on.
        </p>
        <div className="flex overflow-x-auto gap-0 pb-5 mt-8 -mx-1 px-1">
          {workflowSteps.map((s, i) => (
            <Step key={s.label} step={s} index={i} />
          ))}
        </div>
      </Reveal>
      </div>
    </section>
  )
}
