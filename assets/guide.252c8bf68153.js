(() => {
  const box = document.querySelector('[data-guide]')
  const slides = Array.from(box.querySelectorAll('.step'))
  const buttons = Array.from(box.querySelectorAll('.tabs a'))
  const controls = box.querySelector('.controls')
  const previous = box.querySelector('[data-prev]')
  const next = box.querySelector('[data-next]')
  const status = box.querySelector('[role=status]')
  const progress = box.querySelector('.progress div')
  const indexForHash = () => Math.max(0, slides.findIndex(s=> s.id === location.hash.slice(1)))
  let current = -1
  const viewer = document.querySelector('.viewer')
  const viewerImage = viewer.querySelector('img')
  const viewerScroll = viewer.querySelector('.viewer-scroll')
  const left = viewer.querySelector('[data-left]')
  const right = viewer.querySelector('[data-right]')
  function showScreen() {
    const source = slides[current].querySelector('img')
    viewerImage.src = source.src
    viewerImage.alt = source.alt
    left.disabled = current === 0
    right.disabled = current === slides.length-1
    viewer.querySelector('.viewer-count').textContent = (current+1) + ' / ' + slides.length
    viewerScroll.scrollTop = 0
  }
  if (typeof viewer.showModal === 'function') {
    for (const zoom of box.querySelectorAll('.zoom')) {
      zoom.hidden = false
      zoom.addEventListener('click', () => {
        showScreen()
        viewer.showModal()
      })
    }
    viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close())
    viewerScroll.addEventListener('click', () => viewer.close())
    left.addEventListener('click', () => select(current-1))
    right.addEventListener('click', () => select(current+1))
    viewer.addEventListener('close',()=>slides[current].querySelector('.zoom').focus({preventScroll:true}))
  }
  function select(index, updateURL = true) {
    if (index === current || index < 0 || index >= slides.length) return
    const slide = slides[index]
    for (const item of slides) item.hidden = item !== slide
    for (const tab of buttons) {
      if (slides[Number(tab.dataset.step)].dataset.group === slide.dataset.group) {
        tab.setAttribute('aria-current','step')
      } else tab.removeAttribute('aria-current')
    }
    const label = slide.querySelector('h2').textContent
    progress.style.width = (index+1) / slides.length * 100 + '%'
    next.firstChild.nodeValue = index === slides.length-1 ? 'В начало ' : 'Дальше '
    previous.disabled = !index
    if (current >= 0) status.textContent = `${index+1} из ${slides.length}. ${label}. ${slide.querySelector('.story').textContent}`
    current = index
    if(viewer.open) showScreen()
    if (updateURL && history.replaceState) {
      try { history.replaceState(null, '', '#' + slide.id) } catch {}
    }
  }
  for (const tab of buttons) tab.addEventListener('click', event => {
    if(event.metaKey || event.shiftKey || event.altKey || event.ctrlKey) return
    event.preventDefault()
    select(Number(tab.dataset.step))
  })
  previous.addEventListener('click', () => select(current-1))
  next.addEventListener('click', () => select((current+1) % slides.length))
  window.addEventListener('hashchange', () => select(indexForHash(), false))
  document.addEventListener('keydown', event => {
    if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey || event.target.closest('input,textarea,select,details')) return
    if (!viewer.open && box.getBoundingClientRect().bottom < 100) return
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      select(current + (event.key==='ArrowRight' ? 1 : -1))
    }
  })
  let touch
  for (const touchBox of [box.querySelector('.steps'),viewerScroll]) {
  touchBox.addEventListener('touchstart', event => {
    touch = event.touches.length === 1 ? event.touches[0] : null
  }, {passive:true})
  touchBox.addEventListener('touchcancel', () => {touch = null}, {passive:true})
  touchBox.addEventListener('touchend', event => {
    if (!touch || event.touches.length) return
    const dx = event.changedTouches[0].clientX - touch.clientX
    const dy = event.changedTouches[0].clientY - touch.clientY
    if (Math.abs(dx) > 46 && Math.abs(dx) > 1.65 * Math.abs(dy)) select(current + (dx<0?1:-1))
    touch = null
  }, {passive:true})
  }
  select(indexForHash(), false)
  controls.hidden = false
  box.classList.add('interactive')
})()
