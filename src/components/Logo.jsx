import { useId } from 'react'

export default function Logo({ size = 36 }) {
  const uid = useId().replace(/:/g, 'u')

  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F80ED" />
          <stop offset="100%" stopColor="#6C5CE7" />
        </linearGradient>
        <linearGradient id={`glow-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F80ED" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#6C5CE7" stopOpacity="0.1" />
        </linearGradient>
        <filter id={`blur-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>

      {/* Outer glow */}
      <path d="M28 4 L49 16 L49 40 L28 52 L7 40 L7 16 Z" fill={`url(#glow-${uid})`} filter={`url(#blur-${uid})`} />

      {/* Hexagon body */}
      <path d="M28 5 L48 16.5 L48 39.5 L28 51 L8 39.5 L8 16.5 Z" fill={`url(#grad-${uid})`} />

      {/* Inner hex border */}
      <path d="M28 10 L43 18.5 L43 37.5 L28 46 L13 37.5 L13 18.5 Z" stroke="white" strokeWidth="0.5" strokeOpacity="0.2" fill="none" />

      {/* Neural network — lines */}
      <line x1="28" y1="25" x2="28" y2="16"   stroke="white" strokeWidth="1.4" strokeOpacity="0.65" strokeLinecap="round" />
      <line x1="28" y1="31" x2="28" y2="40"   stroke="white" strokeWidth="1.4" strokeOpacity="0.65" strokeLinecap="round" />
      <line x1="25.2" y1="26.4" x2="19" y2="22.5" stroke="white" strokeWidth="1.4" strokeOpacity="0.65" strokeLinecap="round" />
      <line x1="30.8" y1="26.4" x2="37" y2="22.5" stroke="white" strokeWidth="1.4" strokeOpacity="0.65" strokeLinecap="round" />
      <line x1="25.2" y1="29.6" x2="19" y2="33.5" stroke="white" strokeWidth="1.4" strokeOpacity="0.65" strokeLinecap="round" />
      <line x1="30.8" y1="29.6" x2="37" y2="33.5" stroke="white" strokeWidth="1.4" strokeOpacity="0.65" strokeLinecap="round" />

      {/* Outer ring */}
      <line x1="28" y1="16" x2="19" y2="22.5" stroke="white" strokeWidth="0.8" strokeOpacity="0.3" strokeLinecap="round" />
      <line x1="28" y1="16" x2="37" y2="22.5" stroke="white" strokeWidth="0.8" strokeOpacity="0.3" strokeLinecap="round" />
      <line x1="19" y1="22.5" x2="19" y2="33.5" stroke="white" strokeWidth="0.8" strokeOpacity="0.25" strokeLinecap="round" />
      <line x1="37" y1="22.5" x2="37" y2="33.5" stroke="white" strokeWidth="0.8" strokeOpacity="0.25" strokeLinecap="round" />
      <line x1="19" y1="33.5" x2="28" y2="40"   stroke="white" strokeWidth="0.8" strokeOpacity="0.3" strokeLinecap="round" />
      <line x1="37" y1="33.5" x2="28" y2="40"   stroke="white" strokeWidth="0.8" strokeOpacity="0.3" strokeLinecap="round" />

      {/* Outer nodes */}
      <circle cx="28" cy="16"   r="2.5" fill="white" fillOpacity="0.85" />
      <circle cx="19" cy="22.5" r="2.5" fill="white" fillOpacity="0.85" />
      <circle cx="37" cy="22.5" r="2.5" fill="white" fillOpacity="0.85" />
      <circle cx="19" cy="33.5" r="2.5" fill="white" fillOpacity="0.85" />
      <circle cx="37" cy="33.5" r="2.5" fill="white" fillOpacity="0.85" />
      <circle cx="28" cy="40"   r="2.5" fill="white" fillOpacity="0.85" />

      {/* Center node */}
      <circle cx="28" cy="28" r="4"   fill="white" fillOpacity="0.95" />
      <circle cx="28" cy="28" r="2"   fill={`url(#grad-${uid})`} />
    </svg>
  )
}
