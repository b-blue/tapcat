import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Box, Button, Chip, Paper, Slider, Typography } from '@mui/material'
import './App.css'

export function PondDefinitions() {
  return (
    <defs>
      <radialGradient id="pond-water">
        <stop stopColor="#205a52" />
        <stop offset="1" stopColor="#082d2c" />
      </radialGradient>
      <radialGradient id="night-water">
        <stop stopColor="#111b43" />
        <stop offset="1" stopColor="#050a1d" />
      </radialGradient>
      <pattern id="paper-grain" width="17" height="17" patternUnits="userSpaceOnUse">
        <path d="M1 4h1 M10 2h2 M5 12h1 M14 14h2" stroke="#fff" strokeOpacity=".09" strokeWidth=".7" />
        <path d="M7 6h2 M1 15h1 M13 8h1" stroke="#000" strokeOpacity=".12" strokeWidth=".7" />
      </pattern>
      <pattern id="pond-sand" width="29" height="23" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="5" r=".7" fill="#d0c59b" />
        <circle cx="19" cy="13" r="1" fill="#d0c59b" />
        <path d="M10 19h2 M24 3h2 M4 16h1" stroke="#d0c59b" strokeWidth=".7" />
      </pattern>
      <filter id="glow" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <g id="lily">
        <path d="M0 0 L-5 -31 A32 32 0 1 0 7 -31 Z" fill="currentColor" />
        <path d="M0 0 L-24 17 M0 0 L-29 -5 M0 0 L-16 -26 M0 0 L17 -25 M0 0 L29 -6 M0 0 L24 18 M0 0 L0 29" fill="none" stroke="#112f28" strokeOpacity=".28" strokeWidth="1" />
      </g>
      <g id="flower">
        <g fill="#f3ead0">
          <ellipse cy="-9" rx="4" ry="11" />
          <ellipse cy="-9" rx="4" ry="11" transform="rotate(45)" />
          <ellipse cy="-9" rx="4" ry="11" transform="rotate(90)" />
          <ellipse cy="-9" rx="4" ry="11" transform="rotate(135)" />
          <ellipse cy="-9" rx="4" ry="11" transform="rotate(180)" />
          <ellipse cy="-9" rx="4" ry="11" transform="rotate(225)" />
          <ellipse cy="-9" rx="4" ry="11" transform="rotate(270)" />
          <ellipse cy="-9" rx="4" ry="11" transform="rotate(315)" />
        </g>
        <circle r="5" fill="#d9a74b" />
      </g>
    </defs>
  )
}

