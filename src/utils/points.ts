import { useSyncExternalStore } from 'react'
import type { DifficultyChoice } from '../types/quiz'

// Prize Wheel values: only awarded for a perfect 10/10.
export const PRIZES: Record<DifficultyChoice, number[]> = {
  easy: [5, 10, 15, 20],
  medium: [10, 20, 30, 40, 50],
  hard: [100, 200, 300, 400],
  // "All Levels" mixes every difficulty, so it uses the Medium wheel
  all: [10, 20, 30, 40, 50],
}

export const topPrize = (d: DifficultyChoice) => Math.max(...PRIZES[d])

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
