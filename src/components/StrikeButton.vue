<script setup lang="ts">
defineProps<{
  variant: 'pink' | 'yellow'
  disabled?: boolean
}>()
</script>

<template>
  <button class="cta" :class="variant" :disabled="disabled">
    <slot />
  </button>
</template>

<style scoped lang="scss">
.cta {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 172px;
  height: 36px;
  font-weight: 700;
  font-size: 14px;
  text-transform: uppercase;
  color: #fff;
  border: 1px solid #fff;
  border-radius: 4px;
  box-shadow: 0 4px 4px 0 rgba(0, 0, 0, 0.25);
  transition: transform 90ms ease, filter 90ms ease, opacity 150ms ease;
  cursor: pointer;

  &:active {
    &:not(:disabled) {
      transform: translateY(2px) scale(0.99);
      filter: brightness(0.98);
    }
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }

  &.pink {
    background: #ff42e0;
  }

  &.yellow {
    background: #ffdf35;
    color: #bb20a2;
    border-color: #bb20a2;
  }
}
</style>