export function PondBottom({ neon = false, rockVisibility }: { neon?: boolean; rockVisibility: number }) {
  const rocks = [
    { x: 48, y: 112, sx: 1.6, sy: 1.2, r: 25 }, { x: 210, y: 89, sx: 2.2, sy: 1.5, r: -20 },
    { x: 301, y: 157, sx: .9, sy: .8, r: 15 }, { x: 105, y: 198, sx: 1.3, sy: 1.6, r: -35 },
    { x: 244, y: 251, sx: 2.1, sy: 1.5, r: 25 }, { x: 40, y: 326, sx: 1.5, sy: 1.1, r: -10 },
    { x: 163, y: 365, sx: 2.4, sy: 1.7, r: -20 }, { x: 282, y: 389, sx: 1.1, sy: .9, r: 10 },
    { x: 82, y: 475, sx: 2, sy: 1.4, r: 15 }, { x: 236, y: 513, sx: 1.6, sy: 1.1, r: -25 },
    { x: 304, y: 565, sx: .9, sy: 1, r: 40 }, { x: 126, y: 565, sx: .9, sy: .7, r: 5 },
  ]
  const shapes = [
    'M-15 2 L-13 -6 Q-9 -10 -4 -11 L5 -10 Q13 -8 15 -2 L13 7 L6 11 L-5 12 Q-13 9 -15 2Z',
    'M-14 -1 Q-13 -8 -7 -10 L1 -12 L10 -8 L15 -3 L14 5 Q10 11 3 12 L-8 10 L-14 5Z',
    'M-15 4 L-12 -4 L-8 -10 L2 -12 L11 -9 L15 -3 L12 6 Q7 12 -3 11 L-12 9Z',
  ]
  return (
    <g opacity={neon ? '.27' : '.38'} aria-hidden="true">
      <rect width="340" height="590" fill={neon ? '#3d4c50' : '#8b8560'} opacity=".14" />
      <rect width="340" height="590" fill="url(#pond-sand)" opacity=".55" />
      <g fill="none" stroke={neon ? '#71847d' : '#b5aa7d'} strokeOpacity=".2" strokeWidth="2">
        <path d="M20 175 Q48 169 68 178 M165 150 Q192 144 218 150 M62 279 Q89 274 113 280 M209 336 Q232 329 258 335 M117 448 Q143 441 169 447 M267 470 Q292 464 316 470" />
      </g>
      <g className="rocks-layer" opacity={rockVisibility / 100}>
        {rocks.map((rock, index) => (
          <g key={index} transform={`translate(${rock.x} ${rock.y}) rotate(${rock.r}) scale(${rock.sx} ${rock.sy})`}>
            <path d={shapes[index % shapes.length]} fill={neon ? index % 2 ? '#56666a' : '#495d61' : index % 2 ? '#807d67' : '#686f5d'} stroke={neon ? '#8a9b95' : '#b9ae89'} strokeOpacity=".35" strokeWidth=".8" />
            <path d="M-10 -4 Q-4 -9 3 -8 M-11 5 Q-8 9 -3 9" fill="none" stroke={neon ? '#a8b7a9' : '#d4c69d'} strokeOpacity=".25" strokeWidth="1" />
          </g>
        ))}
      </g>
    </g>
  )
}

export type FishVariant = 'round' | 'sleek' | 'fan'

