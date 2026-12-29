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

// Free stock photos from Pexels. To bundle them, download into public/onboarding/ and change these paths.
const pexels = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1080`

// One photo per step: welcome, name, goals, level, camera
const PHOTOS = [4662333, 5327487, 16996376, 4164758, 8032926].map(pexels)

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
      <div className="relative isolate flex h-dvh flex-col overflow-hidden">
        <Backdrop step={step} />

        <div className="mx-5 mt-5 flex items-center justify-between rounded-full bg-white/80 py-1 backdrop-blur">
          <button className="px-3 cursor-pointer disabled:invisible" onClick={prev} disabled={step === 0} aria-label="Go back">
            <ChevronLeft />
          </button>
          <div className="w-full flex justify-center items-center">
            <div className="flex items-center gap-2 py-2 pr-10" aria-label={`Step ${step + 1} of 5`}>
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
                className="flex flex-1 flex-col items-center text-center"
              >
                {/* Keeps the text clear of the photo and logo */}
                <div className="h-[calc(45dvh-4px)] shrink-0" />
                <div className="flex flex-1 flex-col items-center justify-center py-4">
                  <p className="mb-2 text-[11px] font-black uppercase tracking-[.18em] text-muted">AI exercise coach</p>
                  <h1 className="text-[46px] font-black leading-[.92] tracking-[-0.065em] text-ink">MentalFit</h1>
                  <p className="mt-5 max-w-[310px] text-[15px] font-semibold leading-relaxed text-muted">
                    Count reps, improve form, and build a consistent routine.
                  </p>
                </div>
                <Button fullWidth size="lg" className="rounded-full px-8" rightIcon={<ArrowRight className="h-4 w-4" />} onClick={next}>
                  Get started
                </Button>
              </motion.div>
            )}

            {step === 1 && (
              <Step key="name" title="What's your name?" eyebrow="Personalize" center footer={<StepFooter onContinue={next} />}>
                <input
                  autoFocus
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  onKeyDown={(event) => event.key === 'Enter' && next()}
                  placeholder="Your name"
                  className="h-14 w-full rounded-[18px] border border-ink/[0.06] bg-white/80 px-4 text-center text-base font-black shadow-[var(--shadow-soft)] outline-none placeholder:text-muted"
                />
              </Step>
            )}

            {step === 4 && (
              <motion.div
                key="camera"
                initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease }}
                className="flex flex-1 flex-col items-center pt-4 text-center"
              >
                <div className="flex flex-1 flex-col items-center justify-center py-4">
                  <div className="mb-6 grid h-24 w-24 place-items-center rounded-[32px] bg-dark text-white shadow-[var(--shadow-lift)]">
                    <Camera className="h-10 w-10" strokeWidth={1.8} />
                  </div>
                  <h2 className="text-[34px] font-black tracking-[-0.055em] text-ink">Camera access</h2>
                <p className="mt-3 max-w-[310px] text-sm font-semibold leading-relaxed text-muted">
                  Your camera tracks exercise form and reps. Processing stays on your device.
                </p>
                </div>
                <div className="flex w-full flex-col pt-6">
                  <Button fullWidth size="lg" className="rounded-full" rightIcon={<ArrowRight className="h-4 w-4" />} onClick={finish}>
                    Let's go
                  </Button>
                  <button onClick={finish} className="mt-4 text-sm font-black text-muted">Skip for now</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Goals and level share one sheet, so it only slides when entering or leaving them */}
        <AnimatePresence>
          {(step === 2 || step === 3) && (
            <motion.div
              key="sheet"
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ duration: 0.55, ease }}
              className="absolute inset-x-0 bottom-0 flex h-2/3 flex-col rounded-t-[32px] bg-paper px-5 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] pt-3 shadow-[0_-12px_32px_rgba(0,0,0,.18)]"
            >
              <div aria-hidden className="mx-auto h-1.5 w-10 shrink-0 rounded-full bg-ink/[0.15]" />
              <AnimatePresence mode="wait" initial={false}>
            {step === 2 && (
              <Step key="goals" title="Choose your goals" eyebrow="Your focus" footer={<StepFooter disabled={goals.length === 0} onContinue={next} />}>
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
              </Step>
            )}

            {step === 3 && (
              <Step key="level" title="Fitness level" eyebrow="Experience" footer={<StepFooter onContinue={next} />}>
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
              </Step>
            )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Screen>
  )
}

function Backdrop({ step }: { step: number }) {
  const welcome = step === 0
  const sheet = step === 2 || step === 3
  const fade = '[mask-image:linear-gradient(to_bottom,black_55%,transparent)]'
  const shape = welcome
    ? 'h-1/2 [clip-path:polygon(0_0,100%_0,100%_80%,0_100%)]'
    : sheet ? 'h-[45%]' : `${step === 1 ? 'h-[42%]' : 'h-[55%]'} ${fade}`

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <AnimatePresence initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="absolute inset-0"
        >
          <div className={`relative w-full ${shape}`}>
            <img src={PHOTOS[step]} alt="" className="absolute inset-0 h-full w-full object-cover" />
            {!welcome && !sheet && <div className="absolute inset-x-0 bottom-0 h-1/2 backdrop-blur-md [mask-image:linear-gradient(to_bottom,transparent,black)]" />}
          </div>
          {/* The cut crosses the screen's middle at 45% of its height */}
          {welcome && (
            <div className="absolute left-1/2 top-[45%] grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[32px] bg-dark text-white shadow-[var(--shadow-lift)]">
              <Activity className="h-10 w-10" strokeWidth={1.8} />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function Step({ title, eyebrow, center, footer, children }: { title: string; eyebrow: string; center?: boolean; footer?: ReactNode; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease }}
      className="flex min-h-0 flex-1 flex-col pt-4"
    >
      <div className={`flex flex-1 flex-col ${center ? 'justify-center text-center' : 'min-h-0 overflow-y-auto'}`}>
        <p className="mb-2 text-[11px] font-black uppercase tracking-[.18em] text-muted">{eyebrow}</p>
        <h2 className="mb-7 text-[36px] font-black leading-[.98] tracking-[-0.055em] text-ink">{title}</h2>
        {children}
      </div>
      {footer}
    </motion.div>
  )
}

function StepFooter({ onContinue, disabled }: { onContinue: () => void; disabled?: boolean }) {
  return (
    <div className="flex w-full pt-7">
      <Button fullWidth disabled={disabled} rightIcon={<ArrowRight className="h-4 w-4" />} onClick={onContinue} className="rounded-full">Continue</Button>
    </div>
  )
}