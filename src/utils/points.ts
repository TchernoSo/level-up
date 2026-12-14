import { useSyncExternalStore } from 'react'
import type { DifficultyChoice } from '../types/quiz'

/** One slice of the Prize Wheel. value 0 = "No points this time". weight = slice size (and chance). */
export interface Slice {
  value: number
  weight: number
}

const even = (values: number[]): Slice[] => values.map((value) => ({ value, weight: 1 }))

// Prize Wheel slices: only spun after a perfect 10/10.
export const PRIZES: Record<DifficultyChoice, Slice[]> = {
  easy: even([5, 10, 15, 20]),
  medium: even([10, 20, 30, 40, 50]),
  // Hard: six equal slices, so every result has the same 1-in-6 chance
  hard: even([100, 0, 300, 200, 0, 400]),
  // All Levels: six equal slices, so every result has the same 1-in-6 chance
  all: even([50, 0, 250, 100, 0, 500]),
}

export const topPrize = (d: DifficultyChoice) => Math.max(...PRIZES[d].map((s) => s.value))

const KEY = 'levelup-points'
const EVENT = 'levelup-points-change'

export function getPoints(): number {
  try {
    return Number(localStorage.getItem(KEY)) || 0
  } catch {
    return 0
  }
}

export function addPoints(n: number): number {
  const total = getPoints() + n
  try {
    localStorage.setItem(KEY, String(total))
  } catch {
    // Storage unavailable: points just won't be saved between visits.
  }
  window.dispatchEvent(new Event(EVENT))
  return total
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb)
  window.addEventListener('storage', cb) // other tabs
  return () => {
    window.removeEventListener(EVENT, cb)
    window.removeEventListener('storage', cb)
  }
}

/** Live points total that updates as soon as points are added. */
export function usePoints(): number {
  return useSyncExternalStore(subscribe, getPoints, () => 0)
}
