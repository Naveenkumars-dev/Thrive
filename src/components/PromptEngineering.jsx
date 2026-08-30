import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, ArrowRight, Sparkles, Code, Zap } from 'lucide-react'

const v1Problems = [
  'Too general - no specific context',
  'No structure for parsing',
  'Difficult to visualize programmatically',
  "Doesn't specify the target audience",
  "Doesn't provide data required for animation",
  'Missing timing and sequence information',
]

const v2Benefits = [
  "Defines the AI's role and expertise",
  'Defines the specific task clearly',
  'Defines the key stages of the journey',
  'Defines the expected information format',
  'Makes the output easier to parse and visualize',
  'Still lacks specific data for animations',
]

const v3Benefits = [
  'Adds quantitative data (packet count, latency)',
  'Includes network topology information',
  'Provides timing for each stage',
  'Specifies node transitions and destinations',
  'Enables real-time statistics display',
  'Supports interactive control systems',
]

const structuredFields = [
  'stage',
  'node',
  'action',
  'simple explanation',
  'technical explanation',
  'packet count',
  'latency',
  'hops',
  'next destination',
  'duration',
]

const timelineVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
}

export default function PromptEngineering() {
  return (
    <section id="prompt-engineering" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(129,140,248,0.08)_0%,transparent_50%)]" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyber-accent/30 text-cyber-accent text-sm mb-6"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles className="w-4 h-4" />
            Prompt Engineering
          </motion.div>
          <motion.h2
            className="text-4xl sm:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Behind the <span className="gradient-text">Prompt</span>
          </motion.h2>
          <motion.p
            className="text-lg text-cyber-muted max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            See how iterative prompt engineering transformed a vague question into
            structured data that powers this visualization.
          </motion.p>
        </div>

        <motion.div
          className="relative space-y-12"
          variants={timelineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-400 via-amber-400 to-cyber-green hidden sm:block" />

          {/* Prompt V1 */}
          <motion.div variants={itemVariants} className="relative sm:pl-20">
            <div className="absolute left-4 sm:left-6 w-4 h-4 rounded-full bg-red-400 border-2 border-cyber-dark hidden sm:block" />
            <div className="glass-card p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-red-400 tracking-wider">PROMPT V1</span>
                <span className="text-xs text-cyber-muted">Initial attempt</span>
              </div>
              <div className="mt-4 p-4 rounded-lg bg-cyber-darker border border-cyber-border font-mono text-sm text-cyber-muted">
                &ldquo;Explain how internet data travels.&rdquo;
              </div>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-red-400 mb-3">
                  <AlertCircle className="w-4 h-4" />
                  Problems with V1
                </h4>
                <ul className="space-y-2">
                  {v1Problems.map((problem) => (
                    <li key={problem} className="flex items-start gap-2 text-sm text-cyber-muted">
                      <span className="text-red-400 mt-1">×</span>
                      {problem}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Prompt V2 */}
          <motion.div variants={itemVariants} className="relative sm:pl-20">
            <div className="absolute left-4 sm:left-6 w-4 h-4 rounded-full bg-amber-400 border-2 border-cyber-dark hidden sm:block" />
            <div className="glass-card p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-amber-400 tracking-wider">PROMPT V2</span>
                <span className="text-xs text-cyber-muted">First improvement</span>
              </div>
              <div className="mt-4 p-4 rounded-lg bg-cyber-darker border border-cyber-border font-mono text-sm text-cyber-muted leading-relaxed">
                &ldquo;You are a network visualization assistant. Explain how a user&apos;s request
                travels from their device to a destination server and back. Divide the journey
                into packet creation, DNS lookup, routing, transmission, server processing, and
                response. For each stage, provide a simple explanation and technical
                explanation.&rdquo;
              </div>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-amber-400 mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                  Improvements in V2
                </h4>
                <ul className="space-y-2">
                  {v2Benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm text-cyber-muted">
                      <span className="text-amber-400 mt-1">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Prompt V3 */}
          <motion.div variants={itemVariants} className="relative sm:pl-20">
            <div className="absolute left-4 sm:left-6 w-4 h-4 rounded-full bg-cyber-accent border-2 border-cyber-dark hidden sm:block" />
            <div className="glass-card p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-cyber-accent tracking-wider">PROMPT V3</span>
                <span className="text-xs text-cyber-muted">Adding quantitative data</span>
              </div>
              <div className="mt-4 p-4 rounded-lg bg-cyber-darker border border-cyber-border font-mono text-sm text-cyber-muted leading-relaxed">
                &ldquo;Create a structured JSON response for network visualization. For each stage:
                1) Stage name and identifier, 2) Network node involved, 3) Action type for animation,
                4) Simple explanation for beginners, 5) Technical explanation for advanced users,
                6) Packet count for statistics, 7) Latency in milliseconds, 8) Number of network hops,
                9) Next destination in the journey, 10) Duration for stage timing.&rdquo;
              </div>

              <div className="mt-6">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-cyber-accent mb-3">
                  <Zap className="w-4 h-4" />
                  Breakthrough in V3
                </h4>
                <ul className="space-y-2">
                  {v3Benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm text-cyber-muted">
                      <span className="text-cyber-accent mt-1">★</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Final Prompt */}
          <motion.div variants={itemVariants} className="relative sm:pl-20">
            <div className="absolute left-4 sm:left-6 w-4 h-4 rounded-full bg-cyber-green border-2 border-cyber-dark hidden sm:block" />
            <div className="glass-card p-6 sm:p-8 border-cyber-green/20">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-cyber-green tracking-wider">FINAL PROMPT</span>
                <span className="text-xs text-cyber-green">Production-ready</span>
              </div>
              <p className="mt-4 text-cyber-muted text-sm leading-relaxed">
                The final prompt combines role definition, task specification, structured output format,
                and quantitative data requirements to generate a complete data structure for the visualization.
              </p>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2">
                {structuredFields.map((field) => (
                  <div
                    key={field}
                    className="px-2 py-2 rounded-lg bg-cyber-darker border border-cyber-green/20 text-[10px] font-mono text-cyber-green text-center"
                  >
                    {field}
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-lg bg-cyber-green/5 border border-cyber-green/20">
                <div className="flex items-start gap-3">
                  <Code className="w-5 h-5 text-cyber-green mt-0.5" />
                  <div>
                    <p className="text-sm text-cyber-muted leading-relaxed mb-2">
                      <ArrowRight className="w-4 h-4 inline text-cyber-green mr-1" />
                      <span className="text-cyber-green font-semibold">Structured prompting</span> enables
                      AI-generated information to become <span className="text-cyber-green font-semibold">programmatically usable</span>.
                    </p>
                    <p className="text-sm text-cyber-muted leading-relaxed">
                      Each field maps directly to: animation states, node highlights, real-time statistics,
                      explanation panels, and user controls — turning invisible network concepts into visible,
                      interactive educational experiences.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
