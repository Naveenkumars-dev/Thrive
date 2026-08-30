import { motion } from 'framer-motion'
import { Database, Cpu, HardDrive, CheckCircle2 } from 'lucide-react'

const processingStages = [
  { id: 'parse', label: 'Parse Request', icon: Cpu, duration: 0.6 },
  { id: 'database', label: 'Query Database', icon: Database, duration: 0.8 },
  { id: 'process', label: 'Process Data', icon: HardDrive, duration: 0.7 },
  { id: 'respond', label: 'Generate Response', icon: CheckCircle2, duration: 0.5 },
]

export default function ServerProcessing({ isActive }) {
  if (!isActive) return null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center gap-4 px-6 py-4 rounded-lg border border-cyber-green/30 bg-cyber-green/5"
    >
      <div className="text-xs font-mono text-cyber-green tracking-wider">
        SERVER PROCESSING STAGES
      </div>

      <div className="flex items-center gap-3">
        {processingStages.map((stage, index) => {
          const Icon = stage.icon
          return (
            <motion.div
              key={stage.id}
              className="flex flex-col items-center gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.4 }}
            >
              <motion.div
                className="relative flex items-center justify-center w-10 h-10 rounded-lg border border-cyber-border bg-cyber-darker"
                animate={{
                  borderColor: [
                    'rgba(56, 189, 248, 0.15)',
                    'rgba(52, 211, 153, 0.5)',
                    'rgba(56, 189, 248, 0.15)',
                  ],
                }}
                transition={{
                  duration: stage.duration,
                  delay: index * 0.4,
                  repeat: Infinity,
                }}
              >
                <Icon className="w-5 h-5 text-cyber-muted" />
              </motion.div>

              <span className="text-[10px] font-mono text-cyber-muted text-center max-w-[60px]">
                {stage.label}
              </span>

              {index < processingStages.length - 1 && (
                <motion.div
                  className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-0.5 bg-cyber-border"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: (index + 1) * 0.4 }}
                />
              )}
            </motion.div>
          )
        })}
      </div>

      <motion.div
        className="text-xs font-mono text-cyber-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        Processing time: <span className="text-cyber-green">~45ms</span>
      </motion.div>
    </motion.div>
  )
}