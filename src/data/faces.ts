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
  // Extra faces and variants (Dec 2026)
  laughing:     { brows: [-4, -4], eyes: { type: 'squeeze' }, mouth: { type: 'laugh' }, extras: ['blush'] },
  crying:       { brows: [6, -10], eyes: { type: 'squeeze' }, mouth: { type: 'wail' }, extras: ['tears'] },
  furious:      { brows: [-8, 13], eyes: { lid: [3, 14] }, mouth: { type: 'shout' }, extras: ['red'] },
  shocked:      { brows: [-17, -17], eyes: { type: 'wide' }, mouth: { type: 'o', rx: 16, ry: 20 } },
  terrified:    { brows: [-6, -16], eyes: { type: 'wide', py: 3 }, mouth: { type: 'scared' }, extras: ['sweat', 'pale'] },
  tired:        { brows: [4, 4], eyes: { type: 'shut' }, mouth: { type: 'o', rx: 11, ry: 15 }, extras: ['bags'] },
  cheerful:     { brows: [-3, -3], eyes: { type: 'happy' }, mouth: { type: 'curve', k: 22, w: 28 }, extras: ['blush', 'crinkle'] },
  downcast:     { brows: [6, -9], eyes: { py: 7, lid: [11, 5] }, mouth: { type: 'curve', k: -20, w: 22 } },
  annoyed:      { brows: [-2, 7], eyes: { px: 4, lid: [9, 11] }, mouth: { type: 'pout' } },
  nervous:      { brows: [2, -9], eyes: { px: 5 }, mouth: { type: 'grimace' }, extras: ['sweat'] },
  thinking:     { tilt: 6, brows: { l: [0, 1], r: [-9, -6] }, eyes: { px: -5, py: -6 }, mouth: { type: 'hmm' } },
  silly:        { brows: { l: [-6, -4], r: [-2, -2] }, eyes: { l: { type: 'squeeze' }, r: {} }, mouth: { type: 'tongue' }, extras: ['blush'] },
  relieved:     { brows: [2, -7], eyes: { type: 'shut' }, mouth: { type: 'curve', k: 12, w: 22 }, extras: ['sweat'] },
} satisfies Record<string, FaceSpec>

export type FaceName = keyof typeof FACES
