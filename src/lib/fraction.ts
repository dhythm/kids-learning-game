export const fractionLevels = [
  { id: 'fraction-s1', title: 'しょうすうの たし算・ひき算', description: '小数点を そろえて 計算しよう', unit: 'fraction' },
  { id: 'fraction-s2', title: 'ぶんすうの たし算・ひき算（同じ分母）', description: '分母は そのまま、分子を 計算しよう', unit: 'fraction' },
  { id: 'fraction-s3', title: 'ぶんすうの たし算・ひき算（ちがう分母）', description: '通分してから 計算しよう', unit: 'fraction' },
] as const

export type FractionLevel = typeof fractionLevels[number]
