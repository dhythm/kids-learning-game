import { expect, it } from 'vitest'
import { fractionLevels } from './fraction'
import { fractionChoices, generateFractionSet } from './fractionQuestions'

function checkChoices(answer: string, choices: string[]) {
  expect(choices).toContain(answer)
  expect(choices).toHaveLength(4)
  expect(new Set(choices).size).toBe(4)
}

it.each(fractionLevels)('$id gives ten distinct questions with four choices', stage => {
  const questions = generateFractionSet(stage, 10, () => 0)
  expect(questions).toHaveLength(10)
  expect(new Set(questions.map(question => question.text)).size).toBe(10)
  for (const { answer, choices } of questions) checkChoices(answer, choices)
})

it('calculates in hundredths and trims trailing zeros', () => {
  const questions = generateFractionSet(fractionLevels[0], 100, () => 0)
  expect(questions).toContainEqual(expect.objectContaining({ text: '0.1 + 0.2 = ?', answer: '0.3' }))
  for (const { text, answer } of questions) {
    const [left, op, right] = text.split(' ')
    const cents = Math.round(Number(left) * 100) + (op === '+' ? 1 : -1) * Math.round(Number(right) * 100)
    expect(cents).toBeGreaterThanOrEqual(0)
    expect(answer).toBe(String(cents / 100))
  }
})

it.each(fractionLevels.slice(1))('$id uses the intended denominators and reduces answers', stage => {
  for (const { text, answer } of generateFractionSet(stage, 100, () => 0.43)) {
    const [left, op, right] = text.split(' ')
    const [a, b] = left.split('/').map(Number)
    const [c, d] = right.split('/').map(Number)
    expect(b === d).toBe(stage.id === 'fraction-s2')
    const [n, den = 1] = answer.split('/').map(Number)
    expect(n).toBeGreaterThanOrEqual(0)
    expect(n * b * d).toBe((a * d + (op === '+' ? 1 : -1) * b * c) * den)
    if (answer.includes('/')) expect(den).toBeGreaterThan(1)
    for (let i = 2; i <= den; i++) expect(n % i || den % i).toBeTruthy()
  }
})

it.each(['0', '1', '1.25', '1/2', '7/5'])('rebuilds choices for %s', answer => {
  checkChoices(answer, fractionChoices(answer, () => 0))
})
