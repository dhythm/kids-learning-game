import type { FractionLevel } from './fraction'
import { shuffle } from './shuffle'

export interface FractionQuestion { text: string; answer: string; choices: string[] }

function decimal(hundredths: number) {
  return String(hundredths / 100)
}

function fraction(n: number, d: number) {
  let a = n, b = d
  while (b) [a, b] = [b, a % b]
  return d === a ? String(n / a) : `${n / a}/${d / a}`
}

export function fractionChoices(answer: string, rng = Math.random, text = answer) {
  const candidates = new Set<string>()
  if (answer.includes('/')) {
    const [n, d] = answer.split('/').map(Number)
    for (const offset of [-2, -1, 1, 2]) {
      if (n + offset >= 0) candidates.add(fraction(n + offset, d))
      if (d + offset > 0) candidates.add(fraction(n, d + offset))
    }
  } else if (text.includes('/')) {
    // Integer results can also come from fractions.
    for (const value of ['0', '1/3', '1/2', '2/3', '1', '4/3']) candidates.add(value)
  } else {
    const cents = Math.round(Number(answer) * 100)
    for (const offset of [-100, -20, -10, 10, 20, 100]) {
      if (cents + offset >= 0) candidates.add(decimal(cents + offset))
    }
  }
  candidates.delete(answer)
  return shuffle([answer, ...shuffle([...candidates], rng).slice(0, 3)], rng)
}

function expressions(stage: FractionLevel) {
  const pool: { text: string; answer: string }[] = []
  if (stage.id === 'fraction-s1') {
    const values = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 65, 75, 80, 95, 105, 120, 130, 155, 175, 225, 275, 315, 425]
    for (const a of values) for (const b of values) {
      pool.push({ text: `${decimal(a)} + ${decimal(b)} = ?`, answer: decimal(a + b) })
      if (a >= b) pool.push({ text: `${decimal(a)} - ${decimal(b)} = ?`, answer: decimal(a - b) })
    }
  } else {
    for (let b = 2; b <= 9; b++) for (let d = 2; d <= 9; d++) {
      if ((b === d) !== (stage.id === 'fraction-s2')) continue
      for (let a = 1; a < b; a++) for (let c = 1; c < d; c++) {
        pool.push({ text: `${a}/${b} + ${c}/${d} = ?`, answer: fraction(a * d + b * c, b * d) })
        if (a * d >= b * c) pool.push({ text: `${a}/${b} - ${c}/${d} = ?`, answer: fraction(a * d - b * c, b * d) })
      }
    }
  }
  return pool
}

export function generateFractionSet(stage: FractionLevel, count = 10, rng = Math.random): FractionQuestion[] {
  const pool = expressions(stage)
  if (!Number.isInteger(count) || count < 0 || count > pool.length) throw new RangeError('Invalid fraction set size')
  return shuffle(pool, rng).slice(0, count).map(({ text, answer }) => ({ text, answer, choices: fractionChoices(answer, rng, text) }))
}

export function generateFractionQuestion(stage: FractionLevel, rng = Math.random) {
  return generateFractionSet(stage, 1, rng)[0]
}
