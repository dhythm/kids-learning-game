import { expect, it } from 'vitest'
import { prefectures } from './prefectures'
import { prefectureLevels } from './prefecture'
import { generatePrefectureSet, prefectureChoices } from './prefectureQuestions'

it('47都道府県と所在地が一意で地方がある', () => {
  expect(prefectures).toHaveLength(47)
  expect(new Set(prefectures.map(row => row.prefecture)).size).toBe(47)
  expect(new Set(prefectures.map(row => row.capital)).size).toBe(47)
  expect(prefectures.every(row => row.region)).toBe(true)
  expect(Object.fromEntries(prefectures.map(row => [row.prefecture, row.capital]))).toMatchObject({
    北海道: '札幌', 宮城県: '仙台', 茨城県: '水戸', 栃木県: '宇都宮', 群馬県: '前橋',
    埼玉県: 'さいたま', 東京都: '新宿', 神奈川県: '横浜', 石川県: '金沢', 山梨県: '甲府',
    愛知県: '名古屋', 三重県: '津', 滋賀県: '大津', 島根県: '松江', 香川県: '高松',
    愛媛県: '松山', 沖縄県: '那覇',
  })
})

function check(answer: string, choices: string[], allowed: string[]) {
  expect(choices).toHaveLength(4)
  expect(new Set(choices).size).toBe(4)
  expect(choices).toContain(answer)
  expect(choices.every(value => allowed.includes(value))).toBe(true)
}

prefectureLevels.forEach((stage, index) => {
  it(stage.title, () => {
    const rows = prefectures.filter(row => stage.regions.some(region => region === row.region))
    expect(rows).toHaveLength([7, 7, 9, 7, 9, 8][index])
    const questions = generatePrefectureSet(stage, 10, () => 0.4)
    expect(questions).toHaveLength(10)
    expect(new Set(questions.map(q => q.text)).size).toBe(10)
    for (const { text, answer, choices } of questions) {
      const forward = text.endsWith('の 県庁所在地は どこ？')
      const field = forward ? 'capital' : 'prefecture'
      const match = rows.find(row => text === (forward
        ? `${row.prefecture}の 県庁所在地は どこ？`
        : `${row.capital}は どの都道府県の 県庁所在地？`))
      expect(match?.[field]).toBe(answer)
      check(answer, choices, rows.map(row => row[field]))
    }
  })
})

it('ふくしゅうは答えと同じ種類の4択', () => {
  for (const field of ['capital', 'prefecture'] as const) {
    const allowed = prefectures.map(row => row[field])
    for (const answer of allowed) check(answer, prefectureChoices(answer), allowed)
  }
})
