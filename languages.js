// The URL is authoritative. A shared link should open in the chosen interface
// even on a device that previously visited the other language.
;(()=>{
  const menu=document.querySelector('.ph-language details')
  if(!menu)return
  const button=menu.querySelector('summary')
  const current=menu.querySelector('[aria-current]')
  const other=menu.querySelector('a:not([aria-current])')
  const guide=document.querySelector('.ph-jump[data-chapters]')
  const chapters=guide?JSON.parse(guide.dataset.chapters):null
  const alternatives=[other]
  if(guide){
    for(const a of document.querySelectorAll('.ph-jump a, .md a, .related a')){
      if(a.origin===location.origin&&a.pathname===other.pathname)alternatives.push(a)
    }
  }
  function targetHash(){
    if(!chapters||!location.hash)return location.hash
    let id
    try{id=decodeURIComponent(location.hash.slice(1))}catch{return ''}
    return Object.hasOwn(chapters,id)?'#'+encodeURIComponent(chapters[id]):location.hash
  }
  function sync(){
    current.search=location.search
    current.hash=location.hash
    for(const link of alternatives){
      link.search=location.search
      link.hash=targetHash()
    }
  }
  sync()
  for(const type of ['hashchange','popstate','pageshow','ph:state'])window.addEventListener(type,sync)
  menu.addEventListener('toggle',()=>{if(menu.open)sync()})
  document.addEventListener('click',event=>{
    const a=event.target.closest('a')
    if(alternatives.includes(a))sync()
    if(a===current){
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
