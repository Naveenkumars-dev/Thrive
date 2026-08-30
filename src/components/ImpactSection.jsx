import { motion } from 'framer-motion'
import { Zap, Clock, AlertTriangle, ArrowLeftRight, Cloud, MessageSquare } from 'lucide-react'

const impacts = [
  {
    icon: Zap,
    title: 'Internet Speed',
    description: 'Understanding packet flow explains why some connections feel faster than others.',
  },
  {
    icon: Clock,
    title: 'Latency',
    description: 'Each hop adds delay. Knowing this helps you diagnose slow applications.',
  },
  {
    icon: AlertTriangle,
    title: 'Network Failures',
    description: 'When something breaks, knowing the path helps pinpoint where the failure occurred.',
  },
  {
    icon: ArrowLeftRight,
    title: 'Data Movement',
    description: 'Your data doesn\'t teleport — it travels physically through infrastructure worldwide.',
  },
  {
    icon: Cloud,
    title: 'Cloud Computing',
    description: 'Every cloud service request follows this same journey from your device to remote servers.',
  },
  {
    icon: MessageSquare,
    title: 'Digital Communication',
    description: 'Messages, video calls, and file sharing all rely on this invisible packet journey.',
  },
]

export default function ImpactSection() {
  return (
    <section id="impact" className="py-20 sm:py-28 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.04)_0%,transparent_60%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Why Should We Care?
          </h2>
          <p className="text-cyber-muted max-w-2xl mx-auto">
            Understanding invisible systems empowers you to make sense of the digital world
            around you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {impacts.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass-card p-6 hover:border-cyber-glow/30 transition-colors duration-300"
              >
                <Icon className="w-6 h-6 text-cyber-glow mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-cyber-muted leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
