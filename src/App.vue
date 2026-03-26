<script setup lang="ts">
import GameScreen from './components/GameScreen.vue'
</script>

<template>
  <main class="appRoot">
    <GameScreen />
  </main>
</template>

<style scoped>
.appRoot {
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0a0d3a;
}
</style>

