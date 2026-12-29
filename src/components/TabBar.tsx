import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, useLocation } from 'react-router-dom'
import { Home, Dumbbell, Clock, User } from 'lucide-react'
import { motion } from 'framer-motion'

const tabs = [
  { to: '/home', icon: Home, label: 'Home' },
  { to: '/workouts', icon: Dumbbell, label: 'Workouts' },
  { to: '/history', icon: Clock, label: 'History' },
  { to: '/profile', icon: User, label: 'Profile' },
] as const

function Nav() {
  const location = useLocation()
  const activeIndex = tabs.findIndex((t) => location.pathname.startsWith(t.to))

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[90] flex justify-center pb-[max(10px,env(safe-area-inset-bottom))]">
      <motion.nav
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto w-[min(100vw-24px,398px)] rounded-[24px] border border-white/70 bg-bone/90 p-1.5 shadow-[0_16px_45px_rgba(15,23,42,.18)] backdrop-blur-2xl"
        aria-label="Primary"
      >
        <div className="grid h-[56px] grid-cols-4 gap-1">
          {tabs.map((tab, i) => {
            const active = i === activeIndex
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                className="tap relative isolate flex min-w-0 flex-col items-center justify-center gap-1 rounded-[18px]"
              >
                {active && (
                  <motion.span
                    layoutId="active-tab-pill"
                    className="absolute inset-0 -z-10 rounded-[18px] bg-dark shadow-[var(--shadow-soft)]"
                    transition={{ type: 'spring', stiffness: 430, damping: 34 }}
                  />
                )}
                <motion.span
                  animate={{ scale: active ? 1.05 : 1 }}
                  className={active ? 'text-white' : 'text-muted'}
                >
                  <tab.icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.4 : 2} />
                </motion.span>
                <span className={`text-[9px] font-black ${active ? 'text-white' : 'text-muted'}`}>
                  {tab.label}
                </span>
              </NavLink>
            )
          })}
        </div>
      </motion.nav>
    </div>
  )
}

export function TabBar() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  return createPortal(<Nav />, document.body)
}
