<script setup lang="ts">
import { computed } from 'vue'
import RubyIcon from './RubyIcon.vue'

const props = defineProps<{
  fill: number
  win?: boolean
  filledCount?: number
}>()

type SegmentDef = {
  height: number
  base: string
  filled: string
}

const segmentDefs: SegmentDef[] = [
  { height: 50, base: '#254B9D', filled: '#00B047' },
  { height: 43, base: '#3A5CA5', filled: '#00D355' },
  { height: 38, base: '#5878BE', filled: '#91E508' },
  { height: 33, base: '#7593D6', filled: '#FFDF35' },
  { height: 28, base: '#94AADC', filled: '#FFAE4E' },
  { height: 23, base: '#B7C8ED', filled: '#FF784E' },
  { height: 18, base: '#D1DEFB', filled: '#F65A5A' }
]

const filledCountFromFill = computed(() => {
  const clamped = Math.max(0, Math.min(1, props.fill))
  return Math.round(clamped * segmentDefs.length)
})

const effectiveFilledCount = computed(() => {
  const v = props.filledCount
  if (typeof v === 'number' && Number.isFinite(v)) {
    return Math.max(0, Math.min(segmentDefs.length, Math.round(v)))
  }
  return filledCountFromFill.value
})

function segmentStyle(def: SegmentDef, idx: number) {
  const n = effectiveFilledCount.value
  const isFilled = n > 0 && idx < n
  return {
    height: `${def.height}px`,
    width: '74px',
    background: isFilled ? def.filled : def.base
  }
}
</script>

<template>
  <div class="meter" aria-label="Основная шкала" style="background-image:url('/images/measure_main.png');">

    <div class="rubyWindow" :class="{ win: win }" aria-hidden="true">
      <img v-if="win" class="layerGlow" src="/images/layer_glow.png" alt="" />
      <RubyIcon />
    </div>
    <div class="segments" data-testid="main-segments" aria-hidden="true">
      <div
        v-for="(def, idx) in segmentDefs"
        :key="idx"
        class="segment"
        :class="{ top: idx === segmentDefs.length - 1 }"
        :style="segmentStyle(def, idx)"
        :data-testid="`seg-${idx + 1}`"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.meter {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  gap: 7px;
  width: 170px;
  padding: 23px 48px 2px;
  background: transparent center / contain no-repeat;
}

.segments {
  width: 74px;
  display: flex;
  flex-direction: column-reverse;
  gap: 2px;
  z-index: 3;
}

.segment {
  position: relative;
  border-radius: 0;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);

  &::before, &::after {
    content: '';
    position: absolute;
    top: 2px;
    right: 2px;
    background: rgba(255, 255, 255, 0.3);
    pointer-events: none;
  }

  &::before {
    left: 2px;
    height: 2px;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 2px;
    width: 2px;
  }

  &.top {
    border-top-left-radius: 4px;
    border-top-right-radius: 4px;
  }
}

.rubyWindow {
  position: relative;
  width: 73px;
  height: 47px;
  border-radius: 4px;
  background: linear-gradient(180deg, #b676cb 0%, rgba(255, 255, 255, 0) 100%);
  z-index: 4;

  &.win {
    background: linear-gradient(180deg, #ff9494 0%, #ff0101 100%), #080b3a;
  }
}

.layerGlow {
  position: absolute;
  width: 120px;
  height: 120px;
  left: 50%;
  top: 50%;
  opacity: 0.75;
  pointer-events: none;
  animation: spin 5s linear infinite;
}

@keyframes spin {
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}
</style>

