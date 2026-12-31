const live=location.origin==='https://www.pinghenotes.com'
async function initWaline(){
  if(!live&&!['http://localhost:4000','http://127.0.0.1:4000'].includes(location.origin))return
  const box=document.querySelector('#comments')
  const recent=document.querySelector('.rpost')
  if(!box&&!recent)return
  const serverURL=live?'https://pinghe-waline.pinghe-waline-preview.workers.dev':'http://127.0.0.1:8360'
  const site=window.PH_I18N
  const en=document.documentElement.lang==='en'
  const lang=en?'en-US':document.documentElement.lang
  const ui=(zh,english)=>window.PH_UI?.variants(zh).length>1 ? window.PH_UI.t(zh) : (en?english:zh)
  const oldGuide='/game/a-equals-b-en/'
  function discussionPath(pathname){
    const path=pathname.replace(/index\.html$/,'')
    return path===oldGuide ? oldGuide : (site?.original(path) || path.replace(/^\/en\//,'/'))
  }
  const note=document.createElement('p')
  note.className='waline-preview'
  note.textContent=live?ui('留言將公開顯示，請勿填寫私人資料。','Anyone can read your comment. Please keep personal information private.'):
    ui('正在連接測試留言服務…','Connecting to the test comment service…')
  if(box)box.prepend(note)
  try{
    let cloud=false
    if(!live){
      const status=await fetch(serverURL+'/preview-status',{cache:'no-store',signal:AbortSignal.timeout(5000)})
      if(!status.ok)throw Error('Preview proxy unavailable')
      cloud=(await status.json()).mode==='cloud'
      note.textContent=cloud?
        ui('雲端留言測試 · 暱稱及留言會儲存在測試用 Cloudflare D1，不會發布到正式網站。','Cloud preview · Your nickname and comment will be stored in the Cloudflare D1 test database. They won’t appear on the live site.'):
        ui('本機留言測試 · 留言只儲存在這台電腦，不會發布到正式網站。','Local preview · Comments stay on this computer and won’t appear on the live site.')
    }
    const {init,getRecentComment}=await import('/vendor/waline.js')
    async function recentComments(){
      const latest=await getRecentComment({serverURL,lang,count:5,signal:AbortSignal.timeout(10000)})
      if(recent&&latest.length){
        const section=document.createElement('div')
        section.className='rpost'
        const heading=document.createElement('h2')
        heading.textContent=ui('最新留言','Recent comments')+
          (live?'':cloud?ui('（雲端測試）',' (cloud preview)'):ui('（本機）',' (local preview)'))
        section.append(heading,document.createElement('ul'))
        for(const item of latest){
          const url=new URL(item.url,location.origin)
          if(url.origin!==location.origin)continue
          // Link to the locale only when it shares the same discussion.
          const base=discussionPath(url.pathname)
          const target=site?.localize(base,site.current.key)
          url.pathname=target && discussionPath(target)===base ? target : base
          const li=document.createElement('li'),a=document.createElement('a')
          li.className='item'
          url.hash=String(item.objectId)
          a.href=url.href
          a.textContent=item.nick+' · '+String(item.orig||'').slice(0,55)
          li.append(a)
          section.querySelector('ul').append(li)
        }
        recent.after(section)
      }
    }
    if(recent)recentComments().catch(()=>console.warn('Recent comments unavailable'))
    if(!box)return
    const el=document.createElement('div')
    box.append(el)
    // Keep existing A=B threads separate. All other translations use the original post.
    init({el,serverURL,lang,path:discussionPath(location.pathname),
      login:'disable',meta:['nick'],requiredMeta:['nick'],emoji:false,
      imageUploader:false,search:false,pageview:false,comment:false,reaction:false,like:false,noRss:true,
      wordLimit:1500,pageSize:10,dark:'html[data-theme="dark"]',
      locale:{placeholder:ui('寫下想法或提問…','Share a thought or ask a question…'),
        submit:live?ui('送出留言','Post comment'):cloud?ui('送出測試留言','Post test comment'):ui('送出本機留言','Save locally'),
        nick:ui('暱稱','Nickname')}})
  }catch(e){
    note.textContent=live?ui('留言服務暫時無法連線，請稍後再試。','Comments are temporarily unavailable. Please try again later.'):
      ui('測試留言服務尚未就緒。請啟動 preview.cmd，稍後重新整理。','Comment preview unavailable. Start preview.cmd, then refresh the page.')
    console.warn('Waline unavailable',e.message)
  }
}
// Load the discussion client once, when the reader approaches either widget.
function scheduleComments(){
  const targets=[document.querySelector('#comments'),document.querySelector('.rpost')].filter(Boolean)
  if(!targets.length)return
  let started=false,observer
  function start(){
    if(started)return
    started=true
    observer?.disconnect()
    window.removeEventListener('hashchange',deep)
    const css=document.createElement('link')
    css.rel='stylesheet'
    css.href='/vendor/waline.css'
    document.head.insertBefore(css,document.querySelector('link[href^="/preview.css"]'))
    initWaline()
  }
  function deep(){
    const id=location.hash.slice(1)
    if(id==='comments'||id==='comment'||/^(?:waline-|comment-)?[a-f0-9-]{16,}$/i.test(id)||/^\d+$/.test(id))start()
  }
  if(!window.IntersectionObserver)return start()
  observer=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting))start()
  },{rootMargin:'650px 0px'})
  for(const node of targets)observer.observe(node)
  window.addEventListener('hashchange',deep)
  deep()
}
scheduleComments()
const trigger=document.querySelector('#rightNav .search')
if(trigger){
  trigger.setAttribute('role','button')
  trigger.setAttribute('aria-label',window.PH_UI?.t('搜尋文章') || (document.documentElement.lang==='en'?'Search articles':'搜尋文章'))
  trigger.tabIndex=0
  trigger.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();trigger.click()}})
}

