import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "GitHub Contributions Graph",
  description: "A standalone GitHub contributions graph component.",
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Introduction', link: '/guide/introduction' },
        ]
      }
    ]
  }
})
