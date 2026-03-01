export const siteData = JSON.parse("{\"base\":\"/agentic-reinforcement-learning-study/\",\"lang\":\"en-US\",\"title\":\"agentic rl study by jkrstww\",\"description\":\"for personal usage\",\"head\":[],\"locales\":{}}")

if (import.meta.webpackHot) {
  import.meta.webpackHot.accept()
  if (__VUE_HMR_RUNTIME__.updateSiteData) {
    __VUE_HMR_RUNTIME__.updateSiteData(siteData)
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(({ siteData }) => {
    __VUE_HMR_RUNTIME__.updateSiteData(siteData)
  })
}
