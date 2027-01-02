(()=>{
  if(window.pingRoutes)return
  window.pingRoutes=true
  const key='ping-notes-list'
  // The highlighter replaces each pre with a custom element, including on
  // PJAX navigation. Page styles cannot reach the tokens in its shadow root.
  window.customElements?.whenDefined('code-block').then(()=>{
    const t=label=>window.PH_UI?.t(label)||label
    function setupCopy(root,button){
      button.type='button'
      button.title=t('複製程式碼')
      button.setAttribute('aria-label',button.title)
      const status=document.createElement('span')
      status.className='copy-status'
      status.setAttribute('role','status')
      status.setAttribute('aria-atomic','true')
      button.before(status)
      let clear
      // The theme only changes the icon on success and throws on denial.
      // Handle the write once, with visible and spoken feedback in both cases.
      button.addEventListener('click',async event=>{
        event.stopImmediatePropagation()
        const pre=root.querySelector('.codeblock pre')
        clearTimeout(clear)
        status.textContent=''
        try{
          await navigator.clipboard.writeText(pre.textContent)
          status.textContent=t('已複製')
        }catch{
          status.textContent=t('複製失敗，請手動複製')
        }
        clear=setTimeout(()=>{status.textContent=''},4000)
      },true)
    }
    function styleCode(block){
      const root=block.shadowRoot
      if(!root||root.querySelector('style[data-code-scroll]'))return
      const style=document.createElement('style')
      style.dataset.codeScroll=''
      style.textContent=`
        .codeblock pre{box-sizing:border-box;max-width:100%;overflow-x:auto}
        .codeblock pre,.codeblock pre *{white-space:pre;line-break:auto;overflow-wrap:normal;word-break:normal}
        .codeblock pre code{width:max-content;min-width:100%}
        .codeblock pre:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
        .codeblock .header{display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:0 .25rem 0 0;min-height:44px}
        .codeblock .header .float-left>div{margin-top:0}
        .codeblock .header .float-right{padding:0;align-items:center;min-width:0}
        .codeblock .header button{width:44px;height:44px;flex:none;mask-size:18px 18px;mask-position:center;scroll-margin-top:4.5rem}
        .codeblock .header .float-right:has(button:focus-visible){outline:2px solid currentColor;outline-offset:-3px;border-radius:.5rem}
        .codeblock .header .copy-status{font:500 .84rem/1.4 system-ui,sans-serif;word-break:normal;overflow-wrap:anywhere;padding-block:.3rem}
      `
      root.append(style)
      const copy=root.querySelector('.codeblock .header button')
      if(copy)setupCopy(root,copy)
    }
    document.querySelectorAll('code-block').forEach(styleCode)
    // ShokaX mounts one replacement directly for each source code block.
    new MutationObserver(changes=>{
      for(const change of changes)for(const node of change.addedNodes)
        if(node.localName==='code-block')styleCode(node)
    }).observe(document.body,{childList:true,subtree:true})
  })
  const toggle=document.querySelector('#nav button.lines')
  const sidebar=document.getElementById('sidebar')
  const theme=document.querySelector('#rightNav .theme button')
  // The header clones the sidebar menu. Clones keep attributes, not listeners.
  // Wire each actual trigger once and give each copy a distinct controls ID.
  const wired=new WeakSet()
  function setupMenu(menu,drawer){
    if(!menu)return
    let serial=0
    function prepare(){
      for(const item of menu.querySelectorAll(':scope > .dropdown')){
        const trigger=item.querySelector(':scope > a')
        const list=item.querySelector(':scope > .submenu')
        if(!trigger||!list||wired.has(trigger))continue
        wired.add(trigger)
        list.id='ph-'+(drawer?'drawer':'nav')+'-submenu-'+(++serial)
        trigger.setAttribute('role','button')
        trigger.setAttribute('aria-controls',list.id)
        const expanded=()=>trigger.getAttribute('aria-expanded')==='true'
        const show=value=>trigger.setAttribute('aria-expanded',String(value))
        const activeSection=()=>drawer&&item.classList.contains('expand')
        show(activeSection())
        if(drawer){
          // The theme marks the current section after startup and on navigation.
          new MutationObserver(()=>show(activeSection())).observe(item,{attributeFilter:['class']})
        }
        let hover=false
        item.addEventListener('pointerenter',event=>{
          if(drawer||event.pointerType!=='mouse')return
          hover=true
          show(true)
        })
        item.addEventListener('pointerleave',()=>{
          if(drawer)return
          hover=false
          if(!list.contains(document.activeElement))show(false)
        })
        trigger.addEventListener('click',event=>{
          event.preventDefault()
          show((hover&&event.detail>0)||!expanded())
        })
        item.addEventListener('keydown',event=>{
          if(event.altKey||event.metaKey||event.ctrlKey)return
          if(event.key==='Escape'&&expanded()){
            event.preventDefault()
            show(false)
            trigger.focus()
          }else if((event.key===' '||event.key==='Enter')&&event.target===trigger){
            event.preventDefault()
            if(!event.repeat)show(!expanded())
          }else if(event.key==='ArrowDown'||event.key==='ArrowUp'){
            const links=[...list.querySelectorAll('a[href]')]
            if(!links.length)return
            event.preventDefault()
            const index=links.indexOf(document.activeElement)
            const next=event.key==='ArrowDown'?index+1:(index<=0?links.length:index)-1
            show(true)
            links[next%links.length].focus()
          }
        })
        const dismiss=event=>{
          if(expanded()&&!item.contains(event.target))show(false)
        }
        if(!drawer){
          document.addEventListener('focusin',dismiss)
          document.addEventListener('pointerdown',dismiss)
        }else{
          new MutationObserver(()=>{
            if(!sidebar.classList.contains('on'))show(activeSection())
          }).observe(sidebar,{attributeFilter:['class']})
        }
        matchMedia('(max-width:820px)').addEventListener('change',()=>show(activeSection()))
      }
    }
    new MutationObserver(prepare).observe(menu,{childList:true})
    prepare()
  }
  setupMenu(document.querySelector('#nav .menu'),false)
  setupMenu(sidebar?.querySelector('.overview .menu'),true)
  // ShokaX also changes these states after transitions, on resize and when
  // the OS changes its colour scheme. Mirror the real state, not the click.
  if(theme){
    const syncTheme=()=>theme.setAttribute('aria-pressed',String(document.documentElement.dataset.theme==='dark'))
    new MutationObserver(syncTheme).observe(document.documentElement,{attributeFilter:['data-theme']})
    syncTheme()
  }
  if(toggle&&sidebar){
    // ShokaX creates the sidebar controls dynamically. Keep its panel
    // activation and icons, and give each control a native keyboard target.
    function syncTabs(){
      for(const item of sidebar.querySelectorAll('.tab .item')){
        let button=item.querySelector('button')
        if(!button){
          const label=item.querySelector('span')
          if(!label)continue
          button=document.createElement('button')
          button.type='button'
          button.title=label.textContent
          button.setAttribute('aria-label',label.textContent)
          label.setAttribute('aria-hidden','true')
          item.append(button)
        }
        button.setAttribute('aria-pressed',String(item.classList.contains('active')))
      }
    }
    const inner=sidebar.querySelector('.inner')
    if(inner)new MutationObserver(changes=>{
      if(changes.some(c=>c.target===inner||c.target.matches('.tab .item')))syncTabs()
    }).observe(inner,{childList:true,subtree:true,attributeFilter:['class']})
    syncTabs()
    // The theme creates the floating tools after it loads. Keep its click
    // handlers on the parents, including the live scroll percentage.
    const header=document.getElementById('header')
    const quick=document.getElementById('quick')
    let drawerButton,opener
    function toolButtons(){
      const tool=header.querySelector('#tool')
      if(!tool)return false
      const labels={contents:quick.dataset.contents,chat:quick.dataset.chat,
        'back-to-top':quick.querySelector('.up button').title}
      for(const [name,label] of Object.entries(labels)){
        const item=tool.querySelector('.item.'+name)
        if(!item||item.querySelector('button'))continue
        if(name==='chat'&&!document.getElementById('comments')){
          item.hidden=true
          continue
        }
        const button=document.createElement('button')
        button.type='button'
        button.title=label
        button.setAttribute('aria-label',label)
        if(name==='contents'){
          drawerButton=button
          button.setAttribute('aria-controls','sidebar')
          button.setAttribute('aria-expanded',String(sidebar.classList.contains('on')))
        }
        button.append(...item.childNodes)
        item.append(button)
      }
      return true
    }
    if(header&&quick&&!toolButtons()){
      const observer=new MutationObserver(()=>{if(toolButtons())observer.disconnect()})
      observer.observe(header,{childList:true})
    }
    const syncDrawer=()=>{
      const open=sidebar.classList.contains('on')
      drawerButton?.setAttribute('aria-expanded',String(open))
      if(toggle.getAttribute('aria-expanded')===String(open))return
      toggle.setAttribute('aria-expanded',String(open))
      if(open){
        opener=drawerButton&&document.activeElement===drawerButton?drawerButton:toggle
        const first=[...sidebar.querySelectorAll('.panel.active a[href],.panel.active button')].find(el=>el.getClientRects().length)
        if(first)first.focus({preventScroll:true})
      }else if(sidebar.contains(document.activeElement)||document.activeElement===document.body){
        const target=opener?.getClientRects().length?opener:toggle
        target.focus({preventScroll:true})
      }
    }
    new MutationObserver(syncDrawer).observe(sidebar,{attributeFilter:['class']})
    syncDrawer()
    document.addEventListener('keydown',event=>{
      if(event.defaultPrevented||!sidebar.classList.contains('on')||document.querySelector('dialog[open],.ph-language details[open]'))return
      if(event.key==='Escape'){
        event.preventDefault()
        // syncDrawer restores the originating button after the drawer closes.
        toggle.click()
      }else if(event.key==='Tab'&&!event.ctrlKey&&!event.altKey&&!event.metaKey){
        const items=[...sidebar.querySelectorAll('a[href],button,summary,input,select,textarea,[tabindex]')]
          .filter(el=>el.tabIndex>=0&&!el.disabled&&el.getClientRects().length&&getComputedStyle(el).visibility==='visible')
        const i=items.indexOf(document.activeElement)
        if(i<0||(event.shiftKey?i===0:i===items.length-1)){
          event.preventDefault()
          const target=(event.shiftKey?items.at(-1):items[0])||toggle
          target.focus()
        }
      }
    })
  }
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
  // Tab can leave the last chapter without a click. Do not leave the
  // absolute-positioned list covering the newly focused article link.
  document.addEventListener('focusin',event=>{
    const menu=document.querySelector('.ph-jump details[open]')
    if(menu&&!menu.contains(event.target))menu.open=false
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
