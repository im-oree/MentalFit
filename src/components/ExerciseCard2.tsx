import { useNavigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Card } from './ui/Card'
import type { Exercise } from '../types/exercise'

const diffLabel = (d: number) => ['', 'Beginner', 'Intermediate', 'Advanced'][d]

export function ExerciseCard2({ exercise }: { exercise: Exercise }) {
  const navigate = useNavigate()

  const handleTap = () => {
    if (exercise.trackingMode === 'gps') navigate('/run')
    else navigate(`/guide/${exercise.id}`)
  }

  const target =
    exercise.trackingMode === 'reps'
      ? `${exercise.defaultTarget} reps`
      : exercise.trackingMode === 'timed'
      ? `${exercise.defaultTarget}s hold`
      : 'GPS tracked'

  return (
    <Card
      as="button"
      onClick={handleTap}
      className="tap w-[260px] shrink-0 overflow-hidden border-t-0 p-0 text-left"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-dark">
        {exercise.image ? (
          <img
            src={exercise.image}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center text-4xl font-black text-white/70">
            {exercise.name.charAt(0)}
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
        <div className="min-w-0">
          <b className="block truncate text-base font-black">{exercise.name}</b>
          <span className="mt-1 block truncate text-xs font-semibold text-muted">
            {diffLabel(exercise.difficulty)} · {target}
          </span>
        </div>
        <ChevronRight className="h-5 w-5 shrink-0 text-muted" />
      </div>
    </Card>
  )
}
