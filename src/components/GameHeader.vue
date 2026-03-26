<script setup lang="ts">
import MainMeter from './MainMeter.vue'

defineProps<{
  fill: number
  win?: boolean
  filledCount?: number
}>()
</script>

<template>
  <header class="gameHeader">
    <MainMeter class="mainMeter" :fill="fill" :win="win" :filled-count="filledCount" />
  </header>
</template>

<style scoped lang="scss">
.gameHeader {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
  margin-bottom: 6px;
  padding: 92px 20px 0;
}
</style>
