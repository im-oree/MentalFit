import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Dumbbell, Flame, Timer, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { useStore } from '../data/store'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { SectionTitle } from '../components/ui/SectionTitle'
import { EXERCISES } from '../data/exercises'
import { StreakCalendar } from '../components/StreakCalendar'
import { ExerciseCard2 } from '../components/ExerciseCard2'
import { TopBar } from '../components/layout/TopBar'

const ease = [0.16, 1, 0.3, 1] as const

export function HomePage() {
  const { profile, workouts } = useStore()
  const navigate = useNavigate()

  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)
  const todaysWorkouts = workouts.filter((w) => w.date >= todayStart.getTime())
  const todayReps = todaysWorkouts.reduce((sum, w) => sum + w.exercises.reduce((s, e) => s + e.reps, 0), 0)
  const todayMinutes = Math.round(todaysWorkouts.reduce((sum, w) => sum + w.totalDurationSec, 0) / 60)
  const todayCalories = todaysWorkouts.reduce((sum, w) => sum + w.caloriesEstimate, 0)
  const quickStart = EXERCISES.filter((e) => e.trackingMode === 'reps').slice(0, 4)

  return (
    <>
      <TopBar title={profile?.name || 'Athlete'} subtitle="Welcome back" />

      <section className="space-y-7 px-5 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          <Card className="overflow-hidden p-0">
            <div className="px-5 pt-5">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-black uppercase tracking-[.16em] text-muted">Today</p>
                <span className="rounded-full bg-bone px-2.5 py-1 text-[10px] font-black text-muted">
                  {workouts.length} sessions
                </span>
              </div>
              <div className="grid grid-cols-3 divide-x divide-ink/[0.06] py-5">
                <Metric icon={<Dumbbell />} value={todayReps} label="Reps" />
                <Metric icon={<Timer />} value={todayMinutes} label="Minutes" />
                <Metric icon={<Flame />} value={todayCalories} label="Calories" />
              </div>
            </div>
            <div className="border-t border-ink/[0.05] px-5 py-4">
              <StreakCalendar workouts={workouts} />
            </div>
          </Card>
        </motion.div>

        <div>
          <SectionTitle
            action={
              <button
                className="flex items-center gap-0.5 text-xs font-black text-muted"
                onClick={() => navigate('/workouts')}
              >
                View all <ChevronRight className="h-4 w-4" />
              </button>
            }
          >
            Quick start
          </SectionTitle>
          <div className="flex gap-3 overflow-x-auto pb-1">
            {quickStart.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.055, duration: 0.35, ease }}
              >
                <ExerciseCard2 exercise={e} />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease }}
        >
          <Button
            fullWidth
            size="lg"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/run')}
          >
            Start a run
          </Button>
        </motion.div>
      </section>
    </>
  )
}

function Metric({ icon, value, label }: { icon: ReactNode; value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5 px-2 text-center">
      <span className="text-muted [&>svg]:h-4 [&>svg]:w-4">{icon}</span>
      <span className="text-[30px] font-black leading-none tracking-[-0.05em] text-ink">{value}</span>
      <span className="text-[10px] font-black uppercase tracking-[.12em] text-muted">{label}</span>
    </div>
  )
}
