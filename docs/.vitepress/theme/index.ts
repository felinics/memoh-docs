import DefaultTheme from 'vitepress/theme'
import DocsHome from './components/DocsHome.vue'
import Release from './components/Release.vue'
import ChangelogSummary from './components/ChangelogSummary.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DocsHome', DocsHome)
    app.component('Release', Release)
    app.component('ChangelogSummary', ChangelogSummary)
  },
}