export function Fish({ variant, neon, color }: { variant: FishVariant; neon: boolean; color: string }) {
  const body = neon ? color : '#f5ead1'
  const fin = neon ? color : '#e1d4b8'
  const outline = neon ? color : '#bba98c'
  const marking = neon ? '#ffffff' : color
  const head = 'M0 -41 C-10 -41 -15 -31 -13 -15 L13 -15 C15 -31 10 -41 0 -41Z'
  const headOutline = 'M-13 -15 C-15 -31 -10 -41 0 -41 C10 -41 15 -31 13 -15'
  const sideFin = variant === 'fan'
    ? 'M0 -2 C-7 -2 -17 3 -21 12 C-23 17 -19 20 -14 19 Q-6 17 1 10Z'
    : 'M0 -2 C-7 -2 -15 3 -18 11 C-20 16 -17 19 -12 18 Q-5 16 1 10Z'
  const tail = variant === 'fan'
    ? 'M-3 0 C-5 8 -6 18 -4 27 Q-3 33 0 36 Q3 33 4 27 C6 18 5 8 3 0Z'
    : variant === 'sleek'
      ? 'M-3 0 C-4 8 -5 19 -3 25 L0 31 L3 25 C5 19 4 8 3 0Z'
      : 'M-3 0 C-5 8 -5 18 -4 24 Q-3 29 0 30 Q3 29 4 24 C5 18 5 8 3 0Z'
  return (
    <g filter={neon ? 'url(#glow)' : undefined} strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(0 -14)">
        {[1, -1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            <g className="pectoral-fin" transform="translate(-11 -7)">
              <path d={sideFin} fill={fin} fillOpacity={neon ? '.55' : '.85'} stroke={outline} strokeWidth=".8" />
              <path d="M-1 0 Q-10 3 -16 11 M-1 1 Q-9 6 -15 15 M-1 2 Q-8 10 -12 17" fill="none" stroke={outline} strokeOpacity=".5" strokeWidth=".6" />
            </g>
          </g>
        ))}
        <g className="fish-joint fish-joint-front">
          <g transform="translate(0 16)">
            <g className="fish-joint fish-joint-middle">
              <path d="M-8 5 Q-14 5 -17 13 Q-15 16 -11 15 L-7 11 M8 5 Q14 5 17 13 Q15 16 11 15 L7 11" fill={fin} fillOpacity={neon ? '.45' : '.75'} stroke={outline} strokeWidth=".7" />
              <g transform="translate(0 15)">
                <g className="fish-joint fish-joint-tail">
                  <g className="tail-fin">
                    <path d={tail} fill={fin} fillOpacity={neon ? '.55' : '.85'} stroke={outline} strokeWidth=".8" />
                    <path d="M0 5 V26" fill="none" stroke={outline} strokeOpacity=".5" strokeWidth=".7" />
                  </g>
                  <path d="M-7 -3 Q-7 5 -4 9 Q0 12 4 9 Q7 5 7 -3Z" fill={body} stroke={outline} strokeWidth="1" />
                </g>
              </g>
              <path d="M-10 -2 Q-10 9 -7 17 Q0 20 7 17 Q10 9 10 -2Z" fill={body} stroke={outline} strokeWidth="1" />
              <path d="M-8 1 Q-2 -2 3 1 L7 5 L4 10 L-2 8 L-7 11Z" fill={marking} fillOpacity={neon ? '.4' : '.9'} />
              <path d="M-5 12 Q0 15 5 12" fill="none" stroke={outline} strokeOpacity=".5" strokeWidth=".8" />
            </g>
          </g>
          <path d="M-13 -2 Q-13 9 -10 18 Q0 21 10 18 Q13 9 13 -2Z" fill={body} />
          <path d="M-13 -2 Q-13 9 -10 18 M13 -2 Q13 9 10 18" fill="none" stroke={outline} strokeWidth="1" />
          <path d="M-10 0 L-5 -3 L1 0 L5 -1 L10 3 L8 9 L2 11 L-3 8 L-9 10Z" fill={marking} fillOpacity={neon ? '.4' : '.9'} />
          <path d="M-8 13 Q0 16 8 13 M-6 10 Q0 12 6 10" fill="none" stroke={outline} strokeOpacity=".4" strokeWidth=".7" />
        </g>
      </g>
      <path d={head} fill={body} />
      <path d={headOutline} fill="none" stroke={outline} strokeWidth="1" />
      <path d={variant === 'sleek' ? 'M0 -38 L5 -29 L2 -23 L-5 -25Z' : 'M-7 -35 Q0 -40 7 -34 L8 -28 L2 -25 L-4 -28 L-9 -26Z'} fill={marking} fillOpacity={neon ? '.45' : '.9'} />
      <path d="M-11 -21 Q-9 -17 -7 -16 M11 -21 Q9 -17 7 -16 M-3 -38 Q0 -36 3 -38" fill="none" stroke={outline} strokeOpacity=".65" strokeWidth=".8" />
      <circle cx="-9" cy="-28" r="1.3" fill={neon ? '#fff' : '#332c27'} />
      <circle cx="9" cy="-28" r="1.3" fill={neon ? '#fff' : '#332c27'} />
      {variant === 'sleek' && <path d="M-4 -37 Q-8 -39 -10 -38 M4 -37 Q8 -39 10 -38" fill="none" stroke={outline} strokeWidth=".8" />}
    </g>
  )
}

