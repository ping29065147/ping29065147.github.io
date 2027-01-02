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
      count:n=>'找到 '+n+' 筆結果',none:'找不到符合的文章，請試試其他關鍵字或調整語言篩選。',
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
      count:n=>'找到 '+n+' 条结果',none:'未找到相关文章，请尝试其他关键词或切换语言。',
      more:'显示更多结果',failed:'暂时无法加载搜索结果，请稍后重试。'
    },
    ja:{
      title:'記事を検索',close:'検索を閉じる',language:'記事の言語',all:'すべて · 日本語優先',
      placeholder:'キーワード、記事名、問題番号で検索',loading:'検索中…',
      count:n=>'検索結果 '+n+' 件',none:'記事が見つかりません。キーワードや言語を変えてお試しください。',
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
  const larpIntro={
    zh:'依類型與評分找劇本，遊玩心得可自行展開閱讀。',
    'zh-cn':'按类型和评分查找剧本，游玩心得可自行展开阅读。',
    en:'Browse games by genre and rating. Open a review when you’re ready to read it.',
    ja:'ジャンルや評価で作品を絞り込めます。感想は読みたいときに開いてください。',
    ko:'장르와 평점으로 작품을 찾아보세요. 후기는 원할 때 펼쳐 볼 수 있습니다.',
    es:'Busca partidas por género y puntuación. Abre las reseñas cuando quieras leerlas.'
  }
  const cppOnly={
    zh:'本題目前只有 C++', 'zh-cn':'本题目前只有 C++',
    en:'Only C++ is available for this problem',
    ja:'この問題の解答コードは現在 C++ のみです',
    ko:'현재 이 문제의 코드는 C++만 제공됩니다',
    es:'Por ahora, este problema solo tiene solución en C++'
  }
  const missing={
    zh:'本站尚未收錄這個題號，請確認平台與題號。', 'zh-cn':'本站尚未收录该题号，请确认平台和题号。',
    en:'This problem is not in the archive. Check the platform and number.',
    ja:'この問題は未収録です。サイト名と問題番号をご確認ください。',
    ko:'아직 수록되지 않은 문제입니다. 사이트와 문제 번호를 확인해 주세요.',
    es:'Este problema no está en el archivo. Comprueba la plataforma y el número.'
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
    // Five-digit UVa filenames often supply the number without a prefix.
    // Leave other bare strings (e.g. 0101) available for ordinary text lookup.
    return bare&&{id:bare[1]||/^0\d{4}$/.test(bare[2])?String(Number(bare[2])):bare[2]}
  }
  const {name:archiveName,datePattern,monthPattern,compactDate,
    separateCode,languagePart,intent,parse:archiveQuery,matcher,format}=window.PH_ARCHIVE_QUERY
  function codeQuery(term){
    const lang=languagePart(term)
    if(!lang)return null
    const parsed=problemQuery(lang.text)||embeddedProblem(lang.text)
    return parsed&&{...parsed,panel:lang.panel}
  }
  function embeddedProblem(term){
    // When an explicit platform and number occur in a question, adjacent
    // words (including a localized title) need not occur verbatim in the index.
    const named=term.match(/(?:^|[^\p{L}\d]|[\p{Script=Han}])(uva|leet\s*code|lc|力扣)\s*(?:第|problem\s+)?[-–—]?\s*#?\s*(\d{1,6})(?![\da-z]|[./-]\d)/iu)
    return named&&{platform:named[1].toLowerCase()==='uva'?'UVa':'LeetCode',id:String(Number(named[2]))}
  }
  const guideLanguages=[
    ['en',/(?:英文版?|英語版?|英语版?|영어판?|(?:\b(?:in |en )?(?:English|ingl[eé]s)\b)(?: version)?)/i],
    ['zh-cn',/(?:[簡简][體体](?:中文)?版?|[簡简]中版?|\bsimplified chinese\b)/i],
    ['zh',/(?:繁[體体](?:中文)?版?|繁中版?|中文版?|\b(?:traditional )?chinese\b)/i],
    ['ja',/(?:日文版?|日本語版?|\bjapanese\b)/i],
    ['ko',/(?:[韓韩]文版?|한국어판?|\bkorean\b)/i],
    ['es',/(?:西班牙[文語语]版?|西文版?|\b(?:spanish|español)\b)/i]
  ]
  function unquoteTitle(value){
    const pairs={'「':'」','『':'』','《':'》','【':'】','“':'”','‘':'’','"':'"',"'":"'"}
    return value.length>1&&pairs[value[0]]===value.at(-1)?value.slice(1,-1).trim():value
  }
  function guideQuery(term){
    if(!/a\s*=\s*b/i.test(term))return null
    term=term.replace(/[?!]+$/,'').trimEnd()
    const choice=guideLanguages.find(([,pattern])=>pattern.test(term))
    if(choice){
      const match=term.match(choice[1])
      const before=term.slice(0,match.index).replace(/\b(?:in|en)\s+$/i,'')
      term=(before+' '+term.slice(match.index+match[0].length)).trim()
    }
    term=term.replace(/^(?:攻略法?|공략|guide|walkthrough|gu[ií]a(?: de)?)\s*/i,'').trim()
    const name=term.match(/^(?:steam\s+)?a\s*=\s*b(.*)$/i)
    if(!name)return null
    const rest=name[1].trim().replace(/^:\s*/,'')
      .replace(/(?:怎[麼么][過过解]|如何過關|如何过关|どうやってクリア|어떻게 깨나요|\bhow to solve|\bc[oó]mo resolver)$/i,'').trimEnd()
      .replace(/^(?:攻略法?|解答|解法|題解|题解|解説|線上攻略|线上攻略|공략|풀이|gu[ií]a|soluci[oó]n|guide|walkthrough|solutions?|game|steam)\s*:?\s*/i,'')
      .replace(/(?:攻略法?|解答|解法|題解|题解|解説|線上攻略|线上攻略|공략|풀이|\b(?:gu[ií]a|soluci[oó]n|guide|walkthrough|solutions?))$/i,'').trim()
      .replace(/^\((.+)\)$/,'$1').trim()
      .replace(/十[一二三四五六七八九]?|[一二三四五六七八九]/g,n=>{
        const units=n.replace('十','')
        return (n.startsWith('十')?10:0)+(units?'〇一二三四五六七八九'.indexOf(units):0)
      })
    if(!rest)return {level:null,language:choice?.[0]}
    const label=unquoteTitle(rest)
    // When both the name and the number were pasted, verify both against
    // the same heading. Do not guess which of two conflicting hints is right.
    const named=label.match(/^(.+?)\s*\(\s*(\d{1,2})\s*[-–—−./_:,]\s*(\d{1,2})\s*\)$/)
    if(named){
      const id=Number(named[2])+'-'+Number(named[3])
      return {level:id,heading:id+' '+unquoteTitle(named[1].trim()),language:choice?.[0]}
    }
    const level=label.match(/^(?:(?:level|stage|chapter|nivel|puzzle|關卡|关卡|第|ステージ|レベル|레벨|스테이지)\s*)?#?(\d{1,2})(?:\s+|\s*(?:[-–—−./_:,]|[章關关]\s*第?|level)\s*)(\d{1,2})(?!\d|\s*[-–—−./_:,]\s*\d|\s+\d)/i)
    if(level){
      const id=Number(level[1])+'-'+Number(level[2])
      const name=unquoteTitle(label.slice(level[0].length).replace(/^\s*[:–—-]?\s*/,''))
      return {level:id,heading:name?id+' '+name:undefined,freeText:true,language:choice?.[0]}
    }
    return {heading:label,language:choice?.[0]}
  }
  const cppIntro=/^(?:c\+\+\s*(?:教學|教学|語法|语法|入門|入门|文法|構文|문법|syntax|sintaxis|輸入與?輸出|输入与?输出|(?:の)?入出力|入門編|입출력|입문|tutorials?|for beginners|input and output|cin cout)|(?:tutorial de|introducción a|sintaxis de|entrada y salida en)\s+c\+\+)$/i
  const twoSum=/^(?:(?:lc|leetcode|力扣)\s*)?[兩两][數数]之和$/i
  const {gameQuery,spoilerFree,gameCategory,gameIntent}=window.PH_I18N
  const resultLabels={
    zh:['遊玩紀錄','遊玩心得','分類'],'zh-cn':['游玩记录','游玩心得','分类'],
    en:['Play log','Review','Category'],ja:['プレイ記録','感想','カテゴリー'],
    ko:['플레이 기록','후기','카테고리'],es:['Partida registrada','Reseña','Categoría']
  }
  // Exact labels only. A query mentioning a topic and a level, technique
  // or problem number must still go through the more specific resolver.
  const topicLabels={
    zh:['程式入門','遊戲攻略','瀏覽遊戲攻略和遊玩心得。'],
    'zh-cn':['程序入门','游戏攻略','浏览游戏攻略和游玩心得。'],
    en:['Learn to code','Game guides','Browse game walkthroughs and reviews.'],
    ja:['プログラミング入門','ゲーム攻略','ゲームの攻略記事や感想を一覧で見る。'],
    ko:['프로그래밍 입문','게임 공략','게임 공략과 후기를 모아 보세요.'],
    es:['Aprende a programar','Guías de juegos','Explora las guías y reseñas de juegos.']
  }
  const topics=new Map(Object.values(topicLabels).flatMap(([intro,games])=>
    [[intro.toLowerCase(),'cpp'],[games.toLowerCase(),'games']]))
  const topicFor=term=>topics.get(term.toLowerCase().replace(/\s+/g,' '))
  function archiveRequest(term){
    if(datePattern.test(term)||monthPattern.test(term))return true
    if(archiveName.test(term))return embeddedProblem(term)?.platform!=='LeetCode'
    if(!compactDate.test(term))return false
    const {text,exact}=archiveQuery(term)
    return !text||!!exact
  }
  // The number can stand on its own or be paired with an edition,
  // solution word or programming language. Never trim a pasted title.
  function numberIntent(value){
    const term=value.replace(/[?!]+$/,'').trimEnd()
    const choice=guideLanguages.find(([,pattern])=>pattern.test(term))
    const rest=(choice?term.replace(choice[1],' '):term).trim().replace(/\s+/g,' ')
    const request=separateCode(rest.replace(intent,'').trimEnd()
      .replace(/^第\s*(\d{1,6})\s*[題题問]/,'#$1 ').trimEnd())
    const lang=languagePart(request)
    const number=problemQuery(lang?lang.text:request)
    if(!number||number.title)return null
    return {request,edition:choice?.[0]}
  }
  function searchTerm(raw){
    const normalized=raw.normalize('NFKC').trim()
    if(topicFor(normalized))return normalized
    if(/^rol en vivo$/i.test(normalized))return 'LARP'
    if(/^guía de a=b$/i.test(normalized))return 'A = B Steam'
    // Bare A=B otherwise matches hundreds of unrelated code snippets.
    const guide=guideQuery(normalized)
    if(guide?.language||guide?.heading)return normalized
    if(guide)return guide.level?'A=B '+guide.level:'A = B Steam'
    if(!archiveRequest(normalized)){
      const number=numberIntent(normalized)
      if(number?.edition)return normalized
      if(number&&/[?!]$/.test(normalized))return searchTerm(number.request)
    }
    const request=separateCode(normalized.replace(intent,'').trimEnd()
      .replace(/^第\s*(\d{3,5})\s*[題题問]/,'#$1 ').trimEnd())
    if(twoSum.test(request))return 'LeetCode 1'
    const lang=languagePart(request)
    if(lang&&twoSum.test(lang.text))return 'LeetCode 1 '+lang.panel
    if(cppIntro.test(normalized))return normalized
    // Keep the archive's own query intact, even on non-CJK pages where
    // Pagefind would otherwise insert spaces into Chinese and Japanese text.
    if(archiveRequest(normalized))return normalized
    if(codeQuery(request))return request
    if(gameIntent(normalized))return normalized
    if(/(?:情感|推理|恐怖|機制|机制)本排名/i.test(normalized))return 'LARP'
    // Trailing intent words can otherwise restrict an exact title to a
    // translation containing that word (e.g. 解法 in Japanese headings).
    const problem=problemQuery(request)||problemQuery(normalized)
    if(problem){
      const {platform,id,title}=problem
      if(!platform)return normalized.startsWith('#')?'#'+id:id
      const separator=platform==='UVa'?' - ':'. '
      return platform+' '+id+(title?separator+title:'')
    }
    if(embeddedProblem(normalized))return normalized
    // Pagefind only applies word segmentation automatically on CJK pages
    // whose browser locale requests it. A reader may search in any language.
    if(!/^(zh|ja)(-|$)/i.test(current.lang)&&/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(raw)&&typeof Intl.Segmenter==='function'){
      const words=new Intl.Segmenter('zh-TW',{granularity:'word'})
      return Array.from(words.segment(raw),word=>word.segment).join(' ')
    }
    return raw
  }
  // Only pass a category to analytics. Keep the query inside the search UI.
  function searchType(term){
    if(guideQuery(term)||term==='A = B Steam')return 'guide'
    if(term==='LARP'||gameCategory.test(term))return 'larp'
    if(cppIntro.test(term)||topicFor(term)==='cpp')return 'cpp'
    if(archiveRequest(term))return 'archive'
    if(codeQuery(term))return 'code'
    if(problemQuery(term)||embeddedProblem(term))return 'problem'
    return 'text'
  }
  let editions,methods,exams
  async function dictionary(){
    // These keys come from the CPE archive. Don't make every visitor load
    // the archive itself, and keep ordinary full-text search working offline.
    if(!methods)methods=fetch('/pagefind/methods.json',{cache:'no-cache'})
      .then(response=>response.ok?response.json():null).catch(()=>null)
    const dict=await methods
    if(!dict)methods=null
    return dict||{}
  }
  const methodKey=word=>word==='BIT'?'fenwick':word.toLowerCase().replace(/[\s_./–—’'-]+/g,'')
  async function lookup(term){
    const word=term.trim().normalize('NFKC')
    const key=methodKey(word)
    if(!key||key.length>200)return {}
    const dict=await dictionary()
    const title=word.toLowerCase().replace(/\s+/g,' ')
    return {
      titles:Object.hasOwn(dict.$titles||{},title)?dict.$titles[title]:[],
      methods:Object.hasOwn(dict,key)&&Array.isArray(dict[key])?dict[key]:[]
    }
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
  async function findLevel(index,level,language,heading,checkBoth=false,freeText=false){
    // Consult actual translated headings. Never guess a slug or manufacture a
    // link for a missing level. The original English URL is kept by Pagefind.
    const lang=language||current.key
    const {results}=await index.search('A = B Steam',{filters:{Language:lang}})
    const hit=results[0]
    if(!hit)return []
    const fragment=await hit.data()
    if(window.PH_I18N.original(fragment.url)!==window.PH_I18N.zhGuide)return []
    const anchor=fragment.anchors.find(a=>a.element==='h3'&&(level?a.id.startsWith(level+'-'):
      a.text.replace(/^#?\s*\d+-\d+\s+/,'').toLowerCase()===heading.toLowerCase()))
    if(!anchor)return []
    const ids=await editionMap()
    const row=target=>({lang,id:ids?.[hit.id]?.[0]??hit.id,result:{...hit,data:async()=>anchored(fragment,target)}})
    if(level&&heading&&anchor.text.replace(/^#\s*/,'').toLowerCase()!==heading.toLowerCase()){
      if(!checkBoth)return []
      const title=heading.slice(level.length).trim().toLowerCase()
      const named=fragment.anchors.find(a=>a.element==='h3'&&a.text.replace(/^#?\s*\d+-\d+\s+/,'').toLowerCase()===title)
      if(!named)return freeText?[row(anchor)]:[]
      if(named.id!==anchor.id){
        const [byNumber,byTitle]=conflictLabels[current.key]
        return [{...row(anchor),matchLabel:byNumber},{...row(named),matchLabel:byTitle}]
      }
    }
    return [row(anchor)]
  }
  function editionMap(){
    // Only the compact fragment ID map is fetched up front. Result snippets
    // and their code blocks are fetched five at a time when actually shown.
    if(!editions)editions=fetch('/pagefind/editions.json',{cache:'no-cache'})
      .then(response=>response.ok?response.json():null)
      .catch(()=>null)
      .then(ids=>{
        if(!ids)editions=null
        return ids
      })
    return editions
  }
  // Resolve navigation searches in the chosen language. Verify the actual
  // indexed page before appending any parameters or suppressing other hits.
  async function shortcut(index,language,query,route,filter=''){
    const lang=language||current.key
    const {results}=await index.search(query,{filters:{Language:lang}})
    const hit=results[0]
    if(!hit)return null
    const fragment=await hit.data()
    if(window.PH_I18N.original(fragment.url)!==route)return null
    const target=new URL(fragment.url,location.origin)
    if(filter){
      target.searchParams.set('cp_q',filter)
      target.hash='cpe-db'
    }
    const ids=await editionMap()
    const data={...fragment,url:resultPath(target),sub_results:[]}
    if(route==='/game/LARP/')data.excerpt=larpIntro[lang]
    if(filter)data.meta={...fragment.meta,title:fragment.meta.title+' · '+filter}
    return [{lang,id:ids?.[hit.id]?.[0]??hit.id,result:{...hit,data:async()=>data}}]
  }
  const archiveMessages={
    zh:{unlisted:'目前收錄的 CPE 場次沒有這一題。以下是本站的 UVa 題解。',conflict:'沒有同時符合條件的 CPE 紀錄。可到題庫調整篩選。',empty:'目前的 CPE 題庫沒有符合的紀錄，請確認場次或題號。'},
    'zh-cn':{unlisted:'目前收录的 CPE 场次没有这道题。以下是本站的 UVa 题解。',conflict:'没有同时符合条件的 CPE 记录。可前往题库调整筛选。',empty:'目前的 CPE 题库没有匹配记录，请检查场次或题号。'},
    en:{unlisted:'This problem is absent from the CPE exams listed here. See the UVa solution below.',conflict:'No CPE record matches all filters. Open the archive to adjust them.',empty:'No matching CPE records. Check the exam date or problem number.'},
    ja:{unlisted:'収録済みの CPE 試験にこの問題はありません。以下は UVa の解説です。',conflict:'すべての条件を満たす CPE の問題はありません。過去問一覧で条件を変更できます。',empty:'該当する CPE の過去問がありません。試験日や問題番号をご確認ください。'},
    ko:{unlisted:'수록된 CPE 기출문제에는 이 문제가 없습니다. 아래에서 UVa 풀이를 확인하세요.',conflict:'모든 조건에 맞는 CPE 기출문제가 없습니다. 문제 목록에서 필터를 조정하세요.',empty:'일치하는 CPE 기출문제가 없습니다. 시험 날짜나 문제 번호를 확인하세요.'},
    es:{unlisted:'Este problema no figura en los exámenes CPE recopilados. Aquí tienes la solución de UVa.',conflict:'Ningún problema de CPE cumple todos los criterios. Puedes ajustar los filtros en el archivo.',empty:'No hay coincidencias en el archivo de CPE. Revisa la fecha o el número del problema.'}
  }[current.key]
  async function examIndex(){
    // Only load the public exam fields for a filtered archive request.
    // A network failure is retryable and never means the archive is empty.
    if(!exams)exams=fetch('/pagefind/exams.json',{cache:'no-cache'}).then(async response=>{
      if(!response.ok)throw Error('Unable to load the CPE index')
      const {records,positions,literals,repeat}=await response.json()
      if(!records.length)throw Error('Incomplete CPE index')
      return {records,positions:new Map(positions),literals:new Set(literals),repeat}
    }).catch(error=>{exams=null;throw error})
    return exams
  }
  async function archiveResults(index,term,language){
    const open=filter=>shortcut(index,language,'CPE','/cpp-tutorial/CPE-Collections/',filter)
    const empty=()=>Object.assign([],{archiveMiss:'empty'})
    if(!archiveQuery(term).input)return await open('')||[]
    const {records,positions,literals,repeat}=await examIndex()
    const request=archiveQuery(term,repeat,s=>literals.has(methodKey(s).replace(/[·・,、]/g,'')))
    const {input,date,number,text,panel,exact,qualifier}=request
    if(date.length===10&&!records.some(r=>r.date===date))return empty()
    // Keep all date/slot/technique constraints, even on a contradictory
    // query. The widget offers explicit controls for removing each one.
    const simple=!date&&!number&&!qualifier
    const code=panel?' '+format[panel]:''
    const filter=simple&&exact?'UVa '+exact+code:!text&&panel&&!date&&!number?'CPE'+code:input
    if(records.some(matcher(request,positions).matches))return await open(filter)||[]
    if(simple){
      let id=exact
      if(!id){
        const titles=(await lookup(text)).titles?.filter(k=>k.startsWith('uva-'))
        if(titles?.length===1)id=titles[0].slice(4)
      }
      if(id&&!records.some(r=>r.id===id)){
        const rows=await articleResults(index,'UVa '+id+code,language)
        const solutions=rows.filter(row=>row.exact)
        if(!solutions.length)return empty()
        solutions.archiveMiss='unlisted'
        return solutions
      }
    }
    // Keep a way to edit conflicting filters, without calling it a hit.
    if(!date&&!number&&!exact&&!/\s/.test(text))return empty()
    const recovery=await open(filter)
    if(!recovery)return empty()
    recovery.archiveMiss='conflict'
    return recovery
  }
  async function publicResult(index,term,language){
    const lang=language||current.key
    const {$games,$categories}=await dictionary()
    const fold=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'')
    const name=fold(term)
    // A category title promotes a navigation result, without suppressing
    // ordinary article hits. Keep the C++ introduction as the first shortcut.
    for(const [id,labels] of Object.entries($categories||{})){
      if(!Object.values(labels).some(label=>fold(label)===name))continue
      const title=labels[lang]
      const url=window.PH_I18N.localize(id,lang)
      const fragment={url,meta:{title},filters:{Language:[lang]},excerpt:resultLabels[lang][2],sub_results:[]}
      const rows=await articleResults(index,term,language)
      const first=id==='/categories/cpp-tutorial/'&&cppIntro.test(term)&&rows.length?1:0
      rows.splice(first,0,{lang,id,result:{id,data:async()=>fragment}})
      return rows
    }
    if(!$games)return null
    const title=gameQuery(term,Object.keys($games))
    if(!title&&gameCategory.test(term))return shortcut(index,lang,'LARP','/game/LARP/')
    if(!title)return spoilerFree.test(term)&&term.replace(spoilerFree,'').trim()?[]:null
    const [playId,review]=$games[title]
    // A homonym may rank a programming article above the journal.
    // Verify the actual destination and show only known public metadata.
    const rows=await shortcut(index,lang,'LARP','/game/LARP/')
    if(!rows)return []
    const hit=rows[0].result
    const fragment=await hit.data()
    const label=resultLabels[lang][review?1:0]
    const data={...fragment,playId,meta:{...fragment.meta,title:title+' · '+label}}
    hit.data=async()=>data
    return rows
  }
  async function rankedResults(index,term,language){
    if(!archiveRequest(term)){
      const number=numberIntent(term)
      if(number?.edition){
        language=language||number.edition
        term=searchTerm(number.request)
      }
    }
    const topic=topicFor(term)
    if(!topic){
      const guide=guideQuery(term)
      if(guide?.heading){
        // A third numeric component cannot name a level. A full-text fallback
        // would match arbitrary numbers in unrelated programming articles.
        if(/^#?\d+\s*[-–—−./_:,\s]\s*\d+\s*[-–—−./_:,\s]\s*\d/.test(guide.heading))return []
        const chosen=language||guide.language
        const hit=await findLevel(index,guide.level,chosen,guide.heading,true,guide.freeText)
        if(hit.length||guide.level)return hit
        // A clear game query with an unknown name should still lead to
        // the localized walkthrough, not unrelated snippets of source code.
        return await shortcut(index,chosen,'A = B Steam',window.PH_I18N.zhGuide)||[]
      }else if(guide?.language){
        const chosen=language||guide.language
        if(guide.level)return findLevel(index,guide.level,chosen)
        return await shortcut(index,chosen,'A = B Steam',window.PH_I18N.zhGuide)||[]
      }
      if(!guide&&term!=='LARP'&&!problemQuery(term)&&!archiveRequest(term)&&!embeddedProblem(term)){
        const found=await publicResult(index,term,language)
        if(found)return found
      }
      return articleResults(index,term,language)
    }
    const lang=language||current.key
    const rows=await articleResults(index,term,language)
    if(topic==='cpp'){
      const intro=await shortcut(index,lang,'cin cout','/cpp-tutorial/C-input-and-output/')
      if(!intro)return rows
      return intro.concat(rows.filter(row=>row.id!==intro[0].id&&row.result.id!==intro[0].result.id))
    }
    // Category pages are deliberately absent from the article-only index.
    const [,title,excerpt]=topicLabels[lang]
    const id='/categories/game/'
    const url=window.PH_I18N.localize(id,lang)
    const fragment={url,meta:{title},filters:{Language:[lang]},excerpt,sub_results:[]}
    return [{lang,id,result:{id,data:async()=>fragment}},...rows]
  }
  const conflictLabels={
    zh:['僅題號相符','僅題名相符'],'zh-cn':['仅题号相符','仅题名相符'],
    en:['Number only','Title only'],ja:['問題番号のみ一致','問題名のみ一致'],
    ko:['문제 번호만 일치','문제 제목만 일치'],es:['Solo coincide el número','Solo coincide el título']
  }
  // Group only existing hits after Pagefind has ranked them and grouped
  // translations. No extra snippets are fetched until a reader expands.
  function numberedGroups(rows,metadata,uva,panel){
    if(!rows[0]?.exact)return rows
    const exact=[],lists=[],other=[]
    for(const row of rows){
      const entry=metadata?.[row.result.id]
      const info=entry?.[1]===row.lang&&entry[2]
      if(row.exact){
        if(!panel&&info?.practice)row.practice=info.practice
        exact.push(row)
      }else if(uva&&info?.list?.includes(Number(uva))){
        const hit=row.result
        row.result={...hit,data:async()=>{
          const fragment=await hit.data()
          const target=new URL(fragment.url,location.origin)
          if(window.PH_I18N.original(target.pathname)==='/cpp-tutorial/CPE-Collections/'){
            target.searchParams.set('cp_q','UVa '+uva)
            target.hash='cpe-db'
          }
          // Default snippets may highlight unrelated IDs with the same
          // prefix. Use the verified problem instead of those snippets.
          return {...fragment,url:resultPath(target),excerpt:'UVa '+uva,sub_results:[]}
        }}
        lists.push(row)
      }else other.push(row)
    }
    if(lists.length)lists[0].matchLabel=matchText[2]
    if(other.length)other[0].matchLabel=matchText[1]
    return [...exact,...lists,...other]
  }
  async function articleResults(index,term,language){
    const level=guideQuery(term)?.level
    if(level)return findLevel(index,level,language)
    // A heading copied without the game name must match the entire title.
    const chapter=term.match(/^(\d{1,2}-\d{1,2})\s+\S/)
    if(chapter){
      const hit=await findLevel(index,chapter[1],language,term)
      if(hit.length)return hit
    }
    if(cppIntro.test(term)){
      const intro=await shortcut(index,language,'cin cout','/cpp-tutorial/C-input-and-output/')
      if(intro)return intro
    }
    if(spoilerFree.test(term)){
      const name=term.replace(spoilerFree,'').trim()
      // Only show a spoiler-safe summary after verifying the public name
      // resolves to the actual review collection in the requested edition.
      if(name){
        const reviews=await shortcut(index,language,name,'/game/LARP/')
        if(reviews)return reviews
        // The qualifier could instead be part of a title. Reject matches
        // based on the qualifier alone when the public title is unknown.
        const full=await shortcut(index,language,term,'/game/LARP/')
        if(!full)return []
        const content=(await full[0].result.data()).content
        return content?.normalize('NFKC').includes(term)?full:[]
      }
    }
    if(archiveRequest(term))return archiveResults(index,term,language)
    const code=codeQuery(term)
    const problem=code||problemQuery(term)||embeddedProblem(term)
    const exact=problem?(problem.platform?[problem.platform.toLowerCase()]:['uva','leetcode']):[]
    const request=term.replace(intent,'').trimEnd()
    const match=problem||term==='A = B Steam'||term==='CPE'||term==='LARP'?{}:await lookup(request)
    const idsByMethod=match.methods||[]
    let titles=match.titles||[]
    let panel=code?.panel
    if(!problem&&!titles.length){
      // Remove a language token only when the remainder is an exact title.
      // Ordinary text and titles containing words like "C" keep their meaning.
      const lang=languagePart(request)
      if(lang?.text){
        const platform=lang.text.match(/^(uva|leetcode|lc)\s+/i)
        const title=platform?lang.text.slice(platform[0].length):lang.text
        const key=platform?.[1].toLowerCase().replace(/^lc$/,'leetcode')
        const found=(await lookup(title)).titles||[]
        titles=found.filter(id=>!key||id.startsWith(key+'-'))
        if(titles.length)panel=lang.panel
      }
    }
    const facets=exact.map(platform=>platform+'-'+problem.id)
    // A known title can contradict the number, with or without a separator.
    // Look up entire names only. Preserve punctuation belonging to the title.
    const named=problem?.title
    const candidate=problem?.platform&&(named||(code?languagePart(request)?.text:request)
      ?.match(/^(?:uva|leet\s*code|lc|力扣)\s*(?:第|problem\s+)?[-–—]?\s*#?\s*\d{1,6}\s+(.+)$/i)?.[1])
    const titleIds=candidate?(await lookup(unquoteTitle(candidate))).titles||[]:[]
    const conflict=titleIds.length>0&&!titleIds.includes(facets[0])
    const translated=named&&!titleIds.length&&/[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(problem.title)
    const requireTitle=named&&!translated&&!code&&!titleIds.length
    if(conflict)titles=titleIds
    if(titles.length)facets.push({any:titles})
    if(idsByMethod.length)facets.push({any:idsByMethod.map(id=>'uva-'+id)})
    // For a specific solution, matching the language alone would bring in
    // hundreds of unrelated articles. Keep broad results for ordinary queries.
    if(!conflict&&(!panel||!facets.length||requireTitle))facets.push(null)
    const query=async lang=>Promise.all(facets.map(key=>{
      const filters={}
      if(lang)filters.Language=lang
      if(key)filters.Problem=key
      return index.search(key&&!requireTitle?null:term,{filters})
    }))
    function collect(groups,language,ids,metadata=ids){
      const rows=new Map()
      // A different problem number is not a substitute for a missing one.
      if(problem?.platform&&!conflict&&!groups[0].results.length)return []
      if(/^#\d+$/.test(term)&&!groups.slice(0,exact.length).some(group=>group.results.length))return []
      for(const [i,{results}] of groups.entries()){
        const preferred=[],other=[]
        for(const result of results){
          const [id,lang]=ids?ids[result.id]:[result.id,language]
          const bucket=lang===current.key?preferred:other
          let hit=result
          if(term==='LARP'){
            // A recommendation shortcut should never quote a review.
            hit={...result,data:async()=>{
              const fragment=await result.data()
              return window.PH_I18N.original(fragment.url)==='/game/LARP/'?
                {...fragment,excerpt:larpIntro[lang],sub_results:[]}:fragment
            }}
          }else if(facets[i]&&(panel||i<exact.length||facets[i].any===titles)){
            hit={...result,data:async()=>{
              const fragment=await result.data()
              const anchor=panel&&fragment.anchors.find(a=>a.id==='solution-'+panel)
              // The archive's single-language solutions have code but no panel anchors.
              if(!anchor&&!fragment.anchors.some(a=>a.id.startsWith('solution-'))){
                return {...fragment,meta:{...fragment.meta,title:fragment.meta.title+' · '+cppOnly[lang]},sub_results:[]}
              }
              return anchored(fragment,anchor)
            }}
          }
          bucket.push({id,lang,result:hit,exact:!conflict&&i<exact.length,
            matchLabel:conflict?conflictLabels[current.key][i]:''})
        }
        // Preserve Pagefind's relevance ranking inside each group.
        for(const row of preferred.concat(other))if(!rows.has(row.id))rows.set(row.id,row)
      }
      const uva=facets[0]==='uva-'+problem?.id&&groups[0].results.length?problem.id:null
      return numberedGroups([...rows.values()],metadata,uva,panel)
    }
    if(language){
      const [groups,metadata]=await Promise.all([query(language),problem?editionMap():null])
      const mapped=metadata&&groups.every(group=>group.results.every(hit=>metadata[hit.id]?.[1]===language))
      return collect(groups,language,mapped?metadata:null,metadata)
    }
    const pending=editionMap()
    const [groups,ids]=await Promise.all([query(),pending])
    if(ids&&groups.every(group=>group.results.every(hit=>byKey.has(ids[hit.id]?.[1])))){
      return collect(groups,null,ids)
    }
    // During deployment the index and map may be from different builds.
    // Fall back to one matching language without guessing a result's URL.
    if(editions===pending)editions=null
    for(const locale of [current,...locales.filter(item=>item.key!==current.key)]){
      const rows=collect(await query(locale.key),locale.key)
      if(rows.length)return rows
    }
    return []
  }
  function resultPath(raw){
    const {pathname,search,hash}=new URL(raw,location.origin)
    // Each indexed hit has its own article URL and language badge.
    return pathname+search+hash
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
  const matchText={
    zh:['題號完全符合','其他搜尋結果','收錄此題的題單','同類練習'],
    'zh-cn':['题号完全匹配','其他搜索结果','收录此题的题单','同类练习'],
    en:['Exact problem match','Other search results','Lists that include this problem','More practice'],
    ja:['問題番号が一致','その他の検索結果','この問題を含む問題集','類題を練習'],
    ko:['문제 번호 일치','기타 검색 결과','이 문제를 수록한 문제 목록','유형별 연습'],
    es:['Número de problema exacto','Otros resultados de búsqueda','Listas que incluyen este problema','Más ejercicios']
  }[current.key]
  function problemSummary(fragment){
    const [title,section]=fragment.anchors||[]
    const text=fragment.excerpt
    if(!title?.text||!text.startsWith(title.text)||!/(?:uva|leetcode)\s*\d+/i.test(title.text))return text
    let body=text.slice(title.text.length).replace(/^[.\s]+/,'')
    if(section?.text?.startsWith('# '))body=body.replace(section.text+'. ','').trim()
    return body.replace(/^#\s+/,'')||text
  }
  function render({lang,fragment,exact,group,practice}){
    const card=make('li')
    const locale=byKey.get(lang)
    card.lang=locale.lang
    if(group){
      const label=make('strong',group,'ps-match')
      label.lang=current.lang
      card.append(label)
    }
    const title=make('a',fragment.meta.title,'ps-title')
    if(fragment.playId)title.dataset.play=fragment.playId
    title.href=resultPath(fragment.url)
    const badge=make('span',locale.label,'ps-language')
    card.append(badge,title,excerpt(exact?problemSummary(fragment):fragment.excerpt))
    if(practice){
      const link=make('a',matchText[3]+' · '+practice[1],'ps-heading ps-practice')
      link.lang=current.lang
      link.href=resultPath(practice[0])
      card.append(link)
    }
    const sections=fragment.sub_results.filter(part=>part.url.includes('#')).slice(0,3)
    for(const part of sections){
      const heading=make('a',part.title.replace(/^#\s*/,''),'ps-heading')
      heading.href=resultPath(part.url)
      card.append(heading)
    }
    return card
  }
  function resultKind(link){
    if(link.classList.contains('ps-practice'))return 'practice'
    if(link.dataset.play)return 'play'
    if(/^#solution-/.test(link.hash))return 'solution'
    const path=window.PH_I18N.original(link.pathname)
    if(path==='/cpp-tutorial/CPE-Collections/')return 'archive'
    if(path===window.PH_I18N.zhGuide&&link.hash)return 'level'
    if(path.startsWith('/categories/')||path.startsWith('/tags/'))return 'collection'
    return link.hash?'section':'article'
  }
  function install(){
    const dialog=make('dialog',null,'ph-search')
    if(typeof dialog.showModal!=='function')return
    const browse=document.querySelector('#rightNav .ph-archive')
    const recovery=browse&&make('a',browse.title,'ps-archive')
    if(recovery)recovery.hidden=true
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
    if(recovery)pane.append(recovery)
    dialog.append(header,status,pane)
    document.body.append(dialog)
    let timer,version=0,results=[],shown=0
    let started,resultType
    const modulePath='/pagefind/pagefind.js?v=1.6.0-1'
    let pagefind,moduleUrl=modulePath,resetIndex=false
    async function startIndex(){
      let index
      try{
        index=await import(moduleUrl)
        if(resetIndex){
          await index.destroy()
          resetIndex=false
        }
        // An empty preload waits for WASM and metadata without requesting
        // any term chunks, result fragments or the optional title dictionary.
        await index.preload('')
        return index
      }catch(error){
        // Drop a failed worker, or bypass a cached module load failure.
        if(index)await index.destroy()
        else moduleUrl=modulePath+'&retry='+Date.now()
        pagefind=null
        throw error
      }
    }
    function prepareIndex(){
      if(!pagefind)pagefind=startIndex()
      return pagefind
    }
    async function load(id,append=false){
      more.disabled=true
      try{
        if(!append){
          const term=searchTerm(input.value.trim())
          if(window.PH_SEARCH_METRICS)resultType=searchType(term)
          const index=await prepareIndex()
          if(id!==version)return
          const rows=await rankedResults(index,term,filter.value)
          if(id!==version)return
          results=rows
          shown=0
        }
        // Load additional snippets only on explicit expansion.
        const matches=!shown&&results[0]?.exact?results.filter(row=>row.exact).length:0
        const batch=await Promise.all(results.slice(shown,shown+(matches||5)).map(async ({lang,result,exact,matchLabel,practice},i)=>{
          const group=matchLabel||(matches&&i===0?matchText[0]:'')
          return {lang,exact,group,practice:!results.archiveMiss&&practice,fragment:await result.data()}
        }))
        if(id!==version)return
        const term=searchTerm(input.value.trim())
        status.textContent=results.archiveMiss?archiveMessages[results.archiveMiss]:results.length?text.count(matches||results.length):
          (!problemQuery(term)?.title&&(embeddedProblem(term)||/^#\d+$/.test(term))?missing[current.key]:text.none)
        if(recovery)recovery.hidden=true
        const cards=batch.map(render)
        list.append(...cards)
        shown+=cards.length
        more.hidden=shown>=results.length
        more.textContent=matches&&!more.hidden?text.more+' ('+(results.length-shown)+')':text.more
        if(append)cards[0]?.querySelector('a')?.focus()
        else if(dialog.open)window.PH_SEARCH_METRICS?.results(resultType,results.length,Date.now()-started,matches,results.archiveMiss)
      }catch(error){
        if(id!==version)return
        // An open tab can outlive a deployment. Only a missing hashed file
        // needs a fresh manifest on retry. Temporary failures reuse the rest.
        if(/^(404|410) fetching .*\.pf_(index|filter|fragment)$/.test(error?.message)){
          resetIndex=true
          pagefind=editions=methods=exams=null
          more.hidden=true
        }
        status.textContent=text.failed
        if(recovery){
          recovery.href=window.PH_I18N.localize('/archives/',filter.value||current.key)
          recovery.hidden=false
        }
        if(!append&&dialog.open)window.PH_SEARCH_METRICS?.results(resultType,null)
      }finally{
        if(id===version)more.disabled=false
      }
    }
    function refresh(){
      clearTimeout(timer)
      const id=++version
      if(recovery)recovery.hidden=true
      list.replaceChildren()
      pane.scrollTop=0
      more.hidden=true
      status.textContent=''
      if(!input.value.trim())return
      status.textContent=text.loading
      started=Date.now()
      // A filter-only preload, after a problem number is entered, overlaps
      // the debounce interval. Pagefind needs no term or article chunks here.
      const term=searchTerm(input.value.trim())
      const code=codeQuery(term),problem=code||problemQuery(term)
      if(problem){
        const key=(problem.platform||'UVa').toLowerCase()+'-'+problem.id
        prepareIndex().then(index=>{
          if(id===version)return index.preload(null,{filters:{Problem:key}})
        }).catch(()=>{})
      }
      timer=setTimeout(()=>load(id),code?70:180)
    }
    input.addEventListener('input',e=>{if(!e.isComposing)refresh()})
    input.addEventListener('compositionend',refresh)
    filter.addEventListener('change',refresh)
    more.addEventListener('click',()=>load(version,true))
    close.addEventListener('click',()=>dialog.close())
    list.addEventListener('click',e=>{
      const link=e.target.closest('a')
      if(!link)return
      // Pass only a public record ID for same-tab navigation. The destination
      // validates and consumes it once; neither the URL nor metrics contain it.
      if(link.dataset.play&&!e.defaultPrevented&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&link.origin===location.origin){
        try {
          const key='larp-open-record'
          const data=JSON.stringify({when:Date.now(),to:link.pathname,id:link.dataset.play})
          sessionStorage.setItem(key,data)
          setTimeout(()=>{
            try { if(sessionStorage.getItem(key)===data)sessionStorage.removeItem(key) } catch {}
          },30000)
        } catch {}
      }
      if(!e.defaultPrevented&&window.PH_SEARCH_METRICS){
        const rank=Array.prototype.indexOf.call(list.children,link.closest('li'))+1
        if(rank)window.PH_SEARCH_METRICS.select(resultType,rank,resultKind(link))
      }
      dialog.close()
    })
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
    function open(){
      dialog.showModal()
      trigger.setAttribute('aria-expanded','true')
      input.focus()
      // Start both requests on intent. Only a real query should show errors.
      prepareIndex().catch(()=>{})
      editionMap()
    }
    function retryFailedQuery(){
      if(dialog.open&&status.textContent===text.failed&&input.value.trim())refresh()
    }
    trigger.addEventListener('click',()=>{
      open()
      retryFailedQuery()
    })
    window.addEventListener('online',retryFailedQuery)
    window.addEventListener('ph:search',event=>{
      if(typeof event.detail!=='string'||dialog.open)return
      filter.value=''
      input.value=event.detail
      open()
      refresh()
    })
    // Leave the archive usable until the dialog and handlers are ready.
    const focused=browse&&document.activeElement===browse
    trigger.hidden=false
    if(browse)browse.hidden=true
    if(focused)trigger.focus({preventScroll:true})
  }
  install()
})()
