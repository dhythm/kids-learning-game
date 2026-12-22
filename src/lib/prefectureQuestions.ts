import type { PrefectureLevel } from './prefecture'
import { prefectures } from './prefectures'
import { shuffle } from './shuffle'

export interface PrefectureQuestion { text: string; answer: string; choices: string[] }

function choicesFor(answer: string, pool: string[], rng: () => number) {
  const wrong = shuffle(pool.filter(value => value !== answer), rng).slice(0, 3)
  return shuffle([answer, ...wrong], rng)
}

export function prefectureChoices(answer: string, rng = Math.random) {
  const field = prefectures.some(row => row.prefecture === answer) ? 'prefecture' : 'capital'
  return choicesFor(answer, prefectures.map(row => row[field]), rng)
}

export function generatePrefectureSet(stage: PrefectureLevel, count = 10, rng = Math.random): PrefectureQuestion[] {
  const rows = prefectures.filter(row => stage.regions.some(region => region === row.region))
  const pool = rows.flatMap(({ prefecture, capital }) => [
    { text: `${prefecture}の 県庁所在地は どこ？`, answer: capital, field: 'capital' as const },
    { text: `${capital}は どの都道府県の 県庁所在地？`, answer: prefecture, field: 'prefecture' as const },
  ])
  if (!Number.isInteger(count) || count < 0 || count > pool.length) throw new RangeError('Invalid prefecture set size')
  return shuffle(pool, rng).slice(0, count).map(({ text, answer, field }) => ({
    text, answer, choices: choicesFor(answer, rows.map(row => row[field]), rng),
  }))
}