function Pond({ neon = false, rockVisibility }: { neon?: boolean; rockVisibility: number }) {
  const fish: { x: number; y: number; angle: number; size: number; color: string; neonColor: string; variant: FishVariant; movement: string; delay: string }[] = [
    { x: 65, y: 145, angle: 90, size: 1.05, color: '#ce593c', neonColor: '#62eaff', variant: 'round', movement: 'right', delay: '0s' },
    { x: 275, y: 265, angle: -90, size: 1.05, color: '#c56d38', neonColor: '#ff68c7', variant: 'sleek', movement: 'left', delay: '-2s' },
    { x: 65, y: 425, angle: 90, size: .95, color: '#bd4d37', neonColor: '#ffc85f', variant: 'fan', movement: 'right', delay: '-3s' },
    { x: 172, y: 510, angle: 0, size: 1, color: '#dd753e', neonColor: '#62eaff', variant: 'sleek', movement: 'forward', delay: '-1s' },
  ]
  const lilies = [
    { x: 14, y: 42, size: 1.1, angle: 30 }, { x: 96, y: 12, size: 0.9, angle: 5 },
    { x: 259, y: 31, size: 1.3, angle: 45 }, { x: 323, y: 110, size: 1, angle: -25 },
    { x: 4, y: 245, size: 1.1, angle: 35 }, { x: 327, y: 329, size: 1.05, angle: -50 },
    { x: 20, y: 525, size: 1.15, angle: 70 }, { x: 113, y: 575, size: 1.05, angle: -25 },
    { x: 266, y: 565, size: 1.25, angle: 40 }, { x: 332, y: 510, size: 0.9, angle: 15 },
  ]
  return (
    <svg viewBox="0 0 340 590" role="img" aria-label={neon ? 'Glowing koi swimming in a dark neon pond' : 'Paper-cut koi swimming among lily pads'}>
      <rect width="340" height="590" fill={neon ? 'url(#night-water)' : 'url(#pond-water)'} />
      <PondBottom neon={neon} rockVisibility={rockVisibility} />
      {!neon && <rect width="340" height="590" fill="url(#paper-grain)" />}
      <g fill="none" stroke={neon ? '#376ccc' : '#a9dbca'} strokeOpacity={neon ? '.32' : '.18'} strokeWidth="1.2">
        <ellipse cx="110" cy="210" rx="34" ry="12" transform="rotate(-35 110 210)" />
        <ellipse cx="110" cy="210" rx="45" ry="18" transform="rotate(-35 110 210)" />
        <ellipse cx="246" cy="393" rx="37" ry="15" transform="rotate(30 246 393)" />
        <ellipse cx="246" cy="393" rx="48" ry="21" transform="rotate(30 246 393)" />
      </g>
      {lilies.map((lily, index) => (
        <use key={index} href="#lily" transform={`translate(${lily.x} ${lily.y}) rotate(${lily.angle}) scale(${lily.size})`} color={neon ? '#102958' : index % 2 ? '#527d48' : '#3d6c44'} />
      ))}
      {!neon && (
        <>
          <g opacity=".8" fill="#718c54">
            <path d="M0 155 Q13 86 31 34 Q19 94 13 158Z M8 145 Q31 75 54 37 Q36 92 20 153Z M326 590 Q306 525 308 457 Q319 521 340 555Z" />
          </g>
          <use href="#flower" transform="translate(280 64) scale(.8)" />
          <use href="#flower" transform="translate(42 527) scale(.72)" />
          <use href="#flower" transform="translate(284 554) scale(.65)" />
        </>
      )}
      {fish.map((fish, index) => (
        <g key={index} transform={`translate(${fish.x} ${fish.y})`}>
          <g className={`fish-travel fish-travel-${fish.movement}`} style={{ animationDelay: fish.delay }}>
            <g transform={`rotate(${fish.angle}) scale(${fish.size}) scale(.74 1.18)`}>
              <Fish variant={fish.variant} neon={neon} color={neon ? fish.neonColor : fish.color} />
            </g>
          </g>
        </g>
      ))}
    </svg>
  )
}

const movementOptions = [
  { id: 'loop', label: 'Gentle loop', description: 'A slow, continuous circuit around the pond.' },
  { id: 'dart', label: 'Dart & pause', description: 'A quick burst, a pause, then a change of direction.' },
  { id: 'cross', label: 'Crossing', description: 'A steady swim from one edge to the other.' },
  { id: 'zigzag', label: 'Zigzag', description: 'A winding route with frequent changes in direction.' },
] as const

