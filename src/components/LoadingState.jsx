import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

export default function LoadingState({ message = 'Initializing network simulation...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <motion.div
        className="relative"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-20 h-20 border-4 border-cyber-border/30 rounded-full" />
        <div className="absolute top-0 left-0 w-20 h-20 border-4 border-cyber-glow/60 rounded-full border-t-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-cyber-glow animate-spin" />
        </div>
      </motion.div>

      <motion.p
        className="mt-8 text-sm font-mono text-cyber-muted tracking-wide"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {message}
      </motion.p>

      <div className="mt-6 flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full bg-cyber-glow"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.5,
              delay: i * 0.2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>
    </div>
  )
}