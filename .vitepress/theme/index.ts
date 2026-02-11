import Theme from 'vitepress/theme'
import ContributionGraph from './components/ContributionGraph.vue'
import './style.css' // We will create this

export default {
  ...Theme,
  enhanceApp({ app }) {
    app.component('ContributionGraph', ContributionGraph)
  }
}