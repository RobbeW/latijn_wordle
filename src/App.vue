<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import Game from './Game.vue'
import { mark, title, language } from './variant'

const launching = ref(!document.hidden)
const leaving = ref(false)
let timer: number

function skip(event?: Event) {
  if (event?.cancelable) event.preventDefault()
  launching.value = false
  cleanup()
}

function cleanup() {
  clearTimeout(timer)
  window.removeEventListener('keydown', skip, true)
  window.removeEventListener('pointerdown', skip, true)
  window.removeEventListener('drop', skip, true)
  window.removeEventListener('dragover', allowDrop)
  document.removeEventListener('visibilitychange', hide)
}

function allowDrop(event: Event) { event.preventDefault() }
function hide() { if (document.hidden) skip() }

if (launching.value) {
  window.addEventListener('keydown', skip, true)
  window.addEventListener('pointerdown', skip, true)
  window.addEventListener('drop', skip, true)
  window.addEventListener('dragover', allowDrop)
  document.addEventListener('visibilitychange', hide)
  timer = window.setTimeout(() => {
    leaving.value = true
    timer = window.setTimeout(skip, 240)
  }, 1100)
}
onUnmounted(cleanup)
</script>

<template>
  <div v-if="launching" class="aik-launch" :class="{ 'is-leaving': leaving }">
    <div class="aik-launch__content">
      <div class="aik-launch__mark" :lang="language" aria-hidden="true">
        <span v-for="(letter, i) in mark" :key="i" :style="{ '--i': i }"><b>{{ letter }}</b></span>
      </div>
      <p class="aik-launch__title">{{ title }}</p>
    </div>
  </div>
  <div :inert="launching ? '' : undefined">
    <Game />
  </div>
</template>
