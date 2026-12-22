import type { PrefectureLevel } from '../lib/prefecture'
import type { PrefectureQuestion } from '../lib/prefectureQuestions'
import type { ReviewItem } from '../lib/review'
import type { DrillResult } from '../lib/scoring'
import DrillSession from './DrillSession'

interface Props { level: PrefectureLevel; questions: PrefectureQuestion[]; onFinish: (result: DrillResult, missed: ReviewItem[]) => void }

export default function PrefectureDrillScreen({ level, questions, onFinish }: Props) {
  return <DrillSession level={level} eyebrow="PREFECTURE DRILL" subtitle={level.description}
    questions={questions}
    onFinish={(result, attempts) => onFinish(result, attempts.filter(attempt => !attempt.correct).map(({ question, answeredAt }) => ({
      kind: 'prefecture', levelId: level.id, text: question.text, answer: question.answer, missedAt: answeredAt,
    })))} />
}
