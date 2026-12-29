import { useState } from 'react'
import { motion } from 'framer-motion'
import { EXERCISES } from '../data/exercises'
import { ExerciseCard2 } from '../components/ExerciseCard2'
import { TopBar } from '../components/layout/TopBar'
import type { ExerciseCategory } from '../types/exercise'

const CATEGORIES: { id: ExerciseCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'calisthenics', label: 'Calisthenics' },
  { id: 'cardio', label: 'Cardio' },
  { id: 'flexibility', label: 'Flexibility' },
]

const ease = [0.16, 1, 0.3, 1] as const

export function WorkoutsPage() {
  const [category, setCategory] = useState<ExerciseCategory | 'all'>('all')
  const items =
    category === 'all'
      ? EXERCISES
      : EXERCISES.filter((exercise) => exercise.category === category)

  return (
    <>
      <TopBar title="Workouts" subtitle="Exercise library" compact />
      <section className="space-y-5 px-5 pb-6">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map(({ id, label }) => {
            const active = category === id
            return (
              <button
                key={id}
                onClick={() => setCategory(id)}
                className="relative isolate shrink-0"
              >
                {active && (
                  <motion.span
                    layoutId="workout-category-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-dark"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 32,
                    }}
                  />
                )}
                <span
                  className={`block rounded-full px-4 py-2 text-xs font-black ${
                    active ? 'text-white' : 'text-muted'
                  }`}
                >
                  {label}
                </span>
              </button>
            )
          })}
        </div>

        <motion.div layout className="grid grid-cols-2 gap-4">
          {items.map((exercise, i) => (
            <motion.div
              layout
              key={exercise.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.35, ease }}
              className="[&>button]:w-full"
            >
              <ExerciseCard2 exercise={exercise} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  )
}
