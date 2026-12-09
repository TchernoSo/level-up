import type { FaceSpec } from '../utils/drawFace'

// The Feelings Faces boy: one face, many feelings.
export const FACES = {
  happy:        { brows: [-2, -2], eyes: { type: 'happy' }, mouth: { type: 'grin' }, extras: ['blush', 'crinkle'] },
  sad:          { brows: [6, -8], eyes: { py: 4, lid: [10, 4] }, mouth: { type: 'curve', k: -16, w: 24 }, extras: ['tear'] },
  angry:        { brows: [-6, 9], eyes: { lid: [4, 13] }, mouth: { type: 'clench' }, extras: ['red'] },
  scared:       { brows: [-4, -12], eyes: { type: 'wide' }, mouth: { type: 'scared' }, extras: ['sweat'] },
  surprised:    { brows: [-14, -14], eyes: { type: 'wide' }, mouth: { type: 'o', rx: 12, ry: 16 } },
  disgusted:    { brows: [-2, 11], eyes: { lid: [6, 10], lower: 6 }, mouth: { type: 'bleh' }, extras: ['wrinkle'] },
  worried:      { brows: [2, -10], eyes: { px: -4, py: 1 }, mouth: { type: 'wavy' }, extras: ['sweat'] },
  embarrassed:  { brows: [2, -6], eyes: { px: 5, py: 5, lid: [6, 6] }, mouth: { type: 'curve', k: 6, w: 14 }, extras: ['bigblush'] },
  proud:        { brows: [-6, -4], eyes: { type: 'shut' }, mouth: { type: 'curve', k: 16, w: 26 }, extras: ['blush'] },
  bored:        { brows: [3, 3], eyes: { py: 4, lid: [14, 14] }, mouth: { type: 'flat' } },
  confused:     { tilt: -10, brows: { l: [-7, -5], r: [7, 11] }, eyes: { l: { px: 4, py: -5 }, r: { px: 4, py: -5, lid: [7, 9] } }, mouth: { type: 'squiggle' } },
  disappointed: { brows: [3, -3], eyes: { py: 6, lid: [9, 9] }, mouth: { type: 'curve', k: -8, w: 20 } },
  // Hard-level look-alikes
  excited:      { brows: [-12, -12], eyes: { type: 'wide', py: -1 }, mouth: { type: 'grin' }, extras: ['blush'] },
  politeSmile:  { brows: [1, 1], eyes: { lid: [5, 5] }, mouth: { type: 'curve', k: 12, w: 22 } },
} satisfies Record<string, FaceSpec>

export type FaceName = keyof typeof FACES
