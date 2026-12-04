import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, Slider, Switch } from '@mui/material'
import { Fish, PondBottom, PondDefinitions, type FishVariant } from './App'
import { catchSwimmer, createRings, fishPose, milestone, returnSwimmer, type Movement, type Swimmer } from './pondMotion'
import './Game.css'

type Settings = {
  style: number
  movement: number
  size: number
  speed: number
  effect: number
  length: number
  curve: number
  rocks: number
  messages: boolean
}

const defaults: Settings = { style: 0, movement: 0, size: 1, speed: 1, effect: 0, length: 1, curve: 1, rocks: 100, messages: true }
const movements: Movement[] = ['loop', 'dart', 'cross', 'zigzag']
const speeds = [.045, .075, .12]
const sizes = [.7, .85, 1]
const lengths = [.95, 1.18, 1.4]
const curves = [.55, 1, 1.5]
const colors = ['#ce593c', '#d97a43', '#bd4d37', '#e19853', '#a84335']
const neonColors = ['#62eaff', '#ff68c7', '#ffc85f', '#9dffcf', '#ceaeff']
const variants: FishVariant[] = ['round', 'sleek', 'fan']
const initialRings = createRings()

type Effect = { id: number; x: number; y: number; kind: number }

const dialDefinitions: { key: keyof Pick<Settings, 'style' | 'movement' | 'size' | 'speed' | 'effect' | 'length' | 'curve'>; label: string; options: string[] }[] = [
  { key: 'style', label: 'Pond style', options: ['Paper', 'Neon'] },
  { key: 'movement', label: 'Movement', options: ['Gentle loop', 'Dart & pause', 'Crossing', 'Zigzag'] },
  { key: 'size', label: 'Size', options: ['Small', 'Medium', 'Large'] },
  { key: 'speed', label: 'Speed', options: ['Slow', 'Easy', 'Fast'] },
  { key: 'effect', label: 'Catch effect', options: ['Splash', 'Bubbles', 'Sparkles', 'Puff'] },
  { key: 'length', label: 'Fish length', options: ['Short', 'Long', 'Longer'] },
  { key: 'curve', label: 'Body curve', options: ['Subtle', 'Flowing', 'Bendy'] },
]

function Dial({ label, options, value, onChange }: { label: string; options: string[]; value: number; onChange: (value: number) => void }) {
  const dialRef = useRef<HTMLDivElement>(null)
  const angle = -135 + value * 270 / (options.length - 1)

  function updateFromPointer(event: ReactPointerEvent<HTMLInputElement>) {
    const rect = dialRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    const degrees = Math.atan2(x, -y) * 180 / Math.PI
    const clamped = Math.max(-135, Math.min(135, degrees))
    onChange(Math.round((clamped + 135) / 270 * (options.length - 1)))
  }

  return (
    <div className="game-dial">
      <div className="game-dial-label">{label}</div>
      <div className="game-dial-control" ref={dialRef}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {Array.from({ length: 11 }, (_, i) => <line key={i} x1="50" y1="5" x2="50" y2="10" transform={`rotate(${-135 + i * 27} 50 50)`} stroke="#89998a" strokeWidth="2" />)}
          <circle cx="50" cy="50" r="34" fill="#b9c3af" />
          <circle cx="50" cy="48" r="29" fill="#344e42" />
          <circle cx="50" cy="48" r="24" fill="#456253" stroke="#71907a" />
          <line x1="50" y1="48" x2="50" y2="27" transform={`rotate(${angle} 50 48)`} stroke="#e9e9d8" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <input
          type="range" min={0} max={options.length - 1} step={1} value={value}
          aria-label={label} aria-valuetext={options[value]}
          onChange={(event) => onChange(Number(event.target.value))}
          onPointerDown={(event) => { event.preventDefault(); event.currentTarget.focus(); event.currentTarget.setPointerCapture(event.pointerId); updateFromPointer(event) }}
          onPointerMove={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) updateFromPointer(event) }}
        />
      </div>
      <div className="game-dial-value"><span>Selected</span><strong>{options[value]}</strong></div>
    </div>
  )
}

function Controls({ open, onClose, settings, setSettings }: {
  open: boolean
  onClose: () => void
  settings: Settings
  setSettings: React.Dispatch<React.SetStateAction<Settings>>
}) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="controls-title">
      <DialogTitle id="controls-title" sx={{ fontFamily: 'Georgia, serif', color: '#30463b' }}>Pond controls</DialogTitle>
      <DialogContent className="controls-content">
        <p>Set the scene for your tiny hunter.</p>
        <div className="game-dial-grid">
          {dialDefinitions.map((dial) => (
            <Dial key={dial.key} label={dial.label} options={dial.options} value={settings[dial.key]} onChange={(value) => setSettings((current) => ({ ...current, [dial.key]: value }))} />
          ))}
        </div>
        <div className="game-rocks">
          <div className="game-rocks-heading"><strong id="rock-label">Rock layer</strong><span>{settings.rocks}%</span></div>
          <p>Dim the rocks without changing the sand.</p>
          <Slider aria-labelledby="rock-label" value={settings.rocks} min={0} max={100} step={5}
            onChange={(_, value) => setSettings((current) => ({ ...current, rocks: Array.isArray(value) ? value[0] : value }))}
            sx={{ color: '#405f4d' }} />
        </div>
        <FormControlLabel control={<Switch checked={settings.messages} onChange={(event) => setSettings((current) => ({ ...current, messages: event.target.checked }))} />} label="Milestone messages" />
      </DialogContent>
      <DialogActions><Button onClick={onClose}>Back to pond</Button></DialogActions>
    </Dialog>
  )
}

