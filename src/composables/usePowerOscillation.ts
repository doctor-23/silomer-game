import { onBeforeUnmount, ref } from 'vue'

export type RandomFn = () => number

export type PowerMode = 'random' | 'linear'

type Options = {
  mode?: PowerMode
  minSpeedPerSecond?: number
  maxSpeedPerSecond?: number
  random?: RandomFn
}

export function usePowerOscillation(options: Options = {}) {
  const mode: PowerMode =
    options.mode ?? (import.meta.env.VITE_POWER_MODE === 'linear' ? 'linear' : 'random')
  const random = options.random ?? Math.random
  const minSpeedPerSecond = options.minSpeedPerSecond ?? 0.55
  const maxSpeedPerSecond = options.maxSpeedPerSecond ?? 1.35

  const power = ref(0)
  const isRunning = ref(false)

  let direction: 1 | -1 = 1
  let speedPerSecond = lerp(minSpeedPerSecond, maxSpeedPerSecond, random())
  let rafId: number | null = null
  let lastTs: number | null = null
  let timeSinceChaos = 0

  function start(initial = 0) {
    power.value = clamp01(initial)
    isRunning.value = true
    direction = mode === 'linear' ? 1 : random() > 0.5 ? 1 : -1
    speedPerSecond =
      mode === 'linear'
        ? lerp(minSpeedPerSecond, maxSpeedPerSecond, 0.75)
        : lerp(minSpeedPerSecond, maxSpeedPerSecond, random())
    timeSinceChaos = 0
    lastTs = null
    stopRaf()
    rafId = requestAnimationFrame(tick)
  }

  function stop() {
    isRunning.value = false
    stopRaf()
  }

  function stopRaf() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
  }

  function tick(ts: number) {
    if (!isRunning.value) return
    if (lastTs === null) lastTs = ts
    const dt = (ts - lastTs) / 1000
    lastTs = ts

    if (mode === 'random') {
      timeSinceChaos += dt
      if (timeSinceChaos >= 0.35) {
        timeSinceChaos = 0
        if (random() < 0.28) direction *= -1
        if (random() < 0.22) speedPerSecond = lerp(minSpeedPerSecond, maxSpeedPerSecond, random())
      }
    }

    power.value = clamp01(power.value + direction * speedPerSecond * dt)
    if (power.value <= 0) direction = 1
    if (power.value >= 1) direction = -1

    rafId = requestAnimationFrame(tick)
  }

  onBeforeUnmount(() => {
    stop()
  })

  return {
    power,
    isRunning,
    start,
    stop
  }
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}
