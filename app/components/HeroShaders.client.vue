<script setup lang="ts">
import { Shader, Pixelate, Plasma, SineWave } from 'shaders/vue'
// WebGPU is optional. Keep the server-rendered hero available on other devices.
const available = ref(false)
onMounted(async () => {
  const gpu = (navigator as Navigator & { gpu?: { requestAdapter(): Promise<unknown> } }).gpu
  try {
    available.value = Boolean(await gpu?.requestAdapter())
  } catch {
    available.value = false
  }
})
onErrorCaptured(() => {
  available.value = false
  return false
})
</script>

<template>
  <Shader v-if="available">
    <Pixelate
      :gap="{
        type: 'map',
        curve: 0.35,
        source: 'idmmbhthud5inxgebqc',
        channel: 'alphaInverted',
        inputMax: 1,
        inputMin: 0,
        outputMax: 1,
        outputMin: 0.16
      }"
      :roundness="0.2"
      :scale="68"
      :transform="{ rotation: 180 }"
    >
      <Plasma
        :balance="57"
        color-a="#1488fa"
        color-b="#09090b"
        :contrast="1.6"
        :density="3.3"
        :intensity="1.8"
        :visible="true"
      />
    </Pixelate>
    <SineWave
      id="idmmbhthud5inxgebqc"
      :amplitude="0.1"
      :position="{
        x: 0.5,
        y: 1
      }"
      :softness="0.8"
      :thickness="0.7"
      :visible="false"
    />
  </Shader>
  <div v-else class="shader-fallback" aria-hidden="true" />
</template>
