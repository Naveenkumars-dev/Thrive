import { useState, useCallback, useRef, useEffect } from 'react'
import {
  SIMULATION_STAGES,
  TOTAL_STAGES,
  DEFAULT_STATS,
  FINAL_STATS,
} from '../data/simulationStages'

export function useSimulation() {
  const [currentStage, setCurrentStage] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [userInput, setUserInput] = useState('')
  const [stats, setStats] = useState({ ...DEFAULT_STATS })
  const [hasStarted, setHasStarted] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const timerRef = useRef(null)
  const stageIndexRef = useRef(0)
  const pausedRef = useRef(false)
  const speedRef = useRef(1)
  const stageStartRef = useRef(0)
  const remainingRef = useRef(0)
  const scheduleStageRef = useRef(null)

  useEffect(() => {
    speedRef.current = speed
  }, [speed])

  useEffect(() => {
    pausedRef.current = isPaused
  }, [isPaused])

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const updateStatsForStage = useCallback((stageIndex) => {
    const stage = SIMULATION_STAGES[stageIndex]
    if (!stage) return
    setStats({
      packets: stage.packetCount,
      hops: stage.hops,
      latency: stage.latency,
      packetLoss: 0,
    })
  }, [])

  const scheduleStage = useCallback((stageIndex) => {
    clearTimer()
    const duration = SIMULATION_STAGES[stageIndex].duration / speedRef.current
    stageStartRef.current = Date.now()
    remainingRef.current = duration

    timerRef.current = setTimeout(() => {
      if (pausedRef.current) return

      const nextIndex = stageIndexRef.current + 1

      if (nextIndex >= TOTAL_STAGES) {
        setIsRunning(false)
        setIsComplete(true)
        setStats({ ...FINAL_STATS })
        clearTimer()
        return
      }

      stageIndexRef.current = nextIndex
      setCurrentStage(nextIndex)
      updateStatsForStage(nextIndex)
      scheduleStageRef.current(nextIndex)
    }, duration)
  }, [clearTimer, updateStatsForStage])

  useEffect(() => {
    scheduleStageRef.current = scheduleStage
  }, [scheduleStage])

  const start = useCallback(() => {
    clearTimer()
    stageIndexRef.current = 0
    setCurrentStage(0)
    setIsRunning(true)
    setIsPaused(false)
    setIsComplete(false)
    setHasStarted(true)
    updateStatsForStage(0)
    scheduleStage(0)
  }, [clearTimer, updateStatsForStage, scheduleStage])

  const pause = useCallback(() => {
    if (!isRunning || isPaused) return
    setIsPaused(true)
    const elapsed = Date.now() - stageStartRef.current
    remainingRef.current = Math.max(remainingRef.current - elapsed, 100)
    clearTimer()
  }, [isRunning, isPaused, clearTimer])

  const resume = useCallback(() => {
    if (!isRunning || !isPaused) return
    setIsPaused(false)
    stageStartRef.current = Date.now()

    timerRef.current = setTimeout(() => {
      if (pausedRef.current) return

      const nextIndex = stageIndexRef.current + 1

      if (nextIndex >= TOTAL_STAGES) {
        setIsRunning(false)
        setIsComplete(true)
        setStats({ ...FINAL_STATS })
        clearTimer()
        return
      }

      stageIndexRef.current = nextIndex
      setCurrentStage(nextIndex)
      updateStatsForStage(nextIndex)
      scheduleStage(nextIndex)
    }, remainingRef.current)
  }, [isRunning, isPaused, clearTimer, updateStatsForStage, scheduleStage])

  const reset = useCallback(() => {
    clearTimer()
    stageIndexRef.current = 0
    setCurrentStage(0)
    setIsRunning(false)
    setIsPaused(false)
    setIsComplete(false)
    setHasStarted(false)
    setStats({ ...DEFAULT_STATS })
  }, [clearTimer])

  const stepForward = useCallback(() => {
    if (stageIndexRef.current >= TOTAL_STAGES - 1) return

    clearTimer()
    setIsRunning(false)
    setIsPaused(false)
    setHasStarted(true)

    const nextIndex = stageIndexRef.current + 1
    stageIndexRef.current = nextIndex
    setCurrentStage(nextIndex)
    updateStatsForStage(nextIndex)

    if (nextIndex >= TOTAL_STAGES - 1) {
      setIsComplete(true)
      setStats({ ...FINAL_STATS })
    }
  }, [clearTimer, updateStatsForStage])

  const stepBackward = useCallback(() => {
    if (stageIndexRef.current <= 0) return

    clearTimer()
    setIsRunning(false)
    setIsPaused(false)
    setHasStarted(true)
    setIsComplete(false)

    const prevIndex = stageIndexRef.current - 1
    stageIndexRef.current = prevIndex
    setCurrentStage(prevIndex)
    updateStatsForStage(prevIndex)
  }, [clearTimer, updateStatsForStage])

  useEffect(() => {
    return () => clearTimer()
  }, [clearTimer])

  const progress = isComplete
    ? 100
    : hasStarted
      ? ((currentStage + 1) / TOTAL_STAGES) * 100
      : 0

  const activeStage = SIMULATION_STAGES[currentStage] || SIMULATION_STAGES[0]

  return {
    currentStage,
    activeStage,
    isRunning,
    isPaused,
    isComplete,
    hasStarted,
    speed,
    userInput,
    stats,
    progress,
    totalStages: TOTAL_STAGES,
    setUserInput,
    setSpeed,
    start,
    pause,
    resume,
    reset,
    stepForward,
    stepBackward,
  }
}
