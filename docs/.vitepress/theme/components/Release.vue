<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const props = defineProps<{
  /** Version without the leading "v", e.g. "1.0.2". */
  version: string
  /** Release date, YYYY-MM-DD. */
  date: string
  /** Pre-releases rolled into this release, e.g. "0.6.0-beta.1 – 0.6.0-beta.5". */
  includes?: string
}>()

const { lang } = useData()

const locale = computed(() => {
  const l = lang.value.slice(0, 2)
  return l === 'zh' || l === 'ja' || l === 'ru' ? l : 'en'
})

const copy = {
  en: { includes: 'Includes', notes: 'Full release notes on GitHub' },
  zh: { includes: '包含', notes: 'GitHub 上的完整更新日志' },
  ja: { includes: '含まれるプレリリース：', notes: 'GitHub のリリースノート全文' },
  ru: { includes: 'Включает', notes: 'Полные заметки о выпуске на GitHub' },
} as const

const t = computed(() => copy[locale.value])

const day = computed(() => {
  const [y, m, d] = props.date.split('-').map(Number)
  const when = new Date(Date.UTC(y, m - 1, d))
  return new Intl.DateTimeFormat(lang.value, { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(when)
})

const href = computed(() => `https://github.com/felinics/Memoh/releases/tag/v${props.version}`)
</script>

<template>
  <section class="cl-release">
    <div class="cl-release__meta">
      <time class="cl-release__date" :datetime="date">{{ day }}</time>
    </div>
    <div class="cl-release__body">
      <slot />
      <p class="cl-release__footer">
        <span v-if="includes" class="cl-release__includes">{{ t.includes }} {{ includes }}</span>
        <a class="cl-release__link" :href="href" target="_blank" rel="noreferrer">{{ t.notes }} →</a>
      </p>
    </div>
  </section>
</template>
