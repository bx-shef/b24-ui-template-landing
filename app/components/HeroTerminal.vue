<script setup lang="ts">
import { Motion } from 'motion-v'
import { usePreferredReducedMotion } from '@vueuse/core'
const reducedMotion = usePreferredReducedMotion()
interface TerminalSegment {
  text: string
  style: string
}

interface TerminalLine {
  segments: TerminalSegment[]
}

const { lines } = defineProps<{
  lines: TerminalLine[]
}>()

const segmentStyles: Record<string, string> = {
  'prompt': 'text-description',
  'cmd': 'text-label',
  'flag': 'text-sky-700 dark:text-sky-400',
  'dim': 'text-description',
  'success': 'text-teal-700 dark:text-teal-400',
  'url': 'text-sky-700 dark:text-sky-400',
  'metric-good': 'text-sky-700 dark:text-sky-400'
}

function lineMotion(index: number) {
  if (reducedMotion.value === 'reduce') return {}
  return {
    initial: { opacity: 0, x: -4 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.4, delay: 1.4 + index * 0.4 }
  }
}
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-(--ui-color-divider-default) bg-(--ui-color-bg-content-secondary) backdrop-blur-sm ring-1 ring-white/2">
    <div class="flex items-center gap-1.5 border-b border-(--ui-color-divider-default) p-4 sm:px-6">
      <span class="size-2.5 rounded-full border border-(--ui-color-divider-default) bg-(--ui-color-base-4)" />
      <span class="size-2.5 rounded-full border border-(--ui-color-divider-default) bg-(--ui-color-base-4)" />
      <span class="size-2.5 rounded-full border border-(--ui-color-divider-default) bg-(--ui-color-base-4)" />
    </div>

    <div class="min-h-[200px] p-5 font-mono text-[13px] leading-[1.8] sm:p-6">
      <Motion class="landing-motion"
        v-for="(line, lineIndex) in lines"
        :key="lineIndex"
        v-bind="lineMotion(lineIndex)"
      >
        <span
          v-for="(segment, segIndex) in line.segments"
          :key="segIndex"
          :class="segmentStyles[segment.style]"
        >
          {{ segment.text }}
        </span>
      </Motion>
    </div>
  </div>
</template>
