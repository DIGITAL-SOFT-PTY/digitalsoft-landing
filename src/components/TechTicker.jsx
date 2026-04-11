import { useState } from 'react'

const row1 = [
  { name: 'React',          color: '#61dafb' },
  { name: 'TypeScript',     color: '#3178c6' },
  { name: 'Next.js',        color: '#e2e8f0' },
  { name: 'Node.js',        color: '#68a063' },
  { name: 'Python',         color: '#ffd343' },
  { name: 'PostgreSQL',     color: '#336791' },
  { name: 'MongoDB',        color: '#4db33d' },
  { name: 'Docker',         color: '#2496ed' },
  { name: 'AWS',            color: '#ff9900' },
  { name: 'Flutter',        color: '#54c5f8' },
  { name: 'Vue.js',         color: '#41b883' },
  { name: 'Tailwind CSS',   color: '#38bdf8' },
]

const row2 = [
  { name: 'GraphQL',        color: '#e535ab' },
  { name: 'Redis',          color: '#dc382d' },
  { name: 'Kubernetes',     color: '#326ce5' },
  { name: 'Firebase',       color: '#ffca28' },
  { name: 'Laravel',        color: '#ff2d20' },
  { name: 'FastAPI',        color: '#009688' },
  { name: 'Spring Boot',    color: '#6db33f' },
  { name: 'MySQL',          color: '#00758f' },
  { name: 'React Native',   color: '#61dafb' },
  { name: 'Figma',          color: '#f24e1e' },
  { name: 'GitHub Actions', color: '#2088ff' },
  { name: 'Supabase',       color: '#3ecf8e' },
]

function Pill({ name, color }) {
  return (
    <div
      className="flex items-center gap-2 px-4 py-2 rounded-full mx-2 flex-shrink-0"
      style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.13)' }}
    >
      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
      <span className="text-sm font-medium whitespace-nowrap" style={{ color: 'rgba(255,255,255,0.88)' }}>{name}</span>
    </div>
  )
}

function MarqueeRow({ items, reverse = false, speed = 40 }) {
  const [paused, setPaused] = useState(false)

  return (
    <div
      className="relative overflow-hidden py-2"
      style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex w-max"
        style={{
          animation: `${reverse ? 'marquee-rev' : 'marquee-fwd'} ${speed}s linear infinite`,
          animationPlayState: paused ? 'paused' : 'running',
        }}
      >
        {[...items, ...items, ...items].map((t, i) => (
          <Pill key={`${t.name}-${i}`} {...t} />
        ))}
      </div>
    </div>
  )
}

export default function TechTicker() {
  return (
    <section
      className="py-14 overflow-hidden"
      style={{
        background: '#0A2540',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div className="text-center mb-8">
        <span
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: 'rgba(255,255,255,0.6)' }}
        >
          Tecnologías que dominamos
        </span>
      </div>
      <div className="space-y-3">
        <MarqueeRow items={row1} reverse={false} speed={40} />
        <MarqueeRow items={row2} reverse={true}  speed={50} />
      </div>
    </section>
  )
}
