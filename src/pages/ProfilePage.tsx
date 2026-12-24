import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Pencil } from 'lucide-react'
import { useStore } from '../data/store'
import { Card } from '../components/ui/Card'
import { TopBar } from '../components/layout/TopBar'
import type { FitnessLevel } from '../types/user'

const LEVELS: FitnessLevel[] = ['beginner', 'intermediate', 'advanced']
const ease = [0.16, 1, 0.3, 1] as const

export function ProfilePage() {
  const { profile, saveProfile, resetAll, workouts } = useStore()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(profile?.name ?? '')

  if (!profile) return null

  const saveName = async () => {
    await saveProfile({ ...profile, name: name.trim() || 'Athlete' })
    setEditing(false)
  }

  const toggleHaptic = () => saveProfile({ ...profile, settings: { ...profile.settings, hapticEnabled: !profile.settings.hapticEnabled } })
  const toggleSound = () => saveProfile({ ...profile, settings: { ...profile.settings, soundEnabled: !profile.settings.soundEnabled } })
  const changeLevel = (level: FitnessLevel) => saveProfile({ ...profile, level })

  const handleReset = async () => {
    await resetAll()
    navigate('/onboarding', { replace: true })
  }

  const totalReps = workouts.reduce((sum, workout) => sum + workout.exercises.reduce((itemSum, exercise) => itemSum + exercise.reps, 0), 0)
  const totalMinutes = Math.round(workouts.reduce((sum, workout) => sum + workout.totalDurationSec, 0) / 60)

  return (
    <>
      <TopBar title="Profile" subtitle="Account & settings" compact />
      <section className="space-y-5 px-5 pb-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }}>
          <Card className="p-5">
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-dark text-2xl font-black text-white">
                {(profile.name || 'A').charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                {editing ? (
                  <div className="flex items-center gap-2">
                    <input
                      autoFocus
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      onKeyDown={(event) => event.key === 'Enter' && saveName()}
                      className="h-10 min-w-0 flex-1 rounded-xl border border-ink/[0.06] bg-white px-3 text-sm font-black outline-none"
                    />
                    <button onClick={saveName} className="text-xs font-black text-accent">
                      Save
                    </button>
                  </div>
                ) : (
                  <button onClick={() => setEditing(true)} className="text-left">
                    <div className="flex items-center gap-2">
                      <h2 className="truncate text-xl font-black tracking-[-0.04em] text-ink">{profile.name}</h2>
                      <Pencil className="h-3.5 w-3.5 text-muted" />
                    </div>
                    <p className="mt-1 text-[10px] font-black uppercase tracking-[.14em] text-muted">
                      {profile.level} · {profile.goals.length} goals
                    </p>
                  </button>
                )}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 divide-x divide-ink/[0.06] border-t border-ink/[0.05] pt-4">
              <ProfileMetric value={workouts.length} label="Workouts" />
              <ProfileMetric value={totalReps} label="Reps" />
              <ProfileMetric value={totalMinutes} label="Minutes" />
            </div>
          </Card>
        </motion.div>

        <Card className="p-4">
          <p className="mb-3 text-[10px] font-black uppercase tracking-[.16em] text-muted">Fitness level</p>
          <div className="relative grid grid-cols-3 rounded-[14px] bg-bone p-1">
            {LEVELS.map((level) => (
              <button
                key={level}
                onClick={() => changeLevel(level)}
                className={`tap relative z-10 rounded-[11px] py-2.5 text-xs font-black capitalize ${
                  profile.level === level ? 'bg-dark text-white shadow-[var(--shadow-soft)]' : 'text-muted'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="px-5 pb-1 pt-4">
            <p className="text-[10px] font-black uppercase tracking-[.16em] text-muted">Settings</p>
          </div>
          <ToggleRow label="Haptic feedback" on={profile.settings.hapticEnabled} onToggle={toggleHaptic} />
          <ToggleRow label="Sound effects" on={profile.settings.soundEnabled} onToggle={toggleSound} last />
        </Card>

        <button onClick={handleReset} className="tap w-full py-3 text-sm font-black text-accent-red">
          Reset app data
        </button>
      </section>
    </>
  )
}

function ProfileMetric({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <p className="text-xl font-black tracking-[-0.04em] text-ink">{value}</p>
      <p className="mt-0.5 text-[9px] font-black uppercase tracking-[.12em] text-muted">{label}</p>
    </div>
  )
}

function ToggleRow({ label, on, onToggle, last }: { label: string; on: boolean; onToggle: () => void; last?: boolean }) {
  return (
    <button
      onClick={onToggle}
      className={`tap flex w-full items-center justify-between px-5 py-4 text-left ${last ? '' : 'border-b border-ink/[0.05]'}`}
    >
      <span className="text-sm font-black text-ink">{label}</span>
      <div className={`h-7 w-12 rounded-full p-0.5 transition-colors ${on ? 'bg-dark' : 'bg-ink/[0.10]'}`}>
        <motion.div className="h-6 w-6 rounded-full bg-white shadow-sm" animate={{ x: on ? 20 : 0 }} transition={{ type: 'spring', stiffness: 500, damping: 32 }} />
      </div>
    </button>
  )
}
