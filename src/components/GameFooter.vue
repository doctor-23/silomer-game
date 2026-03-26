<script setup lang="ts">
import PowerMeter from './PowerMeter.vue'
import RobotMascot from './RobotMascot.vue'
import StrikeButton from './StrikeButton.vue'
import type { GamePhase } from '../types/game'

defineProps<{
  phase: GamePhase
  displayPower: number
  copy: { title: string; subtitle: string; button: string; accent?: string } | null
  isBusy: boolean
  robotMood: 'idle' | 'tilt' | 'happy'
}>()

const emit = defineEmits<{
  (e: 'primary'): void
}>()
</script>

<template>
  <footer class="gameFooter">
    <PowerMeter class="powerMeter" :value="displayPower" :dimmed="phase === 'idle'" />

    <div class="ui">
      <div v-if="copy" class="text" data-testid="copy">
        <div class="title">{{ copy.title }}</div>
        <div class="subtitle">
          {{ copy.subtitle }}
          <span v-if="copy.accent" class="accent">{{ copy.accent }}</span>
        </div>
      </div>

      <StrikeButton
        class="primary"
        :variant="phase === 'aim' ? 'yellow' : 'pink'"
        :disabled="isBusy"
        data-testid="primary"
        @click="emit('primary')"
      >
        {{ copy?.button }}
      </StrikeButton>
    </div>

    <RobotMascot class="robotWrap" :mood="robotMood" />
  </footer>
</template>

<style scoped lang="scss">
.gameFooter {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  padding: 0 13px 28px 23px;
  transform: translateY(6px);
}

.ui {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  gap: 5px;
  max-width: 172px;
  margin: 0 11px 0 23px;
}

.text {
  text-align: center;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.55);
}

.title {
  font-size: 18px;
  font-weight: 900;
  letter-spacing: 0.02em;
}

.subtitle {
  font-size: 14px;
  font-weight: 700;
}

.accent {
  display: inline-block;
  margin-left: 8px;
  color: #ff3b3b;
}

.primary {
  margin-top: 2px;
}

.robotWrap {
  transform: translateY(5px);
}
</style>
