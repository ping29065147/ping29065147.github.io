(()=>{
  if(window.pingRoutes)return
  window.pingRoutes=true
  const key='ping-notes-list'
  function refresh(){
    const button=document.querySelector('.ph-heading [data-view]')
    if(!button)return
    let compact=false
    try{compact=localStorage.getItem(key)==='list'}catch{}
    setView(button,compact)
  }
  function setView(button,compact){
    document.getElementById('recent-cards').classList.toggle('ph-list',compact)
    const label=compact?'切換卡片':'精簡清單'
    button.textContent=window.PH_UI?.t(label) || (document.documentElement.lang==='en'?
      (compact?'Card view':'List view'):label)
    button.hidden=false
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('.ph-heading [data-view]')
    if(button){
      const compact=!document.getElementById('recent-cards').classList.contains('ph-list')
      setView(button,compact)
      try{localStorage.setItem(key,compact?'list':'cards')}catch{}
    }
    const menu=document.querySelector('.ph-jump details[open]')
    if(menu&&!e.target.closest('.ph-jump summary'))menu.open=false
    const drawerLink=e.target.closest('#sidebar.on a.toc-link[href^="#"]')
    const link=drawerLink||e.target.closest('.ph-jump a[href^="#"],.ph-heading a[href^="#"]')
    if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    let id
    try{id=decodeURIComponent(link.hash.slice(1))}catch{return}
    const target=document.getElementById(id)
    if(!target)return
    // The mobile drawer otherwise covers the heading after a native jump.
    // Use the theme's close action so its dimmer and navigation stay in sync.
    if(drawerLink)document.querySelector('#nav .toggle.close')?.click()
    if(target.id==='cpe歷屆考題-參考解答'){
      const list=document.querySelector('.cp-original')
      if(list)list.open=true
    }
    const search=link.hash==='#cpe-db'||link.hash==='#larp-search'
    const field=search&&document.querySelector(link.hash==='#cpe-db'?'#cpe-db input[type=search]':'#larp-db input[type=search]')
    if(field){
      e.preventDefault()
      if(location.hash!==link.hash)location.hash=link.hash
      target.scrollIntoView({block:'start'})
      field.focus({preventScroll:true})
    }else{
      target.setAttribute('tabindex','-1')
      target.focus({preventScroll:true})
    }
  })
  document.addEventListener('keydown',e=>{
    const menu=document.querySelector('.ph-jump details[open]')
    if(menu&&e.key==='Escape'){
      menu.open=false
      menu.querySelector('summary').focus()
    }
  })
  document.addEventListener('pjax:complete',refresh)
  refresh()
})()
