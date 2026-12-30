// Both languages share one Pagefind index. Rank the whole result set before
// paging it, and only request the excerpts readers can currently see.
;(()=>{
  const trigger=document.querySelector('#rightNav .search')
  if(!trigger)return
  const en=document.documentElement.lang==='en'
  const text=en?{
    title:'Search articles',close:'Close search',language:'Article language',
    all:'All · English first',zh:'Traditional Chinese only',english:'English only',
    placeholder:'Search by topic, title or problem number',loading:'Searching…',
    count:n=>n===1?'1 result':n+' results',none:'No articles found. Try a different keyword or change the language filter.',
    more:'Show more results',failed:'Could not load search results. Please try again.'
  }:{
    title:'搜尋文章',close:'關閉搜尋',language:'文章語言',
    all:'全部 · 繁中優先',zh:'僅繁體中文',english:'僅英文',
    placeholder:'輸入主題、文章標題或題號',loading:'搜尋中…',
    count:n=>'找到 '+n+' 篇文章',none:'找不到符合的文章，請試試其他關鍵字或調整語言篩選。',
    more:'顯示更多結果',failed:'目前無法載入搜尋結果，請稍後再試。'
  }
  function problemQuery(term){
    // A title must have both a platform and a separator. Leave ordinary
    // queries like "2026-12", "100 days" and "UVa 100.5" alone.
    const named=term.match(/^(uva|leetcode)\s*(?:[-–—]\s*)?(?:#\s*)?(\d{1,6})(?:\s*(?:[-–—:]|\.(?=\s))\s*(\S.*))?$/i)
    if(named)return {
      platform:named[1].toLowerCase()==='uva'?'UVa':'LeetCode',
      id:String(Number(named[2])),title:named[3]
    }
    const bare=term.match(/^(#?)\s*(\d{1,6})$/)
    return bare&&{id:bare[1]?String(Number(bare[2])):bare[2]}
  }
  function searchTerm(raw){
    const normalized=raw.normalize('NFKC').trim()
    // Bare A=B otherwise matches hundreds of unrelated code snippets.
    if(/^a\s*=\s*b$/i.test(normalized))return 'A = B Steam'
    const problem=problemQuery(normalized)
    if(problem){
      const {platform,id,title}=problem
      if(!platform)return id
      const separator=platform==='UVa'?' - ':'. '
      raw=platform+' '+id+(title?separator+title:'')
    }
    // Match the shared zh-TW index's word boundaries on English pages, too.
    if(en&&/\p{Script=Han}/u.test(raw)&&typeof Intl.Segmenter==='function'){
      const words=new Intl.Segmenter('zh-TW',{granularity:'word'})
      return Array.from(words.segment(raw),word=>word.segment).join(' ')
    }
    return raw
  }
  async function rankedResults(index,term,language){
    const order=language?[language]:en?['en','zh']:['zh','en']
    // Keep the full title in both searches. A facet only promotes an exact
    // match already present in the full-text results for that language.
    const problem=problemQuery(term)
    const exact=problem?(problem.platform?[problem.platform.toLowerCase()]:['uva','leetcode']):[]
    const groups=await Promise.all(order.map(async lang=>{
      const query=key=>index.search(term,{filters:key?{Language:lang,Problem:key}:{Language:lang}})
      const hits=await Promise.all([...exact.map(platform=>query(platform+'-'+problem.id)),query()])
      const rows=new Map()
      for(const group of hits){
        for(const result of group.results)if(!rows.has(result.id))rows.set(result.id,{lang,result})
      }
      return [...rows.values()]
    }))
    return groups.flat()
  }
  function resultPath(raw){
    const {pathname,hash}=new URL(raw,location.origin)
    // Each indexed hit has its own article URL and language badge.
    return pathname+hash
  }
  const make=(tag,content,css)=>{
    const el=document.createElement(tag)
    if(content)el.textContent=content
    if(css)el.className=css
    return el
  }
  // Only Pagefind's <mark> boundaries are markup. Keep code snippets as text.
  function excerpt(raw){
    const paragraph=make('p')
    const entities={'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'"}
    raw.split(/<\/?mark>/).forEach((part,i)=>{
      const value=part.replace(/&(?:amp|lt|gt|quot|#39);/g,key=>entities[key])
      paragraph.append(i%2?make('mark',value):value)
    })
    return paragraph
  }
  function render({lang,fragment}){
    const card=make('li')
    card.lang=lang==='en'?'en':'zh-Hant'
    const title=make('a',fragment.meta.title,'ps-title')
    title.href=resultPath(fragment.url)
    const badge=make('span',lang==='en'?'English':'繁體中文','ps-language')
    card.append(badge,title,excerpt(fragment.excerpt))
    const sections=fragment.sub_results.filter(part=>part.url.includes('#')).slice(0,3)
    for(const part of sections){
      const heading=make('a',part.title.replace(/^#\s*/,''),'ps-heading')
      heading.href=resultPath(part.url)
      card.append(heading)
    }
    return card
  }
  function install(){
    const dialog=make('dialog',null,'ph-search')
    dialog.id='pagefind'
    dialog.setAttribute('aria-labelledby','ps-label')
    const header=make('div',null,'ps-header')
    const label=make('label',text.title)
    label.id='ps-label'
    label.htmlFor='ps-query'
    const close=make('button','×','ps-close')
    close.type='button'
    close.setAttribute('aria-label',text.close)
    const input=make('input')
    input.type='search'
    input.id='ps-query'
    input.placeholder=text.placeholder
    input.autocomplete='off'
    input.autofocus=true
    const filter=make('select')
    filter.setAttribute('aria-label',text.language)
    filter.add(new Option(text.all,''))
    filter.add(new Option(text.zh,'zh'))
    filter.add(new Option(text.english,'en'))
    header.append(label,filter,close,input)
    const status=make('div',null,'ps-status')
    status.setAttribute('role','status')
    const pane=make('div',null,'ps-pane')
    const list=make('ol')
    const more=make('button',text.more,'ps-more')
    more.type='button'
    more.hidden=true
    pane.append(list,more)
    dialog.append(header,status,pane)
    document.body.append(dialog)
    let timer,version=0,results=[],shown=0
    async function load(id,append=false){
      more.disabled=true
      try{
        if(!append){
          const index=await import('/pagefind/pagefind.js')
          const rows=await rankedResults(index,searchTerm(input.value.trim()),filter.value)
          if(id!==version)return
          results=rows
          shown=0
        }
        const batch=await Promise.all(results.slice(shown,shown+5).map(async ({lang,result})=>
          ({lang,fragment:await result.data()})))
        if(id!==version)return
        status.textContent=results.length?text.count(results.length):text.none
        const cards=batch.map(render)
        list.append(...cards)
        shown+=cards.length
        more.hidden=shown>=results.length
        if(append)cards[0]?.querySelector('a')?.focus()
      }catch{
        if(id===version)status.textContent=text.failed
      }finally{
        if(id===version)more.disabled=false
      }
    }
    function refresh(){
      clearTimeout(timer)
      const id=++version
      list.replaceChildren()
      pane.scrollTop=0
      more.hidden=true
      status.textContent=''
      if(!input.value.trim())return
      status.textContent=text.loading
      timer=setTimeout(()=>load(id),180)
    }
    input.addEventListener('input',e=>{if(!e.isComposing)refresh()})
    input.addEventListener('compositionend',refresh)
    filter.addEventListener('change',refresh)
    more.addEventListener('click',()=>load(version,true))
    close.addEventListener('click',()=>dialog.close())
    list.addEventListener('click',e=>{if(e.target.closest('a'))dialog.close()})
    dialog.addEventListener('click',e=>{
      if(e.target!==dialog)return
      const box=dialog.getBoundingClientRect()
      if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()
    })
    dialog.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!e.isComposing){e.preventDefault();dialog.close()}
    })
    dialog.addEventListener('close',()=>trigger.setAttribute('aria-expanded','false'))
    trigger.setAttribute('aria-controls',dialog.id)
    trigger.setAttribute('aria-haspopup','dialog')
    trigger.setAttribute('aria-expanded','false')
    trigger.addEventListener('click',()=>{
      dialog.showModal()
      trigger.setAttribute('aria-expanded','true')
      input.focus()
    })
  }
  install()
})()
