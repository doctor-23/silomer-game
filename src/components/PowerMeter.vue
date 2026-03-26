<script setup lang="ts">
const props = defineProps<{
  value: number
  dimmed?: boolean
}>()

function percent() {
  return `${Math.round(Math.max(0, Math.min(1, props.value)) * 100)}%`
}
</script>

<template>
  <div class="power" :class="{ dimmed }" aria-label="Шкала силы удара">
    <div class="glass">
      <div class="fill" :style="{ '--p': percent() }" data-testid="power-fill"/>
      <img class="ticks" src="/images/scale.png" alt=""/>
    </div>
  </div>
</template>

<style scoped lang="scss">
.power {
  width: 40px;
  height: 147px;
  position: relative;
  opacity: 1;
  transition: opacity 250ms ease;

  &.dimmed {
    .fill {
      bottom: 0;
    };
  }
}

.glass {
  &::after {
    content: '';
    position: absolute;
    z-index: 2;
    inset: 0;
    width: 100%;
    height: 100%;
    background: url('/images/scale-1.png') center/100% 100% no-repeat;
  }
}

.ticks {
  position: absolute;
  z-index: 1;
  width: 40px;
  height: 147px;
}


.fill {
  --p: 0%;
  position: absolute;
  z-index: 2;
  left: 6px;
  bottom: 3px;
  width: calc(100% - 12px);
  background: #00d355;
  border-radius: 0 0 1px 1px;
  height: clamp(0px, calc(var(--p) - 7px), calc(100% - 7px));
  transition: height 90ms linear;

  &::after {
    content: '';
    position: absolute;
    z-index: 3;
    top: 0;
    left: 0;
    width: calc(100% + 8px);
    height: 3px;
    background-color: #fff;
    border-radius: 3px;
    transform: translate(-4px, -100%);
  }
}
</style>