type Movement = typeof movementOptions[number]['id']
type CatchPosition = { x: number; y: number; angle: number }

const movementPaths: Record<Movement, string> = {
  loop: 'M 170 320 C 235 320 275 270 275 215 C 275 160 235 110 170 110 C 105 110 65 160 65 215 C 65 270 105 320 170 320',
  dart: 'M 80 275 C 125 275 195 275 245 275 C 285 275 285 215 250 200 C 225 190 135 145 110 140 C 70 132 55 155 60 190 C 65 225 40 275 80 275',
  cross: 'M 60 185 C 110 185 240 185 280 185 C 315 185 315 255 280 255 C 240 255 110 255 60 255 C 25 255 25 185 60 185',
  zigzag: 'M 65 320 C 85 300 90 255 115 245 C 145 230 160 300 185 290 C 210 280 215 210 245 190 C 270 175 290 215 285 250 C 280 300 230 350 165 360 C 120 367 45 340 65 320',
}

function MovementMockup({ rockVisibility }: { rockVisibility: number }) {
  const [movement, setMovement] = useState<Movement>('loop')
  const [caught, setCaught] = useState<CatchPosition | null>(null)
  const [error, setError] = useState('')
  const pondRef = useRef<SVGSVGElement>(null)
  const fishRef = useRef<SVGGElement>(null)
  const motionPathRef = useRef<SVGPathElement>(null)
  const description = movementOptions.find((option) => option.id === movement)?.description

  useEffect(() => {
    if (!caught) return
    const timer = window.setTimeout(() => setCaught(null), 2000)
    return () => window.clearTimeout(timer)
  }, [caught])

  useEffect(() => {
    if (caught) return
    const fish = fishRef.current
    const path = motionPathRef.current
    if (!fish || !path) return
    const length = path.getTotalLength()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    function steerBody() {
      if (!fish || !path) return
      const progress = Number.parseFloat(getComputedStyle(fish).offsetDistance)
      if (!Number.isFinite(progress) || length <= 0) {
        setError('The fish movement path is unavailable in this browser.')
        return
      }
      const distance = progress / 100 * length
      const point = (offset: number) => path.getPointAtLength((distance + offset + length) % length)
      const sampleDistance = 9
      const rearBefore = point(-sampleDistance - 1)
      const rearAfter = point(-sampleDistance + 1)
      const frontBefore = point(sampleDistance - 1)
      const frontAfter = point(sampleDistance + 1)
      const x1 = rearAfter.x - rearBefore.x
      const y1 = rearAfter.y - rearBefore.y
      const x2 = frontAfter.x - frontBefore.x
      const y2 = frontAfter.y - frontBefore.y
      const turn = Math.atan2(x1 * y2 - y1 * x2, x1 * x2 + y1 * y2)
      const steering = -turn * 180 / Math.PI
      const turning = Math.abs(steering) > .05
      // Distribute the measured heading change across the three body joints.
      fish.style.setProperty('--front-steer', `${steering / 3}deg`)
      fish.style.setProperty('--middle-steer', `${steering / 3}deg`)
      fish.style.setProperty('--tail-steer', `${steering / 3}deg`)
      fish.style.setProperty('--front-wave', `${turning ? 0 : 3}deg`)
      fish.style.setProperty('--middle-wave', `${turning ? 0 : 5}deg`)
      fish.style.setProperty('--tail-wave', `${turning ? 0 : 15}deg`)
      fish.style.setProperty('--tail-fin-wave', `${turning ? 0 : 4}deg`)
      frame = window.requestAnimationFrame(steerBody)
    }

    function updateMotion() {
      window.cancelAnimationFrame(frame)
      if (reducedMotion.matches) {
        fish?.style.removeProperty('--tail-steer')
        fish?.style.removeProperty('--front-steer')
        fish?.style.removeProperty('--middle-steer')
        fish?.style.removeProperty('--front-wave')
        fish?.style.removeProperty('--middle-wave')
        fish?.style.removeProperty('--tail-wave')
        fish?.style.removeProperty('--tail-fin-wave')
      } else {
        frame = window.requestAnimationFrame(steerBody)
      }
    }

    updateMotion()
    reducedMotion.addEventListener('change', updateMotion)
    return () => {
      window.cancelAnimationFrame(frame)
      reducedMotion.removeEventListener('change', updateMotion)
    }
  }, [movement, caught])

  function catchFish() {
    if (caught) return
    const pondMatrix = pondRef.current?.getScreenCTM()
    const fishMatrix = fishRef.current?.getScreenCTM()
    if (!pondMatrix || !fishMatrix) {
      setError('The fish position is unavailable. Please try again.')
      return
    }
    const position = pondMatrix.inverse().multiply(fishMatrix)
    setError('')
    setCaught({ x: position.e, y: position.f, angle: Math.atan2(position.b, position.a) * 180 / Math.PI })
  }

  function selectMovement(next: Movement) {
    setCaught(null)
    setError('')
    setMovement(next)
  }

  const radians = (caught?.angle ?? 0) * Math.PI / 180
  const escapeStyle = {
    '--escape-x': `${Math.sin(radians) * 600}px`,
    '--escape-y': `${-Math.cos(radians) * 600}px`,
  } as CSSProperties

  return (
    <section className="movement-section" aria-labelledby="movement-title">
      <div className="settings-intro">
        <p className="eyebrow">Motion study / interactive preview</p>
        <h2 id="movement-title">How a fish moves.</h2>
        <p>Try a swim pattern, then tap the fish to see it splash and flee.</p>
      </div>
      <Paper elevation={0} className="movement-panel" sx={{ background: '#e6e5d7', border: '1px solid #d5d7c8', borderRadius: '20px', padding: { xs: '18px', sm: '24px' } }}>
        <div className="movement-stage">
          <svg ref={pondRef} viewBox="0 0 340 430" aria-label="Interactive pond movement preview">
            <rect width="340" height="430" fill="url(#pond-water)" />
            <PondBottom rockVisibility={rockVisibility} />
            <rect width="340" height="430" fill="url(#paper-grain)" />
            <path ref={motionPathRef} d={movementPaths[movement]} visibility="hidden" aria-hidden="true" />
            <use href="#lily" color="#426d45" transform="translate(15 25) rotate(30) scale(1.1)" />
            <use href="#lily" color="#527d48" transform="translate(325 45) rotate(-30) scale(1.1)" />
            <use href="#lily" color="#426d45" transform="translate(12 415) rotate(50) scale(1.1)" />
            <use href="#lily" color="#527d48" transform="translate(325 410) rotate(-50) scale(1.1)" />
            {!caught ? (
              <g
                key={movement}
                ref={fishRef}
                className={`demo-fish demo-fish-${movement}`}
                style={{ offsetPath: `path('${movementPaths[movement]}')` }}
                role="button"
                tabIndex={0}
                aria-label="Tap fish to preview splash and escape"
                onClick={catchFish}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    catchFish()
                  }
                }}
              >
                <circle r="48" fill="transparent" />
                <g transform="scale(.74 1.18)"><Fish variant="round" neon={false} color="#ce593c" /></g>
              </g>
            ) : (
              <g transform={`translate(${caught.x} ${caught.y})`}>
                <g className="escape-fish" style={escapeStyle}>
                  <g transform={`rotate(${caught.angle}) scale(.74 1.18)`}><Fish variant="round" neon={false} color="#ce593c" /></g>
                </g>
                <g className="splash" aria-hidden="true">
                  <circle className="splash-ring splash-ring-inner" r="20" />
                  <circle className="splash-ring splash-ring-outer" r="27" />
                  <g className="splash-drops">
                    <circle cx="-24" cy="-19" r="3" /><circle cx="23" cy="-22" r="3.5" />
                    <circle cx="-30" cy="12" r="2.5" /><circle cx="28" cy="15" r="2.5" />
                    <circle cx="4" cy="-31" r="2.5" />
                  </g>
                </g>
              </g>
            )}
          </svg>
        </div>
        <div className="movement-controls">
          <Typography component="h3" sx={{ fontFamily: 'Georgia, serif', fontSize: '24px', color: '#30463b' }}>Swim patterns</Typography>
          <Typography sx={{ fontSize: '13px', color: '#65766a', marginTop: '5px', lineHeight: 1.5 }}>
            Choose a motion to preview. The fish returns after every splash.
          </Typography>
          <div className="movement-options" role="group" aria-label="Swim pattern">
            {movementOptions.map((option) => (
              <Button key={option.id} variant={movement === option.id ? 'contained' : 'outlined'} aria-pressed={movement === option.id} onClick={() => selectMovement(option.id)}
                sx={{ textTransform: 'none', justifyContent: 'flex-start', borderRadius: '8px', boxShadow: 'none', color: movement === option.id ? '#fff' : '#405a49', backgroundColor: movement === option.id ? '#405f4d' : 'transparent', borderColor: '#aab8a7', '&:hover': { backgroundColor: movement === option.id ? '#354f40' : '#dbe4d6', boxShadow: 'none' } }}>
                {option.label}
              </Button>
            ))}
          </div>
          <p className="movement-description" aria-live="polite">{description}</p>
          <Button variant="contained" disabled={caught !== null} onClick={catchFish}
            sx={{ textTransform: 'none', borderRadius: '8px', backgroundColor: '#c76b47', boxShadow: 'none', '&:hover': { backgroundColor: '#a95438', boxShadow: 'none' } }}>
            Preview splash &amp; escape
          </Button>
          <p className="movement-hint" aria-live="polite">{caught ? 'Splash! The fish is fleeing.' : 'You can also tap the fish directly.'}</p>
          {error && <p className="movement-error" role="alert">{error}</p>}
        </div>
      </Paper>
    </section>
  )
}

