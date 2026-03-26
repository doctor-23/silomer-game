<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import GameHeader from './GameHeader.vue'
import GameBody from './GameBody.vue'
import GameFooter from './GameFooter.vue'
import { usePowerOscillation } from '../composables/usePowerOscillation'
import type { GamePhase, GameResult } from '../types/game'
import { sleep } from '../utils/sleep'

const VIEW_W = 360
const VIEW_H = 640

const WIN_THRESHOLD = 0.95
const SEGMENTS = 7

const phase = ref<GamePhase>('idle')
const result = ref<GameResult | null>(null)

const { power, start: startOsc, stop: stopOsc } = usePowerOscillation()

const mainFill = ref(0)
const meterFilledCount = ref(0)
const strikePower = ref<number | null>(null)

const baseButtonActive = ref(false)

const isBusy = computed(() => phase.value === 'strike' || phase.value === 'fill')
const isWin = computed(() => result.value === 'win')

const displayPower = computed(() => {
  if (phase.value === 'idle') return 0
  if (phase.value === 'fill' || phase.value === 'result') return strikePower.value ?? power.value
  return power.value
})

const viewportScale = ref(1)
function recomputeScale() {
  viewportScale.value = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H, 1)
}

const copy = computed(() => {
  if (phase.value === 'idle') {
    return { title: 'Привет!', subtitle: 'проверим твою силу!', button: 'Новая игра' }
  }
  if (phase.value === 'aim') {
    return { title: 'Жми на кнопку', subtitle: 'в нужный момент!', button: 'Удар!' }
  }
  if (phase.value === 'result') {
    if (result.value === 'win') {
      return {
        title: 'ВОТ ЭТО СИЛА!',
        subtitle: 'Ты выбил главный приз!',
        accent: 'Рубин',
        button: 'Новая игра'
      }
    }
    return {
      title: 'Неплохо!',
      subtitle: 'Попробуй ещё раз.',
      button: 'Новая игра'
    }
  }
  return null
})

type HammerStage = 'ready' | 'hitReady' | 'hitStarted' | 'hitFinished'
const hammerStage = ref<HammerStage>('ready')
let hitFinishRaf: number | null = null

function scheduleHitFinished() {
  if (hitFinishRaf !== null) cancelAnimationFrame(hitFinishRaf)
  hitFinishRaf = requestAnimationFrame(() => {
    hammerStage.value = 'hitFinished'
    hitFinishRaf = null
  })
}

const robotMood = computed(() => {
  if (phase.value === 'fill') return 'tilt'
  if (phase.value === 'result' && result.value === 'win') return 'happy'
  if (phase.value === 'result') return 'tilt'
  return 'idle'
})

async function startGame() {
  result.value = null
  phase.value = 'aim'
  hammerStage.value = 'hitReady'
  baseButtonActive.value = false
  strikePower.value = null
  mainFill.value = 0
  meterFilledCount.value = 0
  startOsc(0.15)
}

async function animateMeterSegments(fillTarget: number) {
  const clamped = Math.max(0, Math.min(1, fillTarget))
  const targetCount = Math.max(0, Math.min(SEGMENTS, Math.round(clamped * SEGMENTS)))

  meterFilledCount.value = 0
  for (let i = 1; i <= targetCount; i++) {
    meterFilledCount.value = i
    await sleep(110)
  }
}

async function doStrike() {
  if (phase.value !== 'aim') return
  stopOsc()
  phase.value = 'strike'
  hammerStage.value = 'hitStarted'
  scheduleHitFinished()
  baseButtonActive.value = true

  const forced = getForcedPower()
  strikePower.value = forced ?? power.value

  await sleep(420)
  phase.value = 'fill'

  const fillTarget = strikePower.value ?? 0
  mainFill.value = fillTarget

  await animateMeterSegments(fillTarget)
  await sleep(200)

  const didWin = fillTarget >= WIN_THRESHOLD
  result.value = didWin ? 'win' : 'lose'
  phase.value = 'result'
}

function getForcedPower(): number | null {
  if (import.meta.env.MODE !== 'test' && import.meta.env.VITE_TEST_HOOKS !== 'true') return null
  const anyWindow = window as unknown as { __FORCE_POWER__?: unknown }
  if (typeof anyWindow.__FORCE_POWER__ !== 'number') return null
  if (Number.isNaN(anyWindow.__FORCE_POWER__)) return null
  return Math.max(0, Math.min(1, anyWindow.__FORCE_POWER__))
}

function onPrimaryAction() {
  if (phase.value === 'idle' || phase.value === 'result') return startGame()
  if (phase.value === 'aim') return doStrike()
}

onMounted(() => {
  recomputeScale()
  window.addEventListener('resize', recomputeScale)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', recomputeScale)
  if (hitFinishRaf !== null) cancelAnimationFrame(hitFinishRaf)
})
</script>

<template>
  <section class="stage" :style="{ '--w': `${VIEW_W}px`, '--h': `${VIEW_H}px` }" data-testid="stage">
    <div class="viewport" :style="{ transform: `scale(${viewportScale})` }" data-testid="viewport">
      <div class="bg" aria-hidden="true" />

      <div class="game">
        <GameHeader :fill="mainFill" :win="isWin" :filled-count="meterFilledCount" />
        <GameBody :phase="phase" :base-button-active="baseButtonActive" :hammer-stage="hammerStage" />
        <GameFooter
          :phase="phase"
          :display-power="displayPower"
          :copy="copy"
          :is-busy="isBusy"
          :robot-mood="robotMood"
          @primary="onPrimaryAction"
        />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.stage {
  width: min(100vw, var(--w));
  height: min(100vh, var(--h));
  display: grid;
  place-items: center;
  background: transparent;
}

.viewport {
  width: var(--w);
  height: var(--h);
  position: relative;
  transform-origin: center;
  overflow: hidden;
  background: #070b2e;
}

.bg {
  position: absolute;
  inset: 0;
  background: url('/images/bg_top.png') center/cover no-repeat;
}

.game {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
}
</style>
