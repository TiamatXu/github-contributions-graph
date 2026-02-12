<script setup lang="ts">
import {ref, onMounted} from 'vue'
import ContributionGraph from './components/ContributionGraph.vue'

const isDark = ref(false)

const toggleTheme = () => {
  isDark.value = !isDark.value
  updateHtmlClass()
}

const updateHtmlClass = () => {
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

onMounted(() => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  isDark.value = prefersDark
  updateHtmlClass()
})
</script>

<template>
  <button class="theme-toggle" @click="toggleTheme">
    {{ isDark ? '☀️ Light Mode' : '🌙 Dark Mode' }}
  </button>

  <header>
    <h1>GitHub Contributions Graph</h1>
    <p class="subtitle">一个轻量级、响应式且完全独立的 GitHub 风格贡献图 Vue 3 组件。</p>
  </header>

  <main>
    <section class="demo-section">
      <div class="card shadow-v">
        <ContributionGraph githubUsername="TiamatXu" :scale="1.0" />
      </div>
    </section>

    <section id="features">
      <h2>主要特性</h2>
      <div class="features">
        <div class="feature-card">
          <h3>原生 Vue 3 构建</h3>
          <p>基于 Vue 3 + Vite 打造，代码结构清晰，易于集成到现有项目中。</p>
        </div>
        <div class="feature-card">
          <h3>暗黑模式支持</h3>
          <p>完美适配系统深色/浅色偏好，支持通过类名手动切换主题颜色。</p>
        </div>
        <div class="feature-card">
          <h3>无 API 限制</h3>
          <p>自带数据抓取脚本，通过爬取 HTML 获取公开贡献数据，无需 GitHub API Token。</p>
        </div>
        <div class="feature-card">
          <h3>交互友好</h3>
          <p>内置精准的 Tooltip 提示，支持点击跳转到对应日期的 GitHub 详情页。</p>
        </div>
      </div>
    </section>

    <section id="getting-started">
      <h2>快速开始</h2>
      <p>按照以下步骤在本地运行此演示项目：</p>

      <h3>1. 克隆并安装依赖</h3>
      <pre><code>git clone https://github.com/TiamatXu/github-contributions-graph.git
cd github-contributions-graph
pnpm install</code></pre>

      <h3>2. 更新 GitHub 用户名</h3>
      <p>编辑 <code>src/scripts/fetch-contributions.ts</code>，将 <code>GITHUB_USERNAME</code> 修改为你自己的用户名。</p>

      <h3>3. 获取数据</h3>
      <pre><code>pnpm run fetch-contributions</code></pre>

      <h3>4. 启动开发服务器</h3>
      <pre><code>pnpm run dev</code></pre>
    </section>

    <section id="usage">
      <h2>组件使用</h2>
      <p>在你的应用中，你可以直接导入并使用该组件：</p>
      <pre><code>&lt;script setup&gt;
import ContributionGraph from './components/ContributionGraph.vue'
&lt;/script&gt;

&lt;template&gt;
  &lt;ContributionGraph githubUsername="YourName" /&gt;
&lt;/template&gt;</code></pre>
    </section>
  </main>

  <footer>
    <p>© 2026 GitHub Contributions Graph. Built with ❤️ and Vue 3.</p>
  </footer>
</template>

<style scoped>
header {
  text-align: center;
  margin-bottom: 4rem;
}

.subtitle {
  font-size: 1.25rem;
  max-width: 600px;
  margin: 0 auto;
}

.demo-section {
  display: flex;
  justify-content: center;
  margin-bottom: 5rem;
}

.card {
  background-color: var(--c-bg-soft);
  padding: 2.5rem 1rem;
  border-radius: 16px;
  border: 1px solid var(--c-border);
  width: 100%;
  display: flex;
  justify-content: center;
  overflow: hidden;
}

@media (max-width: 768px) {
  .card {
    padding: 1.5rem 0.5rem;
  }
}

.shadow-v {
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

html.dark .shadow-v {
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

h3 {
  margin-top: 1.5rem;
}
</style>
