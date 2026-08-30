import { motion } from 'framer-motion'
import { Eye, EyeOff, Cpu, Radio, Monitor } from 'lucide-react'

const cards = [
  {
    title: 'INVISIBLE',
    description: 'Data packets travel silently through cables and air — completely hidden from view.',
    icon: EyeOff,
    color: 'text-cyber-muted',
    border: 'border-cyber-border',
  },
  {
    title: 'PROCESSED',
    description: 'Routing decisions happen in milliseconds as routers determine the optimal path.',
    icon: Cpu,
    color: 'text-cyber-accent',
    border: 'border-cyber-accent/30',
  },
  {
    title: 'TRAVELING',
    description: 'Network hops carry your data across continents through interconnected infrastructure.',
    icon: Radio,
    color: 'text-cyber-glow',
    border: 'border-cyber-glow/30',
  },
  {
    title: 'VISIBLE',
    description: 'Interactive simulation makes the entire journey tangible and understandable.',
    icon: Monitor,
    color: 'text-cyber-green',
    border: 'border-cyber-green/30',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' },
  }),
}

export default function InvisibleToVisible() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-glow/30 text-cyber-glow text-xs mb-4">
            <Eye className="w-3 h-3" />
            Core Concept
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Invisible → Visible
          </h2>
          <p className="text-cyber-muted max-w-2xl mx-auto">
            Every click triggers a hidden chain of events. This simulation makes that chain
            visible, step by step.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon
            return (
              <div key={card.title} className="relative">
                <motion.div
                  custom={index}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  className={`glass-card p-6 h-full ${card.border} hover:scale-105 transition-transform duration-300`}
                >
                  <Icon className={`w-8 h-8 ${card.color} mb-4`} />
                  <h3 className={`text-lg font-bold tracking-wider mb-3 ${card.color}`}>
                    {card.title}
                  </h3>
                  <p className="text-sm text-cyber-muted leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>

                {index < cards.length - 1 && (
                  <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-cyber-border">
                    <span className="text-xl">→</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
