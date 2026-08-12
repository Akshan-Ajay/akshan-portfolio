import { useEffect, useRef } from 'react'

export default function FloodCanvas() {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let W = 0
    let H = 0
    let running = false
    let rafId = null
    let level = 0.28
    let targetLevel = 0.28
    const history = []
    let drops = []

    function makeDrop() {
      return { x: Math.random() * W, y: -10, speed: 2 + Math.random() * 3, len: 8 + Math.random() * 10 }
    }

    function resize() {
      const rect = wrap.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = rect.width
      H = rect.height
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      drops = Array.from({ length: 46 }, makeDrop)
      history.length = 0
    }
    resize()
    window.addEventListener('resize', resize)

    function draw() {
      ctx.clearRect(0, 0, W, H)

      ctx.strokeStyle = 'rgba(242,236,223,0.05)'
      ctx.lineWidth = 1
      for (let gx = 0; gx < W; gx += Math.max(30, W / 8)) {
        ctx.beginPath()
        ctx.moveTo(gx, 0)
        ctx.lineTo(gx, H)
        ctx.stroke()
      }
      for (let gy = 0; gy < H; gy += Math.max(30, H / 8)) {
        ctx.beginPath()
        ctx.moveTo(0, gy)
        ctx.lineTo(W, gy)
        ctx.stroke()
      }

      ctx.strokeStyle = 'rgba(79,209,193,0.55)'
      ctx.lineWidth = 1.4
      drops.forEach((d) => {
        ctx.beginPath()
        ctx.moveTo(d.x, d.y)
        ctx.lineTo(d.x - 2, d.y + d.len)
        ctx.stroke()
        d.y += d.speed
        if (d.y > H * (1 - level) + 10) {
          Object.assign(d, makeDrop())
        }
      })

      if (Math.random() < 0.006) targetLevel = 0.35 + Math.random() * 0.45
      level += (targetLevel - level) * 0.02

      history.push(level)
      if (history.length > Math.floor(W)) history.shift()

      const waterY = H * (1 - level)
      const grad = ctx.createLinearGradient(0, waterY, 0, H)
      grad.addColorStop(0, 'rgba(79,209,193,0.28)')
      grad.addColorStop(1, 'rgba(79,209,193,0.06)')
      ctx.fillStyle = grad
      ctx.fillRect(0, waterY, W, H - waterY)

      ctx.beginPath()
      const step = W / Math.max(1, history.length - 1)
      history.forEach((v, idx) => {
        const x = idx * step
        const y = H * (1 - v)
        if (idx === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
      ctx.strokeStyle = level > 0.5 ? '#E7A23A' : '#4FD1C1'
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.font = '11px "IBM Plex Mono", monospace'
      ctx.fillStyle = level > 0.5 ? '#E7A23A' : '#7E9793'
      const label = level > 0.65 ? 'RISK: HIGH' : level > 0.5 ? 'RISK: MEDIUM' : 'RISK: LOW'
      ctx.fillText(label, 12, 20)
      ctx.fillText('LEVEL ' + (level * 100).toFixed(1) + '%', 12, 36)

      if (running && !reduce) rafId = requestAnimationFrame(draw)
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !running) {
            running = true
            if (reduce) {
              draw()
            } else {
              rafId = requestAnimationFrame(draw)
            }
          } else if (!entry.isIntersecting) {
            running = false
            if (rafId) cancelAnimationFrame(rafId)
          }
        })
      },
      { threshold: 0.15 }
    )
    io.observe(wrap)

    return () => {
      window.removeEventListener('resize', resize)
      io.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div ref={wrapRef} className="relative border border-lineStrong bg-ink aspect-square overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute bottom-0 left-0 right-0 px-4.5 py-3.5 font-mono text-[10.5px] tracking-wide text-slate bg-gradient-to-t from-ink/90 to-transparent">
        Simulated rainfall accumulating into a river-level reading — illustrative, not live data.
      </div>
    </div>
  )
}
