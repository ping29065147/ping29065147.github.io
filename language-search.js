// All editions share one Pagefind index. Rank and group articles before
// paging so a single problem never fills the first screen with translations.
;(()=>{
  const trigger=document.querySelector('#rightNav .search')
  if(!trigger)return
  const {current,locales}=window.PH_I18N
  const byKey=new Map(locales.map(locale=>[locale.key,locale]))
  const messages={
    zh:{
      title:'搜尋文章',close:'關閉搜尋',language:'文章語言',all:'全部 · 繁中優先',
      placeholder:'輸入主題、文章標題或題號',loading:'搜尋中…',
      count:n=>'找到 '+n+' 篇文章',none:'找不到符合的文章，請試試其他關鍵字或調整語言篩選。',
      more:'顯示更多結果',failed:'目前無法載入搜尋結果，請稍後再試。'
    },
    en:{
      title:'Search articles',close:'Close search',language:'Article language',all:'All · English first',
      placeholder:'Search by topic, title or problem number',loading:'Searching…',
      count:n=>n===1?'1 result':n+' results',none:'No articles found. Try a different keyword or change the language filter.',
      more:'Show more results',failed:'Could not load search results. Please try again.'
    },
    'zh-cn':{
      title:'搜索文章',close:'关闭搜索',language:'文章语言',all:'全部 · 简中优先',
      placeholder:'输入主题、文章标题或题号',loading:'搜索中…',
      count:n=>'找到 '+n+' 篇文章',none:'未找到相关文章，请尝试其他关键词或切换语言。',
      more:'显示更多结果',failed:'暂时无法加载搜索结果，请稍后重试。'
    },
    ja:{
      title:'記事を検索',close:'検索を閉じる',language:'記事の言語',all:'すべて · 日本語優先',
      placeholder:'キーワード、記事名、問題番号で検索',loading:'検索中…',
      count:n=>n+' 件の記事が見つかりました',none:'記事が見つかりません。キーワードや言語を変えてお試しください。',
      more:'さらに表示',failed:'検索結果を読み込めませんでした。もう一度お試しください。'
    },
    ko:{
      title:'글 검색',close:'검색 닫기',language:'글 언어',all:'전체 · 한국어 우선',
      placeholder:'주제, 글 제목 또는 문제 번호로 검색',loading:'검색 중…',
      count:n=>'검색 결과 '+n+'건',none:'검색 결과가 없습니다. 검색어나 언어를 바꿔 보세요.',
      more:'결과 더 보기',failed:'검색 결과를 불러올 수 없습니다. 잠시 후 다시 시도해 주세요.'
    },
    es:{
      title:'Buscar artículos',close:'Cerrar búsqueda',language:'Idioma de los artículos',all:'Todos · Español primero',
      placeholder:'Tema, título o número de problema',loading:'Buscando…',
      count:n=>n===1?'1 resultado':n+' resultados',none:'No se encontraron artículos. Prueba con otra palabra clave o cambia de idioma.',
      more:'Mostrar más resultados',failed:'No se pudieron cargar los resultados. Inténtalo de nuevo.'
    }
  }
  const text=messages[current.key]||{...messages.en,all:'All · '+current.label+' first'}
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
  // Only a complete number and a recognized programming language qualify.
  // Keep actual titles, dates, decimals and unrelated free text searchable.
  function codeQuery(term){
    const parts=term.match(/^((?:(?:uva|leetcode)\s*[-–—]?\s*)?#?\s*\d{1,6})\s+(c\+\+|cpp|c|java|python(?:\s*3)?|py3?)$/i)
    if(!parts)return null
    const key=parts[2].toLowerCase()
    return {...problemQuery(parts[1]),panel:key.startsWith('py')?'python':key==='c++'?'cpp':key}
  }
  function guideQuery(term){
    const name=term.match(/^(?:steam\s+)?a\s*=\s*b(.*)$/i)
    if(!name)return null
    const rest=name[1].trim().replace(/^(?:攻略法?|解答|線上攻略|线上攻略|공략|gu[ií]a|guide|walkthrough|solutions?|game|steam)\s*/i,'')
    if(!rest)return {level:null}
    const level=rest.match(/^(?:(?:level|stage|chapter|nivel|關卡|关卡|ステージ|레벨)\s*)?#?(\d{1,2})\s*[-–—−]\s*(\d{1,2})(?:\s*(?:攻略|解答|공략|gu[ií]a|guide|walkthrough|solution))?$/i)
    return level&&{level:Number(level[1])+'-'+Number(level[2])}
  }
  function searchTerm(raw){
    const normalized=raw.normalize('NFKC').trim()
    // Bare A=B otherwise matches hundreds of unrelated code snippets.
    const guide=guideQuery(normalized)
    if(guide)return guide.level?'A=B '+guide.level:'A = B Steam'
    const request=normalized.replace(/(?:題解|题解|解題|解题|解答|解説|풀이|solutions?|soluci[oó]n)$/i,'').trimEnd()
    if(codeQuery(request))return request
    if(/^cpe\s*(?:歷屆|历届)?\s*(?:考題|考题|試題|试题|題庫|题库|考古題|考古题|past exams?|(?:problem )?archive|過去問|기출문제|exámenes anteriores)$/i.test(normalized))return 'CPE'
    const short=request!==normalized&&problemQuery(request)
    const problem=short?.platform&&!short.title?short:problemQuery(normalized)
    if(problem){
      const {platform,id,title}=problem
      if(!platform)return id
      const separator=platform==='UVa'?' - ':'. '
      raw=platform+' '+id+(title?separator+title:'')
    }
    // Pagefind only applies word segmentation automatically on CJK pages
    // whose browser locale requests it. A reader may search in any language.
    if(!/^(zh|ja)(-|$)/i.test(current.lang)&&/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(raw)&&typeof Intl.Segmenter==='function'){
      const words=new Intl.Segmenter('zh-TW',{granularity:'word'})
      return Array.from(words.segment(raw),word=>word.segment).join(' ')
    }
    return raw
  }
  let editions,methods
  async function methodIds(term){
    const word=term.trim().normalize('NFKC')
    const key=word==='BIT'?'fenwick':word.toLowerCase().replace(/[\s_./–—’'-]+/g,'')
    if(!key||key.length>96)return []
    // These keys come from the CPE archive. Don't make every visitor load
    // the archive itself, and keep ordinary full-text search working offline.
    if(!methods)methods=fetch('/pagefind/methods.json',{cache:'no-cache'})
      .then(response=>response.ok?response.json():null).catch(()=>null)
    const dict=await methods
    if(!dict){methods=null;return []}
    return Object.hasOwn(dict,key)&&Array.isArray(dict[key])?dict[key]:[]
  }
  function anchored(fragment,anchor){
    if(!anchor)return fragment
    const label=anchor.text.replace(/^#\s*/,'')
    const chapter=anchor.element==='h3'
    // The article's introduction is unrelated to a specific A=B level.
    // Keep the result concise without exposing the solution in the snippet.
    const title=chapter?'A=B · '+label:fragment.meta.title+' · '+label
    return {...fragment,url:fragment.url+'#'+encodeURIComponent(anchor.id),
      meta:{...fragment.meta,title},excerpt:chapter?fragment.meta.title:fragment.excerpt,sub_results:[]}
  }
  async function findLevel(index,level,language){
    // Consult actual translated headings. Never guess a slug or manufacture a
    // link for a missing level. The original English URL is kept by Pagefind.
    const lang=language||current.key
    const {results}=await index.search('A = B Steam',{filters:{Language:lang}})
    const hit=results[0]
    if(!hit)return []
    const fragment=await hit.data()
    if(window.PH_I18N.original(fragment.url)!==window.PH_I18N.zhGuide)return []
    const anchor=fragment.anchors.find(a=>a.element==='h3'&&a.id.startsWith(level+'-'))
    if(!anchor)return []
    const ids=await editionMap()
    return [{lang,id:ids?.[hit.id]?.[0]??hit.id,result:{...hit,data:async()=>anchored(fragment,anchor)}}]
  }
  function editionMap(){
    // Only the compact fragment ID map is fetched up front. Result snippets
    // and their code blocks are fetched five at a time when actually shown.
    if(!editions)editions=fetch('/pagefind/editions.json',{cache:'no-cache'})
      .then(response=>response.ok?response.json():null)
      .catch(()=>null)
    return editions
  }
  async function rankedResults(index,term,language){
    const level=guideQuery(term)?.level
    if(level)return findLevel(index,level,language)
    const code=codeQuery(term)
    const problem=code||problemQuery(term)
    const exact=problem?(problem.platform?[problem.platform.toLowerCase()]:['uva','leetcode']):[]
    const idsByMethod=problem||term==='A = B Steam'||/^cpe$/i.test(term)?[]:await methodIds(term)
    const facets=exact.map(platform=>platform+'-'+problem.id)
    if(idsByMethod.length)facets.push({any:idsByMethod.map(id=>'uva-'+id)})
    // For full titles require a text match as before. A language suffix or
    // algorithm alias needn't occur verbatim in the article. In all cases
    // keep other Pagefind hits below the exact results.
    facets.push(null)
    const query=async lang=>Promise.all(facets.map(key=>{
      const filters={}
      if(lang)filters.Language=lang
      if(key)filters.Problem=key
      return index.search(key&&(code||idsByMethod.length)?null:term,{filters})
    }))
    function collect(groups,language,ids){
      const rows=new Map()
      for(const [i,{results}] of groups.entries()){
        const preferred=[],other=[]
        for(const result of results){
          const [id,lang]=ids?ids[result.id]:[result.id,language]
          const bucket=lang===current.key?preferred:other
          let hit=result
          if(code&&facets[i]){
            hit={...result,data:async()=>{
              const fragment=await result.data()
              return anchored(fragment,fragment.anchors.find(a=>a.id==='solution-'+code.panel))
            }}
          }
          bucket.push({id,lang,result:hit})
        }
        // Preserve Pagefind's relevance ranking inside each group.
        for(const row of preferred.concat(other))if(!rows.has(row.id))rows.set(row.id,row)
      }
      return [...rows.values()]
    }
    if(language)return collect(await query(language),language)
    const [groups,ids]=await Promise.all([query(),editionMap()])
    if(ids&&groups.every(group=>group.results.every(hit=>byKey.has(ids[hit.id]?.[1])))){
      return collect(groups,null,ids)
    }
    // During deployment the index and map may be from different builds.
    // Fall back to one matching language without guessing a result's URL.
    editions=null
    for(const locale of [current,...locales.filter(item=>item.key!==current.key)]){
      const rows=collect(await query(locale.key),locale.key)
      if(rows.length)return rows
    }
    return []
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
    const locale=byKey.get(lang)
    card.lang=locale.lang
    const title=make('a',fragment.meta.title,'ps-title')
    title.href=resultPath(fragment.url)
    const badge=make('span',locale.label,'ps-language')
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
    for(const locale of locales){
      const option=new Option(locale.label,locale.key)
      option.lang=locale.lang
      filter.add(option)
    }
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
