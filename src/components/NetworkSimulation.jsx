import { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowRight, Search, CheckCircle2, Loader2, Shield, Scale, Globe } from 'lucide-react'
import NetworkNode from './NetworkNode'
import { PacketGroup } from './DataPacket'
import SimulationControls from './SimulationControls'
import StageExplanation from './StageExplanation'
import NetworkStats from './NetworkStats'
import ServerProcessing from './ServerProcessing'
import LoadingState from './LoadingState'
import { NETWORK_NODES, INTERNET_HOP_NODES } from '../data/simulationStages'

function ConnectionLine({ direction = 'horizontal', isActive }) {
  const isVertical = direction === 'vertical'

  return (
    <div
      className={`flex items-center justify-center ${
        isVertical ? 'py-2' : 'px-2 lg:px-4'
      }`}
    >
      {isVertical ? (
        <div className="flex flex-col items-center">
          <div
            className={`w-0.5 h-8 transition-colors duration-500 ${
              isActive ? 'bg-cyber-glow animate-connection-pulse' : 'bg-cyber-border'
            }`}
          />
          <ArrowDown
            className={`w-4 h-4 -mt-1 ${
              isActive ? 'text-cyber-glow' : 'text-cyber-border'
            }`}
          />
        </div>
      ) : (
        <div className="flex items-center">
          <div
            className={`w-8 lg:w-12 h-0.5 transition-colors duration-500 ${
              isActive ? 'bg-cyber-glow animate-connection-pulse' : 'bg-cyber-border'
            }`}
          />
          <ArrowRight
            className={`w-4 h-4 -ml-1 ${
              isActive ? 'text-cyber-glow' : 'text-cyber-border'
            }`}
          />
        </div>
      )}
    </div>
  )
}