// One delegated listener per interaction, across dynamically created CPE/LARP controls.
;(()=>{
  const production=location.origin==='https://www.pinghenotes.com' && window.__pingHeGA===true
  const debug=['localhost','127.0.0.1'].includes(location.hostname)&&new URLSearchParams(location.search).get('ga_debug')==='1'
  if((!production&&!debug)||window.__pingEvents)return
  window.__pingEvents=true
  const en=document.documentElement?.lang==='en'
  let output,log=[]
  const logKey='ping-event-preview'
  const renderLog=()=>{
    output.textContent=log.join('\n')||(en?'Interact with the page to see events.':'操作頁面後，事件會顯示在這裡。')
    output.scrollTop=0
  }
  if(debug){
    const panel=document.createElement('details')
    panel.id='ping-event-preview'
    panel.style.cssText='position:fixed;left:8px;bottom:8px;z-index:99999;background:#222734;color:white;padding:10px 14px;border-radius:10px;max-width:calc(100vw - 20px);font:13px/1.6 system-ui;box-sizing:border-box'
    const title=document.createElement('summary')
    title.textContent=en?'Event preview · Local only':'事件預覽 · 僅限本機'
    title.style.cursor='pointer'
    output=document.createElement('div')
    output.style.cssText='max-height:30vh;overflow:auto;overflow-wrap:anywhere;width:min(380px,80vw);white-space:pre-wrap'
    try{log=JSON.parse(sessionStorage.getItem(logKey)||'[]')}catch{}
    if(!Array.isArray(log))log=[]
    const clear=document.createElement('button')
    clear.type='button'
    clear.textContent=en?'Clear history':'清除紀錄'
    clear.style.cssText='font:inherit;background:none;border:none;cursor:pointer;color:#ffd2df;padding:6px 0'
    clear.onclick=()=>{
      log=[]
      try{sessionStorage.removeItem(logKey)}catch{}
      renderLog()
    }
    renderLog()
    panel.append(title,output,clear)
    document.body.append(panel)
    panel.open=true
  }
  function send(name,params){
    if(debug){
      log.unshift(name+'  '+JSON.stringify(params))
      log.length=Math.min(20,log.length)
      try{sessionStorage.setItem(logKey,JSON.stringify(log))}catch{}
      renderLog()
    }else if(production&&typeof window.gtag==='function'){
      window.gtag('event',name,params)
    }
  }
  // These aggregate events must not inherit the current article or referrer
  // from the release tag. The local panel shows only the custom dimensions.
  function aggregate(name,params){
    try{
      send(name,debug?params:{...params,page_location:'https://www.pinghenotes.com',page_title:'',page_referrer:''})
    }catch{} // An unavailable analytics client must never break the UI.
  }
  const searchTypes=new Set(['problem','code','archive','cpp','guide','larp','text'])
  window.PH_SEARCH_METRICS={
    results(type,count,ms){
      if(!searchTypes.has(type))return
      const failed=count===null
      if(!failed&&(!Number.isSafeInteger(count)||count<0||!Number.isFinite(ms)))return
      aggregate('site_search_results',{
        search_type:type,
        result_count:failed?'error':!count?'zero':count===1?'one':count<=5?'2_5':count<=20?'6_20':'21_plus',
        first_wait:failed?'unavailable':ms<500?'under_500ms':ms<1000?'500_999ms':ms<2000?'1000_1999ms':'2s_plus'
      })
    },
    select(type,rank){
      if(!searchTypes.has(type)||!Number.isSafeInteger(rank)||rank<1)return
      aggregate('site_search_select',{
        search_type:type,
        result_position:rank===1?'first':rank<=3?'2_3':rank<=5?'4_5':rank<=10?'6_10':'11_plus'
      })
    }
  }
  function languageMetrics(site){
    const key='ping-language-handoff'
    const known=new Set(['zh','zh-cn','en','ja','ko','es'])
    const current=site.current.key
    if(!known.has(current))return
    const seconds=()=>Math.floor(Date.now()/1000)
    const article=document.querySelector('article[data-pagefind-body] .body.md')
    const original=site.original(location.pathname)
    document.addEventListener('click',event=>{
      if(event.defaultPrevented||event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
      const link=event.target.closest('.ph-language a[data-locale]')
      const to=link?.dataset.locale
      if(!known.has(to)||current===to||link.origin!==location.origin||link.target||link.hasAttribute('download'))return
      if(link.pathname!==site.localize(original,to))return
      let followup=article?'unavailable':'listing'
      if(article)try{
        // Never store the article, a query or a visitor identifier.
        sessionStorage.setItem(key,JSON.stringify([current,to,seconds()]))
        followup='article'
      }catch{}
      aggregate('language_switch',{from_locale:current,to_locale:to,followup})
    })
    // Consume on the very next page, even if validation fails. Compare the
    // same-origin referring article locally, never in storage or event data.
    let from,to,at
    try{
      const pending=sessionStorage.getItem(key)
      if(!pending)return
      sessionStorage.removeItem(key)
      ;[from,to,at]=JSON.parse(pending)
      const age=seconds()-at
      if(!known.has(from)||from===current||to!==current||!Number.isSafeInteger(at)||age<0||age>30)return
      if(!article||!window.IntersectionObserver||!document.referrer)return
      const ref=new URL(document.referrer)
      if(ref.origin!==location.origin||ref.pathname!==site.localize(original,from))return
    }catch{return}
    // One continuous ten-second view in the first two minutes. Time spent
    // hidden or away from the article cannot qualify as continued reading.
    let visible=false,timer,done=false,searchObserver
    // A modal obscures the article without changing its intersection.
    // Watch the open attribute so Esc, backdrop clicks and result clicks all
    // restart a full reading interval when the search dialog closes.
    const canRead=()=>!done&&visible&&document.visibilityState==='visible'&&!document.querySelector('#pagefind[open]')
    function watchSearch(){
      const dialog=document.querySelector('#pagefind')
      if(done||!dialog||!window.MutationObserver)return
      searchObserver=new window.MutationObserver(update)
      searchObserver.observe(dialog,{attributes:true,attributeFilter:['open']})
    }
    if(!document.querySelector('#pagefind')&&document.readyState!=='complete')document.addEventListener('DOMContentLoaded',watchSearch,{once:true})
    else watchSearch()
    const observer=new IntersectionObserver(entries=>{
      visible=entries[entries.length-1].isIntersecting
      update()
    })
    const expiry=setTimeout(stop,120000)
    function stop(){
      done=true
      clearTimeout(timer)
      clearTimeout(expiry)
      observer.disconnect()
      searchObserver?.disconnect()
      document.removeEventListener('DOMContentLoaded',watchSearch)
      document.removeEventListener('visibilitychange',update)
      window.removeEventListener('pagehide',stop)
    }
    function update(){
      clearTimeout(timer)
      if(!canRead())return
      timer=setTimeout(()=>{
        if(!canRead())return
        stop()
        aggregate('language_read',{from_locale:from,to_locale:to})
      },10000)
    }
    observer.observe(article)
    document.addEventListener('visibilitychange',update)
    window.addEventListener('pagehide',stop)
  }
  if(window.PH_I18N)languageMetrics(window.PH_I18N)
  function problem(path){
    const source=window.PH_I18N?.original(path) || path.replace(/^\/en\//,'/')
    return source.match(/^\/uva-(\d+)-/i)?.[1] || source.match(/^\/leetcode\/(LeetCode-\d+)-/i)?.[1]
  }
  // Count the language actually visible on first reaching the switcher.
  // Initial selection and saved preferences are not manual switches.
  document.addEventListener('DOMContentLoaded',()=>{
    const bar=document.querySelector('.solution-options')
    if(!bar||!window.IntersectionObserver)return
    const seen=new IntersectionObserver(entries=>{
      if(!entries.some(e=>e.isIntersecting))return
      const selected=bar.querySelector('[aria-pressed="true"]')
      if(!selected)return
      seen.disconnect()
      send('code_view',{problem_id:problem(location.pathname),code_lang:selected.dataset.lang})
    })
    seen.observe(bar)
  },{once:true})
  function filter(name,value){
    send('cpe_filter',{filter_type:name,filter_value:value||'all'})
  }
  document.addEventListener('click',e=>{
    const el=e.target.closest('a,button')
    if(!el)return
    if(el.matches('.ph-topics a')){
      const topic=['cpe','larp','cpp','game'][[...el.parentNode.children].indexOf(el)]
      if(topic)send('home_topic',{topic})
    }else if(el.matches('.cp-results a,.cp-related a')){
      const next=problem(el.pathname)
      if(!next)return
      if(el.matches('.cp-results a'))send('cpe_solution',{problem_id:next})
      else send('cpe_related',{problem_id:problem(location.pathname),target_id:next})
    }else if(el.matches('.solution-options button[data-lang]')&&el.getAttribute('aria-pressed')!=='true'){
      send('code_language',{problem_id:problem(location.pathname),code_lang:el.dataset.lang})
    }else if(el.matches('#larp-db .lr-types button')){
      send('larp_filter',{filter_type:'genre',filter_value:el.dataset.genre||'all'})
    }else if(el.matches('.cp-reset'))filter('reset','all')
    else if(el.matches('.cp-pills button')){
      const value=el.dataset.filter
      filter('year',el.getAttribute('aria-pressed')==='true'?'all':value)
    }
  },true)
  document.addEventListener('change',e=>{
    const el=e.target
    if(el.matches('.cp-positions input'))filter('position',[...document.querySelectorAll('.cp-positions input:checked')].map(b=>b.value).join(','))
    else if(el.matches('.cp-once input'))filter('distinct',el.checked?'on':'off')
    else if(el.matches('.cp-fields select'))filter(el===document.querySelector('.cp-fields select')?'exam':'category',el.value)
    else if(el.matches('.cp-tools select'))filter('sort',['latest','oldest','number'][el.selectedIndex])
    else if(el.matches('.lr-filters select,.lr-tools select')){
      const field=['rating','role','venue','record','sort'][[...document.querySelectorAll('.lr-filters select,.lr-tools select')].indexOf(el)]
      if(field)send('larp_filter',{filter_type:field,filter_value:field==='venue'?(el.value?'selected':'all'):el.value||'all'})
    }else if(el.matches('.cp-search input,.lr-search input')&&el.value.trim()){
      send('database_search',{database:el.closest('#cpe-db')?'cpe':'larp'})
    }
  },true)
  // Count actual opens, not closes, initial deep links, or clicks that did not open a review.
  const requested=new WeakSet()
  document.addEventListener('click',e=>{
    const item=e.target.closest('details.lr-review > summary')?.parentElement
    const anchor=e.target.closest('a[href^="#lr-review-"]')
    const detail=item||(anchor&&document.getElementById(anchor.hash.slice(1)))
    if(detail&&!detail.open)requested.add(detail)
  },true)
  document.addEventListener('toggle',e=>{
    const el=e.target
    if(!requested.delete(el)||!el.open||!el.matches('details.lr-review[id^="lr-review-"]'))return
    const title=el.querySelector('summary .lr-book')?.textContent.trim()
    if(title)send('larp_review',{review_title:title.slice(0,90)})
  },true)
})()
