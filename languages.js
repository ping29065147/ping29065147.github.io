// The URL is authoritative. A shared link should open in the chosen interface
// even on a device that previously visited another language.
;(()=>{
  const menu=document.querySelector('.ph-language details')
  if(!menu)return
  const button=menu.querySelector('summary')
  const current=menu.querySelector('[aria-current]')
  const choices=[...menu.querySelectorAll('a[data-lang]')]
  const guide=document.querySelector('.ph-jump[data-chapters]')
  const chapters=guide?JSON.parse(guide.dataset.chapters):null
  const targets=new Map(choices.filter(a=>a!==current).map(a=>[a.pathname,a.dataset.locale]))
  const alternatives=choices.filter(a=>a!==current)
  if(guide){
    for(const a of document.querySelectorAll('.ph-jump a, .md a, .related a')){
      if(a.origin===location.origin && targets.has(a.pathname))alternatives.push(a)
    }
  }
  function sync(){
    let id
    if(chapters && location.hash){
      try{id=decodeURIComponent(location.hash.slice(1))}catch{}
    }
    if(current){
      current.search=location.search
      current.hash=location.hash
    }
    for(const link of alternatives){
      link.search=location.search
      const mapping=chapters?.[targets.get(link.pathname)]
      link.hash=id && mapping && Object.hasOwn(mapping,id)?
        '#'+encodeURIComponent(mapping[id]):location.hash
    }
  }
  sync()
  for(const type of ['hashchange','popstate','pageshow','ph:state'])window.addEventListener(type,sync)
  menu.addEventListener('toggle',()=>{if(menu.open)sync()})
  document.addEventListener('click',event=>{
    const a=event.target.closest('a')
    if(alternatives.includes(a))sync()
    // Only a deliberate menu choice updates the preference. Shared URLs
    // still determine the actual page language and never cause a redirect.
    if(choices.includes(a) && a.dataset.locale && !event.defaultPrevented &&
       !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && !event.button){
      try{localStorage.setItem('ping-notes-language',a.dataset.locale)}catch{}
    }
    if(a && a===current){
      event.preventDefault()
      menu.open=false
      button.focus()
    }else if(!menu.contains(event.target))menu.open=false
  },true)
  document.addEventListener('focusin',event=>{if(!menu.contains(event.target))menu.open=false})
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&menu.open){
      menu.open=false
      button.focus()
    }
  })
})()