function Splash({ effect }: { effect: Effect }) {
  return (
    <g className={`game-effect game-effect-${effect.kind}`} transform={`translate(${effect.x} ${effect.y})`} aria-hidden="true">
      {effect.kind === 0 && <><circle className="effect-ring" r="18" /><circle className="effect-ring effect-delayed" r="27" /><g className="effect-drops"><circle cx="-24" cy="-19" r="3" /><circle cx="23" cy="-22" r="3" /><circle cx="-30" cy="12" r="2.5" /><circle cx="28" cy="15" r="2.5" /></g></>}
      {effect.kind === 1 && <g className="effect-drops effect-bubbles"><circle cx="-15" cy="-7" r="6" /><circle cx="3" cy="-19" r="8" /><circle cx="18" cy="4" r="5" /><circle cx="-2" cy="12" r="4" /></g>}
      {effect.kind === 2 && <g className="effect-drops effect-sparkles"><path d="M0 -29 L3 -20 L12 -17 L3 -14 L0 -5 L-3 -14 L-12 -17 L-3 -20Z" /><path d="M22 0 L24 6 L30 8 L24 10 L22 16 L20 10 L14 8 L20 6Z" /><path d="M-22 0 L-20 6 L-14 8 L-20 10 L-22 16 L-24 10 L-30 8 L-24 6Z" /></g>}
      {effect.kind === 3 && <g className="effect-drops effect-puff"><circle cx="-15" cy="0" r="11" /><circle cx="0" cy="-10" r="14" /><circle cx="15" cy="0" r="11" /><circle cx="0" cy="5" r="14" /></g>}
    </g>
  )
}

