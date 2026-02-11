---
home: true
hero:
  name: GitHub Contributions Graph
  text: A standalone Vue 3 component to display GitHub-like contributions graph.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/introduction
    - theme: alt
      text: View on GitHub
      link: https://github.com/TiamatXu/github-contributions-graph
features:
  - icon: 💡
    title: Standalone Vue Component
    details: Easily integrate into any Vue 3 project.
  - icon: ⚡️
    title: VitePress Powered Demo
    details: Demonstrates usage within a fast, Vite-powered static site generator.
  - icon: 📊
    title: Dynamic Data Fetching
    details: Includes a script to fetch and process GitHub contribution data.
---
<script setup>
import ContributionGraph from '../vitepress/theme/components/ContributionGraph.vue'
</script>

# Demo

<ContributionGraph githubUsername="TiamatXu" />

## How to use

See the [Introduction](/guide/introduction) for detailed usage instructions.
