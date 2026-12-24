import { motion } from 'framer-motion'
import { Clock, ArrowUpRight } from 'lucide-react'
import { useStore } from '../data/store'
import { getExercise } from '../data/exercises'
import { Card } from '../components/ui/Card'
import { TopBar } from '../components/layout/TopBar'

const ease = [0.16, 1, 0.3, 1] as const

function formatDate(ts: number) {
  const d = new Date(ts)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const yesterday = today - 86400000
  if (ts >= today) return 'Today'
  if (ts >= yesterday) return 'Yesterday'
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

function formatDuration(sec: number) {
  if (sec < 60) return `${sec}s`
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return s > 0 ? `${m}m ${s}s` : `${m}m`
}

export function HistoryPage() {
  const { workouts } = useStore()

  return (
    <>
      <TopBar title="Activity" subtitle="Your history" compact />
      <section className="px-5 pb-6">
        {workouts.length === 0 ? (
          <div className="flex flex-col items-center justify-center pt-24 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-white/70 text-muted shadow-[var(--shadow-soft)]">
              <Clock className="h-7 w-7" strokeWidth={1.7} />
            </div>
            <p className="mt-5 text-lg font-black text-ink">No workouts yet</p>
            <p className="mt-1 text-sm font-semibold text-muted">Your completed sessions will appear here.</p>
          </div>
        ) : (
          <div className="grid gap-3">
            {workouts.map((workout, index) => {
              const totalReps = workout.exercises.reduce((sum, exercise) => sum + exercise.reps, 0)
              const names = workout.exercises
                .map((exercise) => getExercise(exercise.exerciseId)?.name ?? exercise.exerciseId)
                .filter((value, position, all) => all.indexOf(value) === position)

              return (
                <motion.div
                  key={workout.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.38, ease }}
                >
                  <Card className="p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-black text-ink">{workout.run ? 'Outdoor run' : names.join(', ')}</p>
                        <p className="mt-1 text-xs font-bold text-muted">{formatDate(workout.date)}</p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-muted" />
                    </div>
                    <div className="mt-4 grid grid-cols-3 divide-x divide-ink/[0.06] rounded-[14px] bg-bone/70 py-3">
                      <Metric value={totalReps > 0 ? `${totalReps}` : workout.run ? `${(workout.run.distanceMeters / 1000).toFixed(1)} km` : '—'} label={totalReps > 0 ? 'Reps' : 'Distance'} />
                      <Metric value={formatDuration(workout.totalDurationSec)} label="Time" />
                      <Metric value={workout.caloriesEstimate > 0 ? `${workout.caloriesEstimate}` : '—'} label="Calories" />
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        )}
      </section>
    </>
  )
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-sm font-black text-ink">{value}</p>
      <p className="mt-0.5 text-[9px] font-black uppercase tracking-[.12em] text-muted">{label}</p>
    </div>
  )
}
