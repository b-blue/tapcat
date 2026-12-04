# TapCat

TapCat is a portrait-mode mobile game concept for cats: a top-down, dark koi
pond with lily pads and surface vegetation. Fish swim across the screen; a paw
tap catches one, producing a splash as it flees. The intended experience is an
open-ended hunt, without a timer or game over.

## Retained design notes

### Pond and fish

- The two retained art directions are **paper-cut pond** and **neon night pond**.
  Both use original, asset-free SVG artwork and a dim sandy, rocky pond floor
  reminiscent of a tidepool seen from above.
- Koi are long, relatively small, multi-segmented swimmers with round heads,
  varied markings and fin silhouettes, and top-view tail fins that flex subtly.
  Their side fins sit flush against the body and move almost imperceptibly,
  more like glider wings than paddles.
- Swimming has distinct leftward, rightward, and forward motion. On a turn,
  the whole fish rotates around its middle while its body contracts into a
  slight C shape, open toward the turn. The body's bend should reflect the
  angle of the turn, without looking folded or disconnected.
- The planned pond contains many fish on loops much larger than the viewport.
  Cluster ring-like paths on all four sides, space fish at different intervals,
  and send them both clockwise and counterclockwise so the pond feels busy.
- A rock-layer dimmer should adjust rocks without changing the sand.

### Play and controls

- Show a small running score in a corner. Count a catch once per successful
  creature tap, even if a paw lingers.
- At regular milestones (five catches is the initial suggestion), show a
  brief, playful owner-facing toast teasing the cat's intellect. Let the owner
  disable the messages.
- Use an analog-inspired MUI 9 control box with clearly distinct dial names
  and selected values. Rotary controls should cover pond style, movement
  pattern set, target size, speed, catch effect, fish length, and body curve;
  include the rock dimmer. Make controls usable by touch and keyboard as well
  as by dragging.
- Keep settings behind a deliberate hold to reduce accidental paw changes;
  consider a similarly deliberate pause or exit control.
- Favor high-contrast targets, generous hit areas, muted audio by default,
  and no rapid flashing. Respect reduced-motion preferences. Supervision and
  a screen protector are sensible for claws and chewing.

### Deferred ideas

Different creatures, including insects or mixed populations, and a creature
dial were brainstormed but are not part of the current two-pond scope. Other
catch effects such as bubbles, sparkles, and a cartoon puff remain candidates
alongside splash-and-flee. The garden-at-night art direction is not retained
for this implementation.

### Future experimentation mode

Add a separate mode for exploring what the cat likes: bounce a ball around
and try simple shapes with different movement sets. The interactions, available
shapes, and movement options are still to be explored; this is a future
intention, not part of the current pond implementation.

Also explore a high-contrast mode and a laser-pointer mode that mimics a
pointer lingering briefly before suddenly darting away.

## Playing

Tap the koi to score and watch them flee. Hold **Hold for controls** for
about 0.7 seconds to open the owner panel; keyboard users can activate it with
Enter or Space. Drag or tap the dials, or use arrow keys when they are focused.
The panel controls the pond style, movement, size, speed, catch effect, fish
length, body curve, rock visibility, and milestone messages.

The pond uses 40 fish on large ring-like paths around the viewport. The four
movement settings are gentle loop, dart and pause, crossing, and zigzag. Catch
effects include splash, bubbles, sparkles, and puff. Messages appear every five
catches unless disabled. Settings and score last for the current page session
only; there is no audio. With reduced motion enabled, fish stay still and
return after being caught, and effects do not animate.

The original art and movement study remains available at `?preview=1`. The
future ball-and-shapes, high-contrast, and laser-pointer modes described above
are not implemented. Fish density and movement should be further tuned with
the cat on actual mobile devices.

## Implementation status

The planned pond shell, ring-based swimming, catches and scoring, milestones,
owner controls, and alternative catch effects are implemented. The animation
loop pauses while the page is hidden or settings are open. Focused motion,
catch-lifecycle, and milestone tests accompany the build and lint checks.
Real-device performance, touch behavior, and screen-reader testing remain
important follow-up checks.

## Development

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm test` (Node.js 22.6 or newer) for
motion and milestone tests, `npm run build` to type-check and build, and
`npm run lint` to check the source. The build uses relative asset paths and
outputs to `docs/` for GitHub Pages; rebuild before publishing changes.
