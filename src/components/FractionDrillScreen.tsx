import type { FractionLevel } from '../lib/fraction'
import type { FractionQuestion } from '../lib/fractionQuestions'
import type { ReviewItem } from '../lib/review'
import type { DrillResult } from '../lib/scoring'
import DrillSession from './DrillSession'

interface Props { level: FractionLevel; questions: FractionQuestion[]; onFinish: (result: DrillResult, missed: ReviewItem[]) => void }

export default function FractionDrillScreen({ level, questions, onFinish }: Props) {
  return <DrillSession level={level} eyebrow="FRACTION DRILL" subtitle={level.description}
    questions={questions}
    onFinish={(result, attempts) => onFinish(result, attempts.filter(attempt => !attempt.correct).map(({ question, answeredAt }) => ({
      kind: 'fraction', levelId: level.id, text: question.text, answer: question.answer, missedAt: answeredAt,
    })))} />
}
