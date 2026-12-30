(() => {
  const group = document.querySelector('.solution-switch')
  if (!group) return
  group.lang = document.documentElement.lang
  const bar = group.querySelector('.solution-options')
  const buttons = [...bar.querySelectorAll('button')]
  const panels = [...group.querySelectorAll('.solution-panel')]
  const key = 'cpe-solution-language'
  const valid = lang => buttons.some(b => b.dataset.lang === lang)
  const hashTarget = () => {
    let id = location.hash.slice(1)
    try { id = decodeURIComponent(id) } catch {}
    return document.getElementById(id)
  }
  const fromHash = () => hashTarget()?.closest('.solution-panel')?.dataset.lang
  function show(lang) {
    for (const panel of panels) panel.hidden = panel.dataset.lang !== lang
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.lang === lang))
  }
  let initial = fromHash()
  if (!initial) {
    try { initial = localStorage.getItem(key) } catch {}
  }
  show(valid(initial) ? initial : 'cpp')
  group.classList.add('ready')
  bar.hidden = false
  // A shared URL targets the selected panel. Keep the controls above it
  // visible even if they wrap to a second line on a narrow screen.
  function alignBar() {
    group.style.setProperty('--solution-bar', bar.offsetHeight + 'px')
  }
  alignBar()
  if (window.ResizeObserver) new ResizeObserver(alignBar).observe(bar)
  function revealControls() {
    const bounds = bar.getBoundingClientRect()
    const top = document.querySelector('#nav')?.offsetHeight || 0
    if (bounds.top < top || bounds.bottom > innerHeight)
      bar.scrollIntoView({block: 'start', behavior: 'instant'})
  }
  bar.addEventListener('focusin', revealControls)
  for (const b of buttons) {
    b.addEventListener('click', () => {
      show(b.dataset.lang)
      try { localStorage.setItem(key, b.dataset.lang) } catch {}
      const hash = '#solution-' + b.dataset.lang
      if (location.hash !== hash) {
        history.replaceState(history.state, '', hash)
        window.dispatchEvent(new Event('ph:state'))
      }
      revealControls()
    })
  }
  bar.addEventListener('keydown', e => {
    const i = buttons.indexOf(e.target)
    if (i < 0) return
    const target = { ArrowRight: (i + 1) % buttons.length,
      ArrowLeft: (i + buttons.length - 1) % buttons.length,
      Home: 0, End: buttons.length - 1 }[e.key]
    if (target == null) return
    e.preventDefault()
    buttons[target].focus({preventScroll:true})
    buttons[target].click()
  })
  window.addEventListener('hashchange', () => {
    const lang = fromHash()
    if (valid(lang)) {
      show(lang)
      const target = hashTarget()?.closest('.solution-variant') || bar
      target.scrollIntoView({block: 'start'})
    }
  })
})()

// Carry only the selected list, within this tab. Never mark a problem as solved.
;(()=>{
  const site=globalThis.PH_I18N
  const en=document.documentElement?.lang==='en'
  const homePath='/cpp-tutorial/CPE-Collections/'
  const home=site ? site.localize(homePath,site.current.key) : (en?'/en':'')+homePath
  const counterparts=new Set(site ?
    site.locales.filter(l=>l.key!==site.current.key).map(l=>site.localize(location.pathname,l.key)) :
    [en?location.pathname.slice(3):'/en'+location.pathname])
  const key='cpe-list-context'
  let context
  try{
    context=JSON.parse(sessionStorage.getItem(key))
    const ref=new URL(document.referrer)
    if(ref.origin!==location.origin||context.from!==ref.pathname||context.to!==location.pathname)return
    if(context.from!==home && !(context.switched && counterparts.has(context.from)))return
    // Only pass filters to a verified translation of the same solution.
    document.addEventListener?.('click',e=>{
      const link=e.target.closest('.ph-language a[data-lang]')
      if(!link || !counterparts.has(link.pathname) || link.origin!==location.origin ||
         link.target || e.defaultPrevented || e.button>0 ||
         e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return
      try{
        sessionStorage.setItem(key,JSON.stringify({
          from:location.pathname,to:link.pathname,filters:context.filters,switched:true
        }))
      }catch{}
    },true)
  }catch{return}
  const back=home+'?'+new URLSearchParams(context.filters)+'#cpe-db'
  for(const a of document.querySelectorAll('.ph-jump a, .md a')){
    if(a.getAttribute('href')===home)a.href=back
  }
  // All solutions have return links, but only some have related exercises.
  const nav=document.querySelector('.cp-related')
  if(!nav)return
  const box=document.createElement('div')
  box.className='cp-follow'
  const ret=document.createElement('a')
  ret.href=back
  ret.textContent=globalThis.PH_UI?.t('← 回到篩選結果') || (en?'← Back to filtered results':'← 回到篩選結果')
  box.append(ret)
  nav.prepend(box)
})()
