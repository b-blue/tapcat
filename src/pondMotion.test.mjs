import { test } from 'node:test'
import assert from 'node:assert/strict'
import { catchSwimmer, createRings, fishPose, milestone, returnSwimmer } from './pondMotion.ts'

test('rings surround the viewport, travel both ways, and keep fish on screen', () => {
  const rings = createRings()
  assert.ok(rings.some((ring) => ring.x < 0))
  assert.ok(rings.some((ring) => ring.x > 340))
  assert.ok(rings.some((ring) => ring.y < 0))
  assert.ok(rings.some((ring) => ring.y > 590))
  assert.deepEqual(new Set(rings.map((ring) => ring.direction)), new Set([1, -1]))
  for (const movement of ['loop', 'dart', 'cross', 'zigzag']) {
    for (let time = 0; time < 120; time += 2) {
      const visible = rings.map((ring) => fishPose(ring, time, movement, .075))
        .filter((pose) => pose.x >= 0 && pose.x <= 340 && pose.y >= 0 && pose.y <= 590)
      assert.ok(visible.length >= 4, `${movement} had ${visible.length} visible fish at ${time}s`)
    }
  }
})

test('heading follows travel and the bend reverses with direction', () => {
  const ring = { x: 0, y: 0, rx: 320, ry: 460, phase: .8, direction: 1 }
  const forward = fishPose(ring, 0, 'loop', .075)
  const reverse = fishPose({ ...ring, direction: -1 }, 0, 'loop', .075)
  const next = fishPose(ring, .01, 'loop', .075)
  const heading = (forward.angle - 90) * Math.PI / 180
  assert.ok((next.x - forward.x) * Math.cos(heading) + (next.y - forward.y) * Math.sin(heading) > 0)
  assert.ok(Math.abs(forward.bend + reverse.bend) < 1e-8)
  assert.ok(forward.bend * reverse.bend < 0)
})

test('dart movement pauses before advancing', () => {
  const ring = createRings()[0]
  assert.deepEqual(fishPose(ring, 0, 'dart', .075), fishPose(ring, .5, 'dart', .075))
  assert.notDeepEqual(fishPose(ring, .5, 'dart', .075), fishPose(ring, 1.5, 'dart', .075))
})

test('milestones occur every five catches', () => {
  assert.equal(milestone(0), null)
  assert.equal(milestone(4), null)
  assert.match(milestone(5), /^5 catches\./)
  assert.equal(milestone(6), null)
  assert.match(milestone(10), /^10 catches\./)
})

test('a caught fish cannot be counted twice and returns offscreen', () => {
  const ring = createRings()[0]
  const fish = { ring, pose: fishPose(ring, 0, 'loop', .075), caughtAt: null, escapePose: null }
  assert.equal(catchSwimmer(fish, 0), true)
  assert.equal(catchSwimmer(fish, 0), false)
  returnSwimmer(fish, 1.3, 'loop', .075, false)
  assert.ok(fish.pose.x < -90 || fish.pose.x > 430 || fish.pose.y < -100 || fish.pose.y > 690)
  assert.equal(catchSwimmer(fish, 1.3), true)
})

test('reduced-motion fish return to the same position', () => {
  const ring = createRings()[0]
  const pose = fishPose(ring, 0, 'loop', .075)
  const fish = { ring, pose, caughtAt: null, escapePose: null }
  catchSwimmer(fish, 0)
  returnSwimmer(fish, 1.3, 'loop', .075, true)
  assert.deepEqual(fish.pose, pose)
  assert.equal(catchSwimmer(fish, 1.3), true)
})