const settings = [
  { label: 'Pond style', value: 'Paper', start: 'Paper', end: 'Neon', angle: -55 },
  { label: 'Movement', value: 'Wander', start: 'Calm', end: 'Darty', angle: -15 },
  { label: 'Size', value: 'Small', start: 'Small', end: 'Large', angle: -50 },
  { label: 'Speed', value: 'Easy', start: 'Slow', end: 'Fast', angle: -30 },
  { label: 'Catch effect', value: 'Splash', start: 'Splash', end: 'Puff', angle: -55 },
  { label: 'Fish length', value: 'Long', start: 'Short', end: 'Long', angle: 45 },
  { label: 'Body curve', value: 'Flowing', start: 'Subtle', end: 'Bendy', angle: 35 },
]

function SettingsMockup({ rockVisibility, onRockVisibilityChange }: { rockVisibility: number; onRockVisibilityChange: (value: number) => void }) {
  return (
    <section className="settings-section" aria-labelledby="settings-title">
      <div className="settings-intro">
        <p className="eyebrow">For the human / design concept</p>
        <h2 id="settings-title">The control box.</h2>
        <p>A little analog-inspired panel for tuning the hunt.</p>
      </div>
      <Paper elevation={0} className="settings-panel" sx={{ background: '#e6e5d7', border: '1px solid #d5d7c8', borderRadius: '20px', padding: { xs: '22px 18px', sm: '30px' } }}>
        <Box className="settings-panel-heading">
          <Box>
            <Typography component="h3" sx={{ fontFamily: 'Georgia, serif', fontSize: '24px', color: '#30463b' }}>Pond controls</Typography>
            <Typography sx={{ fontSize: '12px', color: '#6f7d71', marginTop: '3px' }}>Set the scene for your tiny hunter.</Typography>
          </Box>
          <Chip label="MOCKUP" size="small" sx={{ background: '#d3dccb', color: '#546a56', fontSize: '10px', fontWeight: 700, letterSpacing: '.08em' }} />
        </Box>
        <div className="dial-grid">
          {settings.map((setting, index) => (
            <div className="dial-setting" key={setting.label}>
              <div className="dial-label"><span>{String(index + 1).padStart(2, '0')}</span>{setting.label}</div>
              <div className="dial-visual" aria-hidden="true">
                <svg viewBox="0 0 100 100">
                  {Array.from({ length: 11 }, (_, tick) => (
                    <line key={tick} x1="50" y1="5" x2="50" y2={tick % 5 === 0 ? '12' : '9'} transform={`rotate(${-135 + tick * 27} 50 50)`} stroke="#89998a" strokeWidth={tick % 5 === 0 ? '2' : '1'} strokeLinecap="round" />
                  ))}
                  <circle cx="50" cy="50" r="34" fill="#b9c3af" />
                  <circle cx="50" cy="48" r="29" fill="#344e42" />
                  <circle cx="50" cy="48" r="24" fill="#456253" stroke="#71907a" strokeWidth="1" />
                  <line x1="50" y1="48" x2="50" y2="27" transform={`rotate(${setting.angle} 50 48)`} stroke="#e9e9d8" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="50" cy="48" r="3" fill="#d9e3ce" />
                </svg>
              </div>
              <div className="dial-range" aria-hidden="true"><span>{setting.start}</span><span>{setting.end}</span></div>
              <div className="dial-value"><span>Selected</span><strong>{setting.value}</strong></div>
            </div>
          ))}
        </div>
        <div className="rock-control">
          <div className="rock-control-heading">
            <div>
              <div id="rock-visibility-label" className="dial-label">Rock layer</div>
              <p>Dim the rocks without changing the sand.</p>
            </div>
            <strong>{rockVisibility}%</strong>
          </div>
          <Slider
            aria-labelledby="rock-visibility-label"
            getAriaValueText={(value) => `${value}%`}
            value={rockVisibility}
            onChange={(_, value) => onRockVisibilityChange(Array.isArray(value) ? value[0] : value)}
            min={0}
            max={100}
            step={5}
            sx={{ color: '#405f4d', marginBottom: 0 }}
          />
          <div className="rock-control-range" aria-hidden="true"><span>Hidden</span><span>Visible</span></div>
        </div>
        <Typography sx={{ fontSize: '12px', color: '#6f7d71', lineHeight: 1.5, marginTop: '22px' }}>
          Design preview: the rock dimmer works; the rotary dials are not interactive yet.
        </Typography>
      </Paper>
    </section>
  )
}

