<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const props = defineProps<{
  /** Latest version without the leading "v". */
  version: string
  /** Latest release date, YYYY-MM-DD. */
  date: string
  /** Number of releases listed on the page. */
  count: number
}>()

const { lang } = useData()

const locale = computed(() => {
  const l = lang.value.slice(0, 2)
  return l === 'zh' || l === 'ja' || l === 'ru' ? l : 'en'
})

const prefix = computed(() => (locale.value === 'en' ? '' : `/${locale.value}`))

const copy = {
  en: { latest: 'Latest', released: 'Released', releases: 'Releases', github: 'All releases on GitHub', whatsNew: "What's new" },
  zh: { latest: '最新版本', released: '发布日期', releases: '版本数', github: 'GitHub 上的全部版本', whatsNew: '最新动态' },
  ja: { latest: '最新バージョン', released: 'リリース日', releases: 'リリース数', github: 'GitHub のすべてのリリース', whatsNew: '新着情報' },
  ru: { latest: 'Последняя версия', released: 'Дата выпуска', releases: 'Выпусков', github: 'Все выпуски на GitHub', whatsNew: 'Что нового' },
} as const

const t = computed(() => copy[locale.value])

const released = computed(() => {
  const [y, m, d] = props.date.split('-').map(Number)
  return new Intl.DateTimeFormat(lang.value, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d)))
})
</script>

<template>
  <div class="cl-summary">
    <dl class="cl-summary__stats">
      <div>
        <dt>{{ t.latest }}</dt>
        <dd><a :href="`#v${version}`">{{ version }}</a></dd>
      </div>
      <div>
        <dt>{{ t.released }}</dt>
        <dd>{{ released }}</dd>
      </div>
      <div>
        <dt>{{ t.releases }}</dt>
        <dd>{{ count }}</dd>
      </div>
    </dl>
    <div class="cl-summary__actions">
      <a class="cl-summary__btn cl-summary__btn--primary" href="https://github.com/felinics/Memoh/releases" target="_blank" rel="noreferrer">{{ t.github }}</a>
      <a class="cl-summary__btn" :href="withBase(`${prefix}/whats-new`)">{{ t.whatsNew }}</a>
    </div>
  </div>
</template>
