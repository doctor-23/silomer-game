<script setup lang="ts">
import type { GamePhase } from '../types/game'

defineProps<{
  phase: GamePhase
  baseButtonActive: boolean
  hammerStage: 'ready' | 'hitReady' | 'hitStarted' | 'hitFinished'
}>()
</script>

<template>
  <div class="gameBody">
    <div class="buttonZone">
      <div class="baseButton" :class="{ active: baseButtonActive }" aria-hidden="true" />
      <div class="hammerWrap" :class="hammerStage">
        <img class="hammer" src="/images/hammer.png" alt="" aria-hidden="true" />
      </div>
      <div v-if="phase === 'fill' || phase === 'result'" class="glowWrap">
        <img class="glow" src="/images/layer_glow.png" alt="" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.gameBody {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  width: 124px;
  height: 68px;
  margin: 0 auto;
}

.buttonZone,
.baseButton {
  width: 100%;
  height: 100%;
}

.baseButton {
  background: url('/images/button.png') center/contain no-repeat;
  transition: filter 140ms ease;

  &.active {
    background-image: url('/images/button_active.png');
    filter: brightness(1.03);
  }
}

.hammerWrap {
  position: absolute;
  width: 101px;
  height: 111px;
  top: 0;
  right: 0;
  transform-origin: 0 100%;
  transition: transform 420ms cubic-bezier(0.2, 0.75, 0.15, 1);

  &.ready {
    top: auto;
    bottom: 0;
    transform: translate(110px, 32px) rotate(-45deg);
  }

  &.hitReady {
    transform: translate(71px, -65px);
  }

  &.hitStarted {
    transform: translate(80px, -58px) rotate(-38deg);
  }

  &.hitFinished {
    transform: translate(115px, -56px) rotate(-90deg);
  }
}

.hammer {
  width: 100%;
  height: 100%;
}

.glowWrap {
  position: absolute;
  left: 0;
  right: 0;
  width: 90px;
  height: 90px;
  pointer-events: none;
  transform: translate(19%, -95%);
  animation: glowPulse 1.1s ease-in-out infinite;
}

.glow {
  width: 100%;
  height: 100%;
}

@keyframes glowPulse {
  0% {
    transform: translate(19%, -95%) scale(0.92);
    opacity: 0.5;
  }
  55% {
    transform: translate(19%, -95%) scale(1);
    opacity: 0.85;
  }
  100% {
    transform: translate(19%, -95%) scale(0.93);
    opacity: 0.55;
  }
}
</style>