export default function Game() {
  const [settings, setSettings] = useState(defaults)
  const [open, setOpen] = useState(false)
  const [score, setScore] = useState(0)
  const [message, setMessage] = useState('')
  const [effects, setEffects] = useState<Effect[]>([])
  const svgRef = useRef<SVGSVGElement>(null)
  const nodes = useRef<(SVGGElement | null)[]>([])
  const swimmers = useRef<Swimmer[]>(initialRings.map((ring) => ({ ring: { ...ring }, pose: fishPose(ring, 0, 'loop', speeds[1]), caughtAt: null, escapePose: null })))
  const elapsed = useRef(0)
  const scoreRef = useRef(0)
  const nextEffect = useRef(0)
  const holdTimer = useRef<number | null>(null)
  const effectTimers = useRef<number[]>([])
  const messageTimer = useRef<number | null>(null)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => () => {
    if (holdTimer.current !== null) window.clearTimeout(holdTimer.current)
    if (messageTimer.current !== null) window.clearTimeout(messageTimer.current)
    effectTimers.current.forEach(window.clearTimeout)
  }, [])

  useEffect(() => {
    let frame = 0
    let last: number | null = null
    const movement = movements[settings.movement]
    function tick(now: number) {
      if (!document.hidden && !open) {
        const dt = last === null ? 0 : Math.min((now - last) / 1000, .05)
        elapsed.current += dt
        swimmers.current.forEach((fish, index) => {
          const node = nodes.current[index]
          if (!node) return
          if (fish.caughtAt !== null && fish.escapePose) {
            const age = elapsed.current - fish.caughtAt
            if (age >= 1.3) {
              returnSwimmer(fish, elapsed.current, movement, speeds[settings.speed], reducedMotion)
            } else {
              const distance = reducedMotion ? 0 : age * 700
              const radians = (fish.escapePose.angle - 90) * Math.PI / 180
              node.setAttribute('transform', `translate(${fish.escapePose.x + Math.cos(radians) * distance} ${fish.escapePose.y + Math.sin(radians) * distance}) rotate(${fish.escapePose.angle}) scale(${sizes[settings.size] * .74} ${sizes[settings.size] * lengths[settings.length]})`)
              node.style.visibility = reducedMotion ? 'hidden' : 'visible'
              node.setAttribute('tabindex', '-1')
              return
            }
          }
          if (!reducedMotion) fish.pose = fishPose(fish.ring, elapsed.current, movement, speeds[settings.speed])
          const pose = fish.pose
          const visible = pose.x > -100 && pose.x < 440 && pose.y > -100 && pose.y < 690
          node.style.visibility = visible ? 'visible' : 'hidden'
          node.setAttribute('tabindex', pose.x >= 0 && pose.x <= 340 && pose.y >= 0 && pose.y <= 590 ? '0' : '-1')
          node.setAttribute('transform', `translate(${pose.x} ${pose.y}) rotate(${pose.angle}) scale(${sizes[settings.size] * .74} ${sizes[settings.size] * lengths[settings.length]})`)
          const bend = pose.bend * curves[settings.curve] / 3
          node.style.setProperty('--front-steer', `${bend}deg`)
          node.style.setProperty('--middle-steer', `${bend}deg`)
          node.style.setProperty('--tail-steer', `${bend}deg`)
          const turning = Math.abs(pose.bend) > .05
          node.style.setProperty('--front-wave', `${turning ? 0 : 3}deg`)
          node.style.setProperty('--middle-wave', `${turning ? 0 : 5}deg`)
          node.style.setProperty('--tail-wave', `${turning ? 0 : 10}deg`)
        })
      }
      last = document.hidden || open ? null : now
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [settings.movement, settings.speed, settings.size, settings.length, settings.curve, reducedMotion, open])

  function catchFish(index: number, event?: ReactPointerEvent<SVGGElement>) {
    const fish = swimmers.current[index]
    if (!catchSwimmer(fish, elapsed.current)) return
    let { x, y } = fish.pose
    if (event && svgRef.current) {
      const matrix = svgRef.current.getScreenCTM()
      if (matrix) {
        const position = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
        x = position.x
        y = position.y
      }
    }
    const id = nextEffect.current++
    setEffects((current) => [...current, { id, x, y, kind: settings.effect }])
    const timer = window.setTimeout(() => {
      setEffects((current) => current.filter((effect) => effect.id !== id))
      effectTimers.current = effectTimers.current.filter((item) => item !== timer)
    }, 1300)
    effectTimers.current.push(timer)
    const next = ++scoreRef.current
    setScore(next)
    const toast = settings.messages ? milestone(next) : null
    if (toast) {
      setMessage(toast)
      if (messageTimer.current !== null) window.clearTimeout(messageTimer.current)
      messageTimer.current = window.setTimeout(() => setMessage(''), 3500)
    }
  }

  function cancelHold() {
    if (holdTimer.current !== null) window.clearTimeout(holdTimer.current)
    holdTimer.current = null
  }

  const neon = settings.style === 1
  return (
    <main className="game" aria-label="TapCat pond">
      <svg ref={svgRef} className="game-pond" viewBox="0 0 340 590" preserveAspectRatio="xMidYMid slice" role="group" aria-label="Koi pond">
        <PondDefinitions />
        <rect width="340" height="590" fill={neon ? 'url(#night-water)' : 'url(#pond-water)'} />
        <PondBottom neon={neon} rockVisibility={settings.rocks} />
        {!neon && <rect width="340" height="590" fill="url(#paper-grain)" />}
        {initialRings.map((_, index) => (
          <g key={index} ref={(node) => { nodes.current[index] = node }} className="game-fish"
            role="button" tabIndex={0} aria-label={`Catch koi ${index + 1}`}
            onPointerDown={(event) => { event.preventDefault(); catchFish(index, event) }}
            onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); catchFish(index) } }}>
            <circle r="48" fill="transparent" />
            <Fish variant={variants[index % variants.length]} neon={neon} color={neon ? neonColors[index % neonColors.length] : colors[index % colors.length]} />
          </g>
        ))}
        <g className="game-lilies" aria-hidden="true">
          {[{ x: 8, y: 30, a: 30 }, { x: 330, y: 40, a: -30 }, { x: 4, y: 255, a: 35 }, { x: 337, y: 330, a: -50 }, { x: 12, y: 550, a: 70 }, { x: 320, y: 565, a: 40 }].map((lily, index) => <use key={index} href="#lily" color={neon ? '#102958' : index % 2 ? '#527d48' : '#3d6c44'} transform={`translate(${lily.x} ${lily.y}) rotate(${lily.a}) scale(1.1)`} />)}
          {!neon && <><use href="#flower" transform="translate(321 44) scale(.65)" /><use href="#flower" transform="translate(18 545) scale(.7)" /></>}
        </g>
        {effects.map((effect) => <Splash key={effect.id} effect={effect} />)}
      </svg>
      <div className="game-score" aria-label={`Score: ${score}`}><span>CATCHES</span><strong>{score}</strong></div>
      <button className="game-settings-button" aria-label="Hold to open pond controls" onPointerDown={() => { cancelHold(); holdTimer.current = window.setTimeout(() => { setOpen(true); holdTimer.current = null }, 700) }} onPointerUp={cancelHold} onPointerCancel={cancelHold} onPointerLeave={cancelHold} onClick={(event) => { if (event.detail === 0) setOpen(true) }}>Hold for controls</button>
      {message && settings.messages && <div className="game-toast" role="status">{message}</div>}
      <Controls open={open} onClose={() => setOpen(false)} settings={settings} setSettings={setSettings} />
    </main>
  )
}
