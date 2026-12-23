(() => {
  const group = document.querySelector('.solution-switch')
  if (!group) return
  const bar = group.querySelector('.solution-options')
  const buttons = [...bar.querySelectorAll('button')]
  const panels = [...group.querySelectorAll('.solution-panel')]
  const key = 'cpe-solution-language'
  const valid = lang => buttons.some(b => b.dataset.lang === lang)
  const fromHash = () => {
    let id = location.hash.slice(1)
    try { id = decodeURIComponent(id) } catch {}
    return document.getElementById(id)?.closest('.solution-panel')?.dataset.lang
  }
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
  for (const b of buttons) {
    b.addEventListener('click', () => {
      show(b.dataset.lang)
      try { localStorage.setItem(key, b.dataset.lang) } catch {}
      if (fromHash()) history.replaceState(null, '', '#參考程式碼')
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
    buttons[target].focus()
    buttons[target].click()
  })
  window.addEventListener('hashchange', () => {
    const lang = fromHash()
    if (valid(lang)) {
      show(lang)
      document.querySelector('.solution-panel:not([hidden])').scrollIntoView()
    }
  })
})()

// Carry only the selected list, within this tab. Never mark a problem as solved.
;(()=>{
  const nav=document.querySelector('.cp-related')
  if(!nav)return
  const home='/cpp-tutorial/CPE-Collections/'
  const key='cpe-list-context'
  let context
  try{
    context=JSON.parse(sessionStorage.getItem(key))
    const ref=new URL(document.referrer)
    if(ref.origin!==location.origin||context.from!==ref.pathname||context.to!==location.pathname)return
  }catch{return}
  const back=home+'?'+new URLSearchParams(context.filters)+'#cpe-db'
  for(const a of document.querySelectorAll('.ph-jump a, .md a')){
    if(a.getAttribute('href')===home)a.href=back
  }
  const box=document.createElement('div')
  box.className='cp-follow'
  const ret=document.createElement('a')
  ret.href=back
  ret.textContent='← 回到篩選結果'
  box.append(ret)
  const index=context.steps.indexOf(location.pathname)
  if(index>=0){
    const next=context.steps[index+1]
    const id=next?.match(/^\/UVa-(\d+)-[^/]+\/$/i)?.[1]
    ret.textContent='← '+context.label+' · '+(index+1)+' / '+context.steps.length
    if(id){
      const a=document.createElement('a')
      a.textContent='下一題 UVa '+id+' →'
      a.href=next
      a.addEventListener('click',()=>{
        try{sessionStorage.setItem(key,JSON.stringify({...context,from:location.pathname,to:next}))}catch{}
      })
      box.append(a)
    }
  }
  nav.prepend(box)
})()
