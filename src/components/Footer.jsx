import { motion } from 'framer-motion'
import { Wifi, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-cyber-border bg-cyber-darker/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-between gap-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <Wifi className="w-5 h-5 text-cyber-glow" />
              <span className="font-bold tracking-wider text-white">
                INVISIBLE<span className="gradient-text">NET</span>
              </span>
            </div>

            <div className="flex items-center gap-1 text-sm text-cyber-muted">
              Built with <Heart className="w-4 h-4 text-red-400 mx-1" /> using React + Vite
            </div>
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-sm text-cyber-muted">
              An educational network simulation making the invisible visible.
            </p>
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-sm text-cyber-muted">
              Every click creates an invisible journey.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="pt-8 border-t border-cyber-border text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-xs text-cyber-muted/60">
            All network data displayed is simulated for educational purposes.
            No real network traffic is monitored or captured.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
