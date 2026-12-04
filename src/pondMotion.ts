export type Movement = 'loop' | 'dart' | 'cross' | 'zigzag'

export type Ring = {
  x: number
  y: number
  rx: number
  ry: number
  direction: 1 | -1
  phase: number
}

export type Pose = { x: number; y: number; angle: number; bend: number }
export type Swimmer = { ring: Ring; pose: Pose; caughtAt: number | null; escapePose: Pose | null }

export function createRings(): Ring[] {
  const centers = [
    { x: -250, y: 295, rx: 320, ry: 460 },
    { x: 590, y: 295, rx: 320, ry: 460 },
    { x: 170, y: -300, rx: 330, ry: 450 },
    { x: 170, y: 890, rx: 330, ry: 450 },
  ]
  return centers.flatMap((center, side) =>
    Array.from({ length: 10 }, (_, index) => ({
      ...center,
      rx: center.rx + (index % 2) * 28,
      ry: center.ry + (index % 2) * 28,
      direction: (index % 2 === 0 ? 1 : -1) as 1 | -1,
      phase: (index * 2 * Math.PI / 10) + side * .31 + .12 * Math.sin(index * 2.4 + side),
    })),
  )
}

function point(ring: Ring, phase: number, movement: Movement) {
  const wave = movement === 'zigzag' ? 22 * Math.sin(phase * 5) : 0
  const crossing = movement === 'cross' ? .7 : 1
  return {
    x: ring.x + (ring.rx + wave) * Math.cos(phase),
    y: ring.y + (ring.ry * crossing + wave) * Math.sin(phase),
  }
}

function progress(time: number, movement: Movement) {
  if (movement !== 'dart') return time
  const cycle = Math.floor(time / 2)
  const fraction = Math.max(0, Math.min(1, (time / 2 - cycle - .35) / .65))
  return 2 * (cycle + fraction * fraction * (3 - 2 * fraction))
}

export function fishPose(ring: Ring, time: number, movement: Movement, speed: number): Pose {
  const phase = ring.phase + ring.direction * progress(time, movement) * speed
  const direction = ring.direction
  const tangent = (at: number) => {
    const before = point(ring, at - .001 * direction, movement)
    const after = point(ring, at + .001 * direction, movement)
    return { x: after.x - before.x, y: after.y - before.y }
  }
  const position = point(ring, phase, movement)
  const current = tangent(phase)
  const before = tangent(phase - .035 * direction)
  const after = tangent(phase + .035 * direction)
  return {
    ...position,
    angle: Math.atan2(current.y, current.x) * 180 / Math.PI + 90,
    bend: -Math.atan2(before.x * after.y - before.y * after.x, before.x * after.x + before.y * after.y) * 180 / Math.PI,
  }
}

export function catchSwimmer(fish: Swimmer, time: number): boolean {
  if (fish.caughtAt !== null) return false
  fish.caughtAt = time
  fish.escapePose = { ...fish.pose }
  return true
}

export function returnSwimmer(fish: Swimmer, time: number, movement: Movement, speed: number, reducedMotion: boolean) {
  fish.caughtAt = null
  fish.escapePose = null
  if (reducedMotion) return
  // Re-enter from outside the viewport instead of popping back into view.
  for (let step = 0; step < 64; step++) {
    const candidate = fishPose(fish.ring, time, movement, speed)
    if (candidate.x < -90 || candidate.x > 430 || candidate.y < -100 || candidate.y > 690) break
    fish.ring.phase += Math.PI / 16
  }
  fish.pose = fishPose(fish.ring, time, movement, speed)
}

export function milestone(score: number): string | null {
  if (score <= 0 || score % 5 !== 0) return null
  const messages = [
    'The rectangle remains undefeated.',
    'Your cat has mastered touching glass.',
    'Still no fish for dinner.',
    'A masterclass in confusing reflections.',
  ]
  return `${score} catches. ${messages[(score / 5 - 1) % messages.length]}`
}
