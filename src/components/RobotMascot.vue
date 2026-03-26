<script setup lang="ts">
defineProps<{
  mood: 'idle' | 'tilt' | 'happy'
}>()

function srcFor(mood: 'idle' | 'tilt' | 'happy') {
  if (mood === 'happy') return '/images/robot_3.png'
  if (mood === 'tilt') return '/images/robot_2.png'
  return '/images/robot_1.png'
}
</script>

<template>
  <div class="robotWrap">
    <img class="robot" :src="srcFor(mood)" alt="" />
  </div>
</template>

<style scoped lang="scss">

.robotWrap {
  width: 76px;
  height: 86.5px;
  user-select: none;
  pointer-events: none;
}

.robot {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>


