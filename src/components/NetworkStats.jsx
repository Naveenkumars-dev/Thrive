import { motion } from 'framer-motion'
import { Package, Route, Clock, AlertTriangle, Activity, Zap, Shield, Server } from 'lucide-react'

const statItems = [
  { key: 'packets', label: 'PACKETS', icon: Package, suffix: '', colorClass: 'text-cyber-glow', bgClass: 'bg-cyber-glow' },
  { key: 'hops', label: 'HOPS', icon: Route, suffix: '', colorClass: 'text-cyber-accent', bgClass: 'bg-cyber-accent' },
  { key: 'latency', label: 'LATENCY', icon: Clock, suffix: ' ms', colorClass: 'text-cyber-green', bgClass: 'bg-cyber-green' },
  { key: 'packetLoss', label: 'PACKET LOSS', icon: AlertTriangle, suffix: '%', colorClass: 'text-cyber-pink', bgClass: 'bg-cyber-pink' },
]

const additionalStats = [
  { key: 'bandwidth', label: 'BANDWIDTH', icon: Zap, value: '1.2 Gbps', colorClass: 'text-cyber-purple' },
  { key: 'throughput', label: 'THROUGHPUT', icon: Activity, value: '850 Mbps', colorClass: 'text-cyber-glow' },
  { key: 'security', label: 'SECURITY', icon: Shield, value: 'ENCRYPTED', colorClass: 'text-cyber-green' },
  { key: 'serverLoad', label: 'SERVER LOAD', icon: Server, value: '23%', colorClass: 'text-cyber-accent' },
]

export default function NetworkStats({ stats }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((item, index) => {
          const Icon = item.icon
          const value = stats[item.key]

          return (
            <motion.div
              key={item.key}
              className="glass-card p-4 text-center relative overflow-hidden card-animate"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className={`absolute top-0 right-0 w-16 h-16 ${item.bgClass}/10 rounded-full blur-2xl`} />
              <Icon className={`w-5 h-5 ${item.colorClass} mx-auto mb-2 relative z-10`} />
              <p className="text-xs text-cyber-muted tracking-wider mb-1 relative z-10">{item.label}</p>
              <p className="text-2xl font-bold font-mono text-white relative z-10">
                {value}
                <span className="text-sm text-cyber-muted">{item.suffix}</span>
              </p>
            </motion.div>
          )
        })}
      </div>

      <div className="glass-card p-6 card-animate">
        <h3 className="text-sm font-bold text-cyber-glow tracking-wider mb-4">REAL-TIME MONITORING</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {additionalStats.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.key}
                className="flex items-center gap-3 p-3 rounded-lg bg-cyber-darker/50 border border-cyber-border/50"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Icon className={`w-4 h-4 ${item.colorClass}`} />
                <div>
                  <p className="text-[10px] text-cyber-muted tracking-wider">{item.label}</p>
                  <p className="text-sm font-mono font-semibold text-white">{item.value}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="glass-card p-4 card-animate">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-cyber-muted tracking-wider">NETWORK STATUS</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyber-green status-dot text-cyber-green" />
            <span className="text-xs font-mono text-cyber-green">OPTIMAL</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2 rounded bg-cyber-darker/30">
            <p className="text-[10px] text-cyber-muted">CONNECTION</p>
            <p className="text-xs font-mono text-cyber-glow">SECURE</p>
          </div>
          <div className="p-2 rounded bg-cyber-darker/30">
            <p className="text-[10px] text-cyber-muted">PROTOCOL</p>
            <p className="text-xs font-mono text-cyber-accent">HTTPS</p>
          </div>
          <div className="p-2 rounded bg-cyber-darker/30">
            <p className="text-[10px] text-cyber-muted">REGION</p>
            <p className="text-xs font-mono text-cyber-green">US-EAST</p>
          </div>
        </div>
      </div>

      <p className="text-xs text-cyber-muted/70 text-center italic">
        Simulation values are generated for educational purposes and do not represent
        your actual network traffic.
      </p>
    </div>
  )
}
