import { Play, Pause, RotateCcw, SkipForward, FastForward, Rewind } from 'lucide-react'

const SPEEDS = [
  { value: 0.25, label: '0.25x' },
  { value: 0.5, label: '0.5x' },
  { value: 1, label: '1x' },
  { value: 2, label: '2x' },
  { value: 4, label: '4x' },
]

export default function SimulationControls({
  isRunning,
  isPaused,
  isComplete,
  hasStarted,
  speed,
  progress,
  currentStage,
  totalStages,
  stageName,
  onStart,
  onPause,
  onResume,
  onReset,
  onSpeedChange,
  onStepForward,
  onStepBackward,
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-mono text-cyber-glow font-semibold">
          Stage {hasStarted ? currentStage + 1 : 0} of {totalStages}
          {stageName && hasStarted && (
            <span className="text-cyber-muted font-normal"> — {stageName}</span>
          )}
        </span>
        <span className="text-cyber-muted font-mono">{Math.round(progress)}%</span>
      </div>

      <div className="w-full h-2 bg-cyber-darker rounded-full overflow-hidden border border-cyber-border">
        <div
          className="h-full bg-gradient-to-r from-cyber-glow to-cyber-accent rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {!isRunning && !isComplete && (
          <button
            onClick={onStart}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-cyber-glow text-cyber-darker font-semibold rounded-lg hover:bg-sky-300 transition-colors"
            aria-label="Start simulation"
          >
            <Play className="w-4 h-4" />
            Start
          </button>
        )}

        {isRunning && !isPaused && (
          <button
            onClick={onPause}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 font-semibold rounded-lg hover:bg-amber-500/30 transition-colors"
            aria-label="Pause simulation"
          >
            <Pause className="w-4 h-4" />
            Pause
          </button>
        )}

        {isRunning && isPaused && (
          <button
            onClick={onResume}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-cyber-green/20 text-cyber-green border border-cyber-green/30 font-semibold rounded-lg hover:bg-cyber-green/30 transition-colors"
            aria-label="Resume simulation"
          >
            <SkipForward className="w-4 h-4" />
            Resume
          </button>
        )}

        {hasStarted && !isRunning && (
          <>
            <button
              onClick={onStepBackward}
              disabled={currentStage <= 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-cyber-border text-cyber-muted font-semibold rounded-lg hover:border-cyber-glow/30 hover:text-cyber-glow transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Step backward"
            >
              <Rewind className="w-4 h-4" />
              Back
            </button>

            <button
              onClick={onStepForward}
              disabled={currentStage >= totalStages - 1}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-cyber-border text-cyber-muted font-semibold rounded-lg hover:border-cyber-glow/30 hover:text-cyber-glow transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Step forward"
            >
              <FastForward className="w-4 h-4" />
              Next
            </button>
          </>
        )}

        {(hasStarted || isComplete) && (
          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-cyber-border text-cyber-muted font-semibold rounded-lg hover:border-cyber-glow/30 hover:text-cyber-glow transition-colors"
            aria-label="Reset simulation"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        )}

        <div className="flex items-center gap-1 ml-auto">
          <span className="text-xs text-cyber-muted mr-2">Speed:</span>
          {SPEEDS.map((s) => (
            <button
              key={s.value}
              onClick={() => onSpeedChange(s.value)}
              className={`px-2 py-1.5 text-xs font-mono rounded-md transition-colors ${
                speed === s.value
                  ? 'bg-cyber-glow/20 text-cyber-glow border border-cyber-glow/30'
                  : 'text-cyber-muted hover:text-cyber-glow border border-transparent'
              }`}
              aria-label={`Set speed to ${s.label}`}
              aria-pressed={speed === s.value}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
