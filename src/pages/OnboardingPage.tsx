import { useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Activity, Check, Sprout, TrendingUp, Trophy, type LucideIcon, Camera, ChevronLeft, Dumbbell, Accessibility, HeartPulse, Flame, Footprints } from 'lucide-react'
import { useStore } from '../data/store'
import { DEFAULT_PROFILE, type FitnessGoal, type FitnessLevel } from '../types/user'
import { Button } from '../components/ui/Button'
import { Screen } from '../components/layout/Screen'

const GOALS: { id: FitnessGoal; label: string, icon: LucideIcon }[] = [
  { id: 'strength', label: 'Build Strength' , icon: Dumbbell },
  { id: 'flexibility', label: 'Improve Flexibility', icon: Accessibility},
  { id: 'cardio', label: 'Boost Cardio', icon: HeartPulse },
  { id: 'weight_loss', label: 'Lose Weight', icon: Flame },
  { id: 'general', label: 'Stay Active', icon: Footprints },
]

const LEVELS: { id: FitnessLevel; label: string; desc: string; icon: LucideIcon }[] = [
  { id: 'beginner', label: 'Beginner', desc: 'Just getting started', icon: Sprout },
  { id: 'intermediate', label: 'Intermediate', desc: 'Regular exercise routine', icon: TrendingUp},
  { id: 'advanced', label: 'Advanced', desc: 'Experienced athlete', icon: Trophy },
]

const ease = [0.16, 1, 0.3, 1] as const

