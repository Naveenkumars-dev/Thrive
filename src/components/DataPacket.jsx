import { motion } from 'framer-motion'

const packetTypes = {
  http: { color: 'bg-cyber-glow', shadow: 'shadow-cyber-glow/60', label: 'H' },
  dns: { color: 'bg-cyber-accent', shadow: 'shadow-cyber-accent/60', label: 'D' },
  tcp: { color: 'bg-cyber-green', shadow: 'shadow-cyber-green/60', label: 'T' },
  data: { color: 'bg-purple-400', shadow: 'shadow-purple-400/60', label: 'D' },
}

export default function DataPacket({ delay = 0, type = 'http', size = 'sm', showLabel = false }) {
  const config = packetTypes[type] || packetTypes.http

  const sizes = {
    sm: 'w-2.5 h-2.5',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  }

  return (
    <motion.div
      className={`relative rounded-full ${sizes[size]} ${config.color} ${config.shadow} shadow-lg`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 1, 0],
        scale: [0.5, 1, 1, 0.5],
        y: [0, -5, 0],
      }}
      transition={{
        duration: 1.2,
        delay,
        repeat: Infinity,
        repeatDelay: 0.3,
      }}
    >
      {showLabel && (
        <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-white">
          {config.label}
        </span>
      )}
    </motion.div>
  )
}

export function PacketGroup({ count = 8, direction = 'forward', packetType = 'http' }) {
  const colors = {
    forward: 'http',
    backward: 'tcp',
    dns: 'dns',
  }

  const type = colors[direction] || packetType

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <DataPacket
          key={i}
          delay={i * 0.15}
          type={type}
          size="sm"
          showLabel={count <= 4}
        />
      ))}
    </div>
  )
}