function App() {
  const [rockVisibility, setRockVisibility] = useState(100)

  return (
    <main className="showcase">
      <svg width="0" height="0" aria-hidden="true" focusable="false" className="art-definitions">
        <PondDefinitions />
      </svg>
      <header className="intro">
        <p className="eyebrow">TapCat / visual exploration</p>
        <h1>A little world for curious paws.</h1>
        <p>Two asset-free pond directions, drawn with SVG and brought to life with a little motion.</p>
      </header>
      <section className="scenes" aria-label="Art direction previews">
        <article className="scene">
          <div className="scene-heading"><span>01</span><h2>Paper-cut pond</h2></div>
          <div className="scene-art"><Pond rockVisibility={rockVisibility} /></div>
          <p>Layered lilies and articulated koi swimming left, right, and forward.</p>
        </article>
        <article className="scene">
          <div className="scene-heading"><span>02</span><h2>Neon night pond</h2></div>
          <div className="scene-art"><Pond neon rockVisibility={rockVisibility} /></div>
          <p>The same segmented swimmers, glowing in midnight water.</p>
        </article>
      </section>
      <MovementMockup rockVisibility={rockVisibility} />
      <SettingsMockup rockVisibility={rockVisibility} onRockVisibilityChange={setRockVisibility} />
      <p className="note">Motion and settings prototypes &mdash; the full game is still to come.</p>
    </main>
  )
}

export default App
