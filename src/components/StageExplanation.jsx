import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp, HelpCircle, Lightbulb, BookOpen } from 'lucide-react'

const stageFacts = {
  create_request: {
    fact: 'The average webpage makes 50+ requests for different resources like images, scripts, and styles.',
    tip: 'Using browser developer tools, you can see all network requests in real-time.',
  },
  create_packets: {
    fact: 'Packets are typically 1,500 bytes (1.5 KB) in size due to Ethernet MTU limitations.',
    tip: 'Larger files are split into thousands of packets traveling independently.',
  },
  router_forward: {
    fact: 'Home routers typically handle speeds up to 1 Gbps for modern fiber connections.',
    tip: 'Router placement affects WiFi coverage throughout your home.',
  },
  firewall_check: {
    fact: 'Firewalls process over 1 million packets per second in enterprise networks.',
    tip: 'Both software and hardware firewalls protect networks at different levels.',
  },
  isp_routing: {
    fact: 'ISPs use fiber optic cables that transmit data at the speed of light (186,000 miles/sec).',
    tip: 'Your internet speed depends on both your plan and network congestion.',
  },
  dns_lookup: {
    fact: 'DNS responses typically take 20-200ms, but caching reduces this to under 10ms.',
    tip: 'Changing DNS servers (like Google 8.8.8.8) can sometimes improve browsing speed.',
  },
  cdn_routing: {
    fact: 'CDNs serve 50% of global internet traffic from edge servers near users.',
    tip: 'CDNs reduce latency by caching content in 200+ locations worldwide.',
  },
  internet_hops: {
    fact: 'Data typically crosses 10-30 routers to reach international destinations.',
    tip: 'Internet routes change dynamically based on traffic and network conditions.',
  },
  load_balance: {
    fact: 'Load balancers can distribute millions of requests per second across server farms.',
    tip: 'Load balancing prevents any single server from becoming overwhelmed.',
  },
  server_receive: {
    fact: 'Modern data centers handle over 100,000 requests per second per server.',
    tip: 'Servers use multiple CPU cores and fast SSDs for rapid request processing.',
  },
  server_process: {
    fact: 'Database queries are often the slowest part of request processing (50-500ms).',
    tip: 'Caching frequently accessed data reduces server load dramatically.',
  },
  response_return: {
    fact: 'Responses often take different paths than requests (asymmetric routing).',
    tip: 'TCP acknowledgments ensure reliable delivery even with packet loss.',
  },
  complete: {
    fact: 'Modern browsers can render pages in under 100ms with HTTP/2 and HTTP/3.',
    tip: 'Browser caching makes subsequent visits to the same site much faster.',
  },
}

export default function StageExplanation({ activeStage, userInput, isComplete }) {
  const [showTechnical, setShowTechnical] = useState(false)
  const [showTips, setShowTips] = useState(false)

  if (isComplete) {
    return (
      <div className="h-full">
        <div className="flex items-center gap-2 mb-4">
          <HelpCircle className="w-5 h-5 text-cyber-green" />
          <h3 className="text-sm font-bold tracking-wider text-cyber-green">
            JOURNEY COMPLETE
          </h3>
        </div>
        <p className="text-lg font-semibold text-white mb-3">DATA DELIVERED ✓</p>
        <p className="text-cyber-muted leading-relaxed mb-4">
          Your request travelled through {12} network hops across 8 infrastructure nodes including
          firewall, ISP, CDN, load balancer, and server. The page loaded successfully with all {8} packets
          received with zero packet loss and {26}ms total latency.
        </p>

        <div className="mt-4 p-4 rounded-lg bg-cyber-green/5 border border-cyber-green/20">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-4 h-4 text-cyber-green" />
            <span className="text-xs font-semibold text-cyber-green">DID YOU KNOW?</span>
          </div>
          <p className="text-xs text-cyber-muted leading-relaxed">
            {stageFacts.complete.fact}
          </p>
        </div>
      </div>
    )
  }

  const stageFact = stageFacts[activeStage?.action]

  return (
    <div className="h-full">
      <div className="flex items-center gap-2 mb-4">
        <HelpCircle className="w-5 h-5 text-cyber-glow" />
        <h3 className="text-sm font-bold tracking-wider text-cyber-glow">
          WHAT IS HAPPENING?
        </h3>
      </div>

      {activeStage?.action === 'create_request' && userInput && (
        <p className="text-sm text-cyber-accent mb-3 font-mono">
          User wants: {userInput || 'Open a website'}
        </p>
      )}

      <div className="mb-4">
        <p className="text-white leading-relaxed mb-2">
          {activeStage?.simpleExplanation}
        </p>
      </div>

      {stageFact && (
        <div className="mb-4 p-3 rounded-lg bg-cyber-accent/5 border border-cyber-accent/20">
          <div className="flex items-center gap-2 mb-1">
            <Lightbulb className="w-4 h-4 text-cyber-accent" />
            <span className="text-xs font-semibold text-cyber-accent">DID YOU KNOW?</span>
          </div>
          <p className="text-xs text-cyber-muted leading-relaxed">
            {stageFact.fact}
          </p>
        </div>
      )}

      <div className="space-y-2">
        <button
          onClick={() => setShowTechnical(!showTechnical)}
          className="flex items-center gap-2 text-sm text-cyber-muted hover:text-cyber-glow transition-colors w-full"
          aria-expanded={showTechnical}
        >
          {showTechnical ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          <BookOpen className="w-4 h-4" />
          Technical Explanation
        </button>

        {stageFact && (
          <button
            onClick={() => setShowTips(!showTips)}
            className="flex items-center gap-2 text-sm text-cyber-muted hover:text-cyber-accent transition-colors w-full"
            aria-expanded={showTips}
          >
            {showTips ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            <Lightbulb className="w-4 h-4" />
            Pro Tip
          </button>
        )}
      </div>

      {showTechnical && (
        <motion.div
          className="mt-3 p-4 rounded-lg bg-cyber-darker/80 border border-cyber-border"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-sm text-cyber-muted leading-relaxed font-mono">
            {activeStage?.technicalExplanation}
          </p>
        </motion.div>
      )}

      {showTips && stageFact && (
        <motion.div
          className="mt-3 p-4 rounded-lg bg-cyber-accent/5 border border-cyber-accent/20"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-sm text-cyber-muted leading-relaxed">
            {stageFact.tip}
          </p>
        </motion.div>
      )}
    </div>
  )
}
