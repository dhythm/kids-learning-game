import { clockLevels } from './clock'
import { moneyLevels } from './money'
import { fractionLevels } from './fraction'
import { prefectureLevels } from './prefecture'

export const visualSubjects = [
  { title: 'とけいドリル', levels: clockLevels },
  { title: 'おかねドリル', levels: moneyLevels },
  { title: 'ぶんすう・しょうすうドリル', levels: fractionLevels },
  { title: 'とどうふけんドリル', levels: prefectureLevels },
]
