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

export function TravelingPacket({ isAnimating, direction = 'down', type = 'http' }) {
  if (!isAnimating) return null

  const directionMap = {
    down: { x: 0, y: [0, 40, 80] },
    up: { x: 0, y: [80, 40, 0] },
    right: { x: [0, 40, 80], y: 0 },
    left: { x: [80, 40, 0], y: 0 },
  }

  const anim = directionMap[direction] || directionMap.down
  const config = packetTypes[type] || packetTypes.http

  return (
    <motion.div
      className="absolute z-20"
      initial={{ opacity: 0, x: anim.x instanceof Array ? anim.x[0] : anim.x, y: anim.y instanceof Array ? anim.y[0] : anim.y }}
      animate={{
        opacity: [0, 1, 1, 0],
        x: anim.x,
        y: anim.y,
        scale: [0.5, 1, 1, 0.5],
      }}
      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
    >
      <div className={`w-3 h-3 rounded-full ${config.color} shadow-lg ${config.shadow}`} />
    </motion.div>
  )
}

export function AnimatedPacketStream({ count = 5, type = 'http', direction = 'right' }) {
  const positions = Array.from({ length: count }, (_, i) => i * 20)

  return (
    <div className="relative h-8 w-full overflow-hidden">
      {positions.map((pos, i) => (
        <motion.div
          key={i}
          className="absolute top-1/2 -translate-y-1/2"
          initial={{ x: direction === 'right' ? -20 : 100 }}
          animate={{ x: direction === 'right' ? [null, 120] : [null, -20] }}
          transition={{
            duration: 2,
            delay: i * 0.3,
            repeat: Infinity,
            repeatDelay: 0.5,
          }}
        >
          <DataPacket type={type} size="sm" />
        </motion.div>
      ))}
    </div>
  )
}