function InternetHopVisualization({ isActive }) {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3 py-2">
      {INTERNET_HOP_NODES.map((node, i) => (
        <div key={node.id} className="flex items-center">
          <motion.div
            className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center text-[10px] font-mono ${
              isActive
                ? 'border-cyber-glow bg-cyber-glow/10 text-cyber-glow'
                : 'border-cyber-border bg-cyber-card text-cyber-muted'
            }`}
            animate={isActive ? { scale: [1, 1.1, 1] } : {}}
            transition={{ delay: i * 0.3, duration: 0.5, repeat: isActive ? Infinity : 0, repeatDelay: 1.2 }}
          >
            {i + 1}
          </motion.div>
          {i < INTERNET_HOP_NODES.length - 1 && (
            <div
              className={`w-4 sm:w-6 h-0.5 mx-0.5 ${
                isActive ? 'bg-cyber-glow/50' : 'bg-cyber-border'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  )
}

function DNSLookupAnimation({ isActive }) {
  if (!isActive) return null

  const steps = [
    { label: 'Root DNS', delay: 0 },
    { label: 'TLD Server', delay: 0.5 },
    { label: 'Authoritative', delay: 1.0 },
    { label: 'IP Resolved', delay: 1.5, ip: '93.184.216.34' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center gap-3 px-4 py-3 rounded-lg border border-cyber-accent/30 bg-cyber-accent/5"
    >
      <div className="flex items-center gap-2">
        <Search className="w-4 h-4 text-cyber-accent animate-pulse" />
        <span className="text-xs font-mono text-cyber-muted">DNS Resolution Process</span>
      </div>

      <div className="flex items-center gap-2">
        {steps.map((step, i) => (
          <motion.div
            key={step.label}
            className="flex items-center gap-1"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: step.delay }}
          >
            <div className="w-2 h-2 rounded-full bg-cyber-accent" />
            <span className="text-[10px] font-mono text-cyber-accent">
              {step.label}
            </span>
            {i < steps.length - 1 && (
              <ArrowRight className="w-3 h-3 text-cyber-border" />
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        className="text-xs font-mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="text-cyber-muted">example.com → </span>
        <span className="text-cyber-glow">93.184.216.34</span>
      </motion.div>
    </motion.div>
  )
}

function FirewallAnimation({ isActive }) {
  if (!isActive) return null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex items-center gap-3 px-4 py-2 rounded-lg border border-red-400/30 bg-red-400/5"
    >
      <Shield className="w-4 h-4 text-red-400 animate-pulse" />
      <div className="text-xs font-mono">
        <span className="text-cyber-muted">Security Check: </span>
        <motion.span
          className="text-green-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          ✓ ALLOWED
        </motion.span>
      </div>
    </motion.div>
  )
}

function CDNAnimation({ isActive }) {
  if (!isActive) return null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex items-center gap-3 px-4 py-2 rounded-lg border border-cyber-glow/30 bg-cyber-glow/5"
    >
      <Globe className="w-4 h-4 text-cyber-glow animate-pulse" />
      <div className="text-xs font-mono">
        <span className="text-cyber-muted">CDN Edge: </span>
        <motion.span
          className="text-cyber-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Cache HIT
        </motion.span>
      </div>
    </motion.div>
  )
}

function LoadBalancerAnimation({ isActive }) {
  if (!isActive) return null

  const servers = ['Server 1', 'Server 2', 'Server 3']

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center gap-3 px-4 py-3 rounded-lg border border-cyber-accent/30 bg-cyber-accent/5"
    >
      <div className="flex items-center gap-2">
        <Scale className="w-4 h-4 text-cyber-accent animate-pulse" />
        <span className="text-xs font-mono text-cyber-muted">Load Distribution</span>
      </div>

      <div className="flex items-center gap-2">
        {servers.map((server, i) => (
          <motion.div
            key={server}
            className="flex items-center gap-1"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2 }}
          >
            <div className="w-2 h-2 rounded-full bg-cyber-accent" />
            <span className="text-[10px] font-mono text-cyber-accent">{server}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="text-xs font-mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <span className="text-cyber-muted">Routing to: </span>
        <span className="text-cyber-glow">Server 2</span>
      </motion.div>
    </motion.div>
  )
}

function getActiveNodeIndex(action) {
  const map = {
    create_request: 0,
    create_packets: 0,
    router_forward: 1,
    firewall_check: 2,
    isp_routing: 3,
    dns_lookup: 3,
    cdn_routing: 4,
    internet_hops: 5,
    load_balance: 6,
    server_receive: 7,
    server_process: 7,
    response_return: 3,
    complete: 0,
  }
  return map[action] ?? -1
}

function getPacketDirection(action) {
  if (action === 'response_return') return 'backward'
  if (action === 'complete') return 'none'
  return 'forward'
}

export default function NetworkSimulation({ simulation }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  const {
    activeStage,
    currentStage,
    isRunning,
    isPaused,
    isComplete,
    hasStarted,
    speed,
    userInput,
    stats,
    progress,
    totalStages,
    setUserInput,
    setSpeed,
    start,
    pause,
    resume,
    reset,
    stepForward,
    stepBackward,
  } = simulation

  const activeNodeIndex = useMemo(
    () => getActiveNodeIndex(activeStage?.action),
    [activeStage?.action]
  )

  const packetDirection = useMemo(
    () => getPacketDirection(activeStage?.action),
    [activeStage?.action]
  )

  const showPackets = hasStarted && !isComplete && activeStage?.action !== 'create_request'
  const showDNS = activeStage?.action === 'dns_lookup'
  const showInternetHops = activeStage?.action === 'internet_hops'
  const showProcessing = activeStage?.action === 'server_process'
  const showFirewall = activeStage?.action === 'firewall_check'
  const showLoadBalancer = activeStage?.action === 'load_balance'
  const showCDN = activeStage?.action === 'cdn_routing'
  const showComplete = isComplete

  const handleStartJourney = () => {
    if (!userInput.trim()) {
      setUserInput('Open a website')
    }
    start()
  }

  return (
    <section id="simulation" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.08)_0%,transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Your Data Is <span className="gradient-text">Travelling</span>
          </motion.h2>
          <motion.p
            className="text-lg text-cyber-muted max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Enter an action and watch the simulated journey of your data through the network infrastructure.
          </motion.p>
        </div>

        <div className="glass-card p-6 sm:p-8 mb-8 card-animate animate-fade-in">
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="What do you want to do? e.g. Open a website"
              className="flex-1 px-4 py-3 bg-cyber-darker border border-cyber-border rounded-xl text-white placeholder:text-cyber-muted/50 focus:outline-none focus:border-cyber-glow/50 focus:ring-2 focus:ring-cyber-glow/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isRunning && !isPaused}
              aria-label="Enter your action"
            />
            <button
              onClick={handleStartJourney}
              disabled={isRunning && !isPaused}
              className="px-8 py-3 bg-cyber-glow text-cyber-darker font-bold rounded-xl hover:bg-sky-300 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap btn-animate shadow-lg shadow-cyber-glow/25 hover:shadow-cyber-glow/40"
            >
              START JOURNEY
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="glass-card p-6 sm:p-8 min-h-[400px] flex flex-col justify-center card-animate animate-slide-up stagger-1">
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <LoadingState message="Preparing network visualization..." />
                  ) : showComplete ? (
                    <motion.div
                      key="complete"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="text-center py-8"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                      >
                        <CheckCircle2 className="w-16 h-16 text-cyber-green mx-auto mb-4" />
                      </motion.div>
                      <motion.h3
                        className="text-2xl font-bold text-cyber-green mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        DATA DELIVERED ✓
                      </motion.h3>
                      <motion.div
                        className="grid grid-cols-2 gap-4 max-w-sm mx-auto text-left"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <div className="text-sm">
                          <span className="text-cyber-muted">Total packets:</span>
                          <span className="text-white font-mono ml-2">8</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-cyber-muted">Latency:</span>
                          <span className="text-white font-mono ml-2">26 ms</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-cyber-muted">Network hops:</span>
                          <span className="text-white font-mono ml-2">12</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-cyber-muted">Packet loss:</span>
                          <span className="text-white font-mono ml-2">0%</span>
                        </div>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="visualization"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Desktop horizontal layout */}
                      <div className="hidden md:flex items-center justify-center flex-wrap gap-y-4">
                        {NETWORK_NODES.map((node, index) => (
                          <motion.div
                            key={node.id}
                            className="flex items-center"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <div className="relative flex flex-col items-center">
                              <NetworkNode
                                label={node.label}
                                icon={node.icon}
                                isActive={activeNodeIndex === index && hasStarted}
                                isGlowing={activeStage?.action === 'server_receive' && index === 7}
                                isProcessing={showProcessing && index === 7}
                              />

                              {showPackets && activeNodeIndex === index && (
                                <motion.div
                                  className="absolute -bottom-6"
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                >
                                  <PacketGroup
                                    count={Math.min(stats.packets, 8)}
                                    direction={packetDirection}
                                    packetType={activeStage?.action === 'dns_lookup' ? 'dns' : 'http'}
                                  />
                                </motion.div>
                              )}
                            </div>

                            {index < NETWORK_NODES.length - 1 && (
                              <ConnectionLine
                                direction="horizontal"
                                isActive={
                                  hasStarted &&
                                  activeNodeIndex >= index &&
                                  packetDirection === 'forward'
                                }
                              />
                            )}
                          </motion.div>
                        ))}
                      </div>

                      {/* Mobile vertical layout */}
                      <div className="flex md:hidden flex-col items-center">
                        {NETWORK_NODES.map((node, index) => (
                          <motion.div
                            key={node.id}
                            className="flex flex-col items-center"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <div className="relative flex flex-col items-center">
                              <NetworkNode
                                label={node.label}
                                icon={node.icon}
                                isActive={activeNodeIndex === index && hasStarted}
                                isGlowing={activeStage?.action === 'server_receive' && index === 7}
                                isProcessing={showProcessing && index === 7}
                              />

                              {showPackets && activeNodeIndex === index && (
                                <motion.div
                                  className="absolute -right-8 top-1/2 -translate-y-1/2"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                >
                                  <PacketGroup
                                    count={Math.min(stats.packets, 8)}
                                    direction={packetDirection}
                                    packetType={activeStage?.action === 'dns_lookup' ? 'dns' : 'http'}
                                  />
                                </motion.div>
                              )}
                            </div>

                            {index < NETWORK_NODES.length - 1 && (
                              <ConnectionLine
                                direction="vertical"
                                isActive={
                                  hasStarted &&
                                  activeNodeIndex >= index &&
                                  packetDirection === 'forward'
                                }
                              />
                            )}
                          </motion.div>
                        ))}
                      </div>

                      <div className="mt-8 flex flex-col items-center gap-4">
                        <AnimatePresence>
                          {showDNS && <DNSLookupAnimation isActive={showDNS} />}
                          {showFirewall && <FirewallAnimation isActive={showFirewall} />}
                          {showCDN && <CDNAnimation isActive={showCDN} />}
                          {showLoadBalancer && <LoadBalancerAnimation isActive={showLoadBalancer} />}
                        </AnimatePresence>

                        {showInternetHops && (
                          <div className="text-center">
                            <InternetHopVisualization isActive={showInternetHops} />
                            <div className="flex gap-6 mt-3 text-sm font-mono">
                              <span className="text-cyber-muted">
                                Hops: <span className="text-cyber-glow">12</span>
                              </span>
                              <span className="text-cyber-muted">
                                Latency: <span className="text-cyber-glow">26 ms</span>
                              </span>
                            </div>
                          </div>
                        )}

                        {showProcessing && <ServerProcessing isActive={showProcessing} />}

                        {activeStage?.action === 'response_return' && hasStarted && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center"
                          >
                            <p className="text-sm text-cyber-green font-mono mb-2">
                              Response Journey
                            </p>
                            <p className="text-xs text-cyber-muted font-mono">
                              SERVER → LOAD BALANCER → INTERNET → CDN → ISP → FIREWALL → ROUTER → USER
                            </p>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-6">
                <SimulationControls
                  isRunning={isRunning}
                  isPaused={isPaused}
                  isComplete={isComplete}
                  hasStarted={hasStarted}
                  speed={speed}
                  progress={progress}
                  currentStage={currentStage}
                  totalStages={totalStages}
                  stageName={activeStage?.displayName}
                  onStart={handleStartJourney}
                  onPause={pause}
                  onResume={resume}
                  onReset={reset}
                  onSpeedChange={setSpeed}
                  onStepForward={stepForward}
                  onStepBackward={stepBackward}
                />
              </div>
            </div>

            <div>
              <div className="glass-card p-6 h-full card-animate animate-slide-up stagger-2">
                <StageExplanation
                  activeStage={activeStage}
                  userInput={userInput}
                  isComplete={isComplete}
                />
              </div>
            </div>
          </div>
        </div>

        <NetworkStats stats={stats} />
      </div>
    </section>
  )
}
