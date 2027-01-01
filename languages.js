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
  function mappedHeading(id,locale,fallback){
    const map=chapters?.[locale]
    return id && map && Object.hasOwn(map,id)?'#'+encodeURIComponent(map[id]):fallback
  }
  function resumeSection(link){
    // Only a normal choice in the language picker needs a layout read.
    // Keep all reading state in the destination's native fragment.
    if(scrollY<=0 || link===current || link.target || link.hasAttribute('download'))return
    const body=document.querySelector('article[data-pagefind-body] .body.md[itemprop="articleBody"]')
    if(!body || body.querySelector('#cpe-db,#larp-db'))return
    const area=body.getBoundingClientRect()
    const top=document.querySelector('#nav')?.offsetHeight || 0
    const middle=(innerHeight+top)/2
    if(area.height<=innerHeight || area.bottom<=top || area.top>middle)return

    const selector='h2[id],h3[id],h4[id],h5[id],h6[id]'
    let previous
    if(location.hash){
      try{previous=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return}
      // Never exchange a code tab, comment or other explicit target for a heading.
      if(!previous?.matches(selector) || !body.contains(previous))return
      const bounds=previous.getBoundingClientRect()
      if(bounds.bottom>top && bounds.top<=middle)return
    }

    let section,sectionTop
    for(const heading of body.querySelectorAll(selector)){
      if(heading.closest('details,[hidden],[data-nosnippet],.solution-switch'))continue
      const bounds=heading.getBoundingClientRect()
      if(!bounds.height)continue
      if(bounds.top>middle)break
      // Keep a fully visible chapter introduction ahead of its first subsection.
      // Peers always advance at the midpoint, even as a title aligns with the header.
      if(section && sectionTop>=top && section.tagName<heading.tagName)break
      section=heading
      sectionTop=bounds.top
    }
    if(section && section!==previous){
      link.hash=mappedHeading(section.id,link.dataset.locale,'#'+encodeURIComponent(section.id))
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
      link.hash=mappedHeading(id,targets.get(link.pathname),location.hash)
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
      resumeSection(a)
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
