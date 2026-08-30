import { Wifi, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-cyber-border py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Wifi className="w-5 h-5 text-cyber-glow" />
            <span className="font-bold tracking-wider text-white">
              INVISIBLE<span className="text-cyber-glow">NET</span>
            </span>
          </div>

          <p className="text-sm text-cyber-muted text-center">
            An educational network simulation for the Prompt Engineering competition.
          </p>

          <div className="flex items-center gap-1 text-sm text-cyber-muted">
            Built with <Heart className="w-4 h-4 text-red-400 mx-1" /> using React + Vite
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-cyber-border text-center">
          <p className="text-xs text-cyber-muted/60">
            All network data displayed is simulated for educational purposes.
            No real network traffic is monitored or captured.
          </p>
        </div>
      </div>
    </footer>
  )
}
