import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  base: 'agentic-reinforcement-learning-study',
  title: 'agentic rl study by jkrstww',
  description: 'for personal usage',
  bundler: viteBundler(),
  theme: defaultTheme(),
})