export function OnboardingPage() {
  const { saveProfile } = useStore()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [goals, setGoals] = useState<FitnessGoal[]>([])
  const [level, setLevel] = useState<FitnessLevel>('beginner')

  const next = () => setStep((current) => current + 1)
  const prev = () => setStep((current) => current - 1)
  const toggleGoal = (goal: FitnessGoal) =>
    setGoals((current) => current.includes(goal) ? current.filter((item) => item !== goal) : [...current, goal])

  const finish = async () => {
    await saveProfile({
      ...DEFAULT_PROFILE,
      name: name.trim() || 'Athlete',
      goals,
      level,
      createdAt: Date.now(),
      onboardingComplete: true,
    })
    navigate('/home', { replace: true })
  }

  return (
    <Screen className="bg-paper">
      <div className="flex h-dvh flex-col">
        <div className="flex px-5 pt-5 justify-between items-center">
          <button className="px-3 cursor-pointer disabled:text-white" onClick={prev} disabled={step === 0} aria-label="Go back">
            <ChevronLeft />
          </button>
          <div className="w-full flex justify-center items-center">
            <div className="flex items-center gap-2 pt-5 pb-1" aria-label={`Step ${step + 1} of 5`}>
              {[0, 1, 2, 3, 4].map((index) => (
                <motion.div
                  key={index}
                  layout
                  className={`h-1.5 rounded-full ${index === step ? 'w-7 bg-ink' : 'w-1.5 bg-ink/[0.5]'}`}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] safe-top">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease }}
                className="flex flex-1 flex-col items-center justify-start pt-30 text-center"
              >
                <div className="mb-7 grid h-24 w-24 place-items-center rounded-[32px] bg-dark text-white shadow-[var(--shadow-lift)]">
                  <Activity className="h-10 w-10" strokeWidth={1.8} />
                </div>
                <p className="mb-2 text-[11px] font-black uppercase tracking-[.18em] text-muted">AI exercise coach</p>
                <h1 className="text-[46px] font-black leading-[.92] tracking-[-0.065em] text-ink">MentalFit</h1>
                <p className="mt-5 max-w-[310px] text-[15px] font-semibold leading-relaxed text-muted">
                  Count reps, improve form, and build a consistent routine.
                </p>
                <div className="mt-auto w-full pt-6">
                  <Button fullWidth size="lg" className="rounded-full px-8" rightIcon={<ArrowRight className="h-4 w-4" />} onClick={next}>
                    Get started
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <Step key="name" title="What's your name?" eyebrow="Personalize">
                <input
                  autoFocus
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  onKeyDown={(event) => event.key === 'Enter' && next()}
                  placeholder="Your name"
                  className="h-14 w-full rounded-[18px] border border-ink/[0.06] bg-white/80 px-4 text-base font-black shadow-[var(--shadow-soft)] outline-none placeholder:text-muted"
                />
                <StepFooter onContinue={next} />
              </Step>
            )}

            {step === 2 && (
              <Step key="goals" title="Choose your goals" eyebrow="Your focus">
                <div className="grid gap-2.5">
                  {GOALS.map(({ id, label, icon: Icon }) => {
                    const selected = goals.includes(id)
                    return (
                      <button
                        key={id}
                        onClick={() => toggleGoal(id)}
                        className={`tap flex min-h-14 items-center justify-between rounded-[18px] px-4 text-left font-black ${selected ? 'bg-dark text-white' : 'border border-zinc-200 bg-white/75 text-ink'}`}
                      >
                        <div className="flex gap-4">
                          <Icon />
                          {label}
                        </div>
                        {selected && <Check className="h-5 w-5" />}
                      </button>
                    )
                  })}
                </div>
                <StepFooter disabled={goals.length === 0} onContinue={next} />
              </Step>
            )}

            {step === 3 && (
              <Step key="level" title="Fitness level" eyebrow="Experience">
                <div className="grid gap-2.5">
                  {LEVELS.map(({ id, label, desc, icon: Icon }) => {
                    const selected = level === id
                    return (
                      <button
                        key={id}
                        onClick={() => setLevel(id)}
                        className={`tap rounded-[18px] px-4 py-4 text-left ${selected ? 'bg-dark text-white' : 'border border-ink/[0.06] bg-white/75 text-ink'}`}
                      >
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-4">
                            <Icon />
                            <div className="flex flex-col">
                              <span className="font-black">{label}</span>
                              <p className={`mt-1 text-xs font-semibold ${selected ? 'text-white/55' : 'text-muted'}`}>{desc}</p>
                            </div>
                          </div>
                          {selected && <Check className="h-5 w-5" />}
                        </div>
                      </button>
                    )
                  })}
                </div>
                <StepFooter onContinue={next} />
              </Step>
            )}

            {step === 4 && (
              <motion.div
                key="camera"
                initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease }}
                className="flex flex-1 flex-col items-center justify-start pt-6 text-center"
              >
                <div className="mb-6 aspect-square w-44 rounded-[36px] bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,.9),rgba(241,239,232,.7)_45%,rgba(5,5,5,.08)_46%,rgba(5,5,5,.08)_100%)] shadow-[var(--shadow-lift)] flex items-center justify-center">
                  <Camera size={40} />
                </div>
                <h2 className="text-[34px] font-black tracking-[-0.055em] text-ink">Camera access</h2>
                <p className="mt-3 max-w-[310px] text-sm font-semibold leading-relaxed text-muted">
                  Your camera tracks exercise form and reps. Processing stays on your device.
                </p>
                <div className="mt-auto flex w-full flex-col pt-6">
                  <Button fullWidth size="lg" className="rounded-full" rightIcon={<ArrowRight className="h-4 w-4" />} onClick={finish}>
                    Let's go
                  </Button>
                  <button onClick={finish} className="mt-4 text-sm font-black text-muted">Skip for now</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Screen>
  )
}

function Step({ title, eyebrow, children }: { title: string; eyebrow: string; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease }}
      className="flex flex-1 flex-col justify-start pt-6"
    >
      <p className="mb-2 text-[11px] font-black uppercase tracking-[.18em] text-muted">{eyebrow}</p>
      <h2 className="mb-7 text-[36px] font-black leading-[.98] tracking-[-0.055em] text-ink">{title}</h2>
      {children}
    </motion.div>
  )
}

function StepFooter({ onContinue, disabled }: { onContinue: () => void; disabled?: boolean }) {
  return (
    <div className="mt-auto flex w-full pt-7">
      <Button fullWidth disabled={disabled} rightIcon={<ArrowRight className="h-4 w-4" />} onClick={onContinue} className="rounded-full">Continue</Button>
    </div>
  )
}