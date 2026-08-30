import { motion } from 'framer-motion'
import {
  Monitor,
  Router,
  Building2,
  Globe,
  Server,
  Shield,
  Scale,
} from 'lucide-react'

const iconMap = {
  Monitor,
  Router,
  Building2,
  Globe,
  Server,
  Shield,
  Scale,
}

export default function NetworkNode({ label, icon, isActive, isGlowing, isProcessing, size = 'normal' }) {
  const Icon = iconMap[icon] || Globe
  const isLarge = size === 'large'

  return (
    <motion.div
      className="flex flex-col items-center gap-2"
      animate={isGlowing ? { scale: [1, 1.08, 1] } : { scale: 1 }}
      transition={{ duration: 0.6, repeat: isGlowing ? 3 : 0 }}
    >
      <div
        className={`relative flex items-center justify-center rounded-2xl border transition-all duration-500 ${
          isLarge ? 'w-20 h-20 sm:w-24 sm:h-24' : 'w-16 h-16 sm:w-20 sm:h-20'
        } ${
          isActive
            ? 'border-cyber-glow bg-cyber-glow/10 shadow-lg shadow-cyber-glow/30 animate-pulse-glow'
            : isGlowing
              ? 'border-cyber-green bg-cyber-green/10 shadow-lg shadow-cyber-green/30'
              : 'border-cyber-border bg-cyber-card/80'
        }`}
      >
        <Icon
          className={`${
            isLarge ? 'w-8 h-8 sm:w-10 sm:h-10' : 'w-6 h-6 sm:w-8 sm:h-8'
          } ${
            isActive
              ? 'text-cyber-glow'
              : isGlowing
                ? 'text-cyber-green'
                : 'text-cyber-muted'
          }`}
        />

        {isProcessing && (
          <div className="absolute inset-0 rounded-2xl border-2 border-cyber-accent border-t-transparent animate-spin-slow" />
        )}
      </div>

      <span
        className={`text-xs sm:text-sm font-mono font-semibold tracking-wider text-center ${
          isActive ? 'text-cyber-glow' : 'text-cyber-muted'
        }`}
      >
        {label}
      </span>
    </motion.div>
  )
}
