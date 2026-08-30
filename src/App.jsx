import Navbar from './components/Navbar'
import Hero from './components/Hero'
import NetworkSimulation from './components/NetworkSimulation'
import InvisibleToVisible from './components/InvisibleToVisible'
import PromptEngineering from './components/PromptEngineering'
import ImpactSection from './components/ImpactSection'
import Footer from './components/Footer'
import { useSimulation } from './hooks/useSimulation'

export default function App() {
  const simulation = useSimulation()

  return (
    <div className="min-h-screen bg-cyber-dark text-cyber-text">
      <Navbar />
      <Hero />
      <NetworkSimulation simulation={simulation} />
      <InvisibleToVisible />
      <PromptEngineering />
      <ImpactSection />
      <Footer />
    </div>
  )
}
