import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

export default function LoadingState({ message = 'Initializing network simulation...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <motion.div
        className="relative"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-16 h-16 border-4 border-cyber-border rounded-full" />
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-cyber-glow rounded-full border-t-transparent" />
      </motion.div>

      <motion.p
        className="mt-6 text-sm font-mono text-cyber-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {message}
      </motion.p>

      <div className="mt-4 flex gap-1">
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