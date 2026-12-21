(() => {
  const root = document.documentElement
  const appearance = window.matchMedia('(prefers-color-scheme: dark)')
  const button = document.querySelector('[data-theme-button]')
  const tag = document.querySelector('meta[name=theme-color]')
  const refresh = () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : appearance.matches
    const label = dark ? 'Включить светлую тему' : 'Включить тёмную тему'
    button.title = label
    button.setAttribute('aria-label', label)
    tag.content = getComputedStyle(document.body).getPropertyValue('--paper').trim()
    button.hidden = false
  }
  button.addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : appearance.matches
    root.dataset.theme = dark ? 'light' : 'dark'
    try { localStorage.setItem('avrovdenis.theme', root.dataset.theme) } catch {}
    refresh()
  })
  appearance.addEventListener?.('change', refresh)
  refresh()
})()
