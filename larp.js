(() => {
  const root = document.getElementById('larp-db')
  if (!root) return
  const article = root.parentElement
  // Restore native <details> matching for the browser's Find shortcut.
  // Leave the explicit spoiler masks intact, even during a page search.
  document.addEventListener('keydown',event=>{
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='f')
      document.documentElement.classList.add('lr-find')
  })
  const table = article.querySelector('#劇本殺評分清單 ~ table')
    || article.querySelector('#劇本殺評分清單 ~ * table')
  if (!table || !table.tBodies.length) return

  const site=window.PH_I18N
  if (!window.PH_UI) return
  const {t:ui,variants}=window.PH_UI
  root.lang=document.documentElement.lang
  const searchLabel=ui('搜尋劇本、角色、地點或編號')
  const playsText=n=>ui('{n} 場',n)
  const genres = {blue:'情感本', green:'推理本', yellow:'恐怖本', orange:'機制陣營本', red:'還原&其他本'}
  const ratings = ['必玩','大推','推薦','普通','不推','燒掉']
  const roleColors = ['blue','green','yellow','orange','red']
  const scoreColors = ['rainbow',...roleColors]
  const roles = ['人生角色','很喜歡','喜歡','普通','不喜歡','未評分']
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[《》\s:·・]/g, '')
  const make = (tag, cls, text) => {
    const node = document.createElement(tag)
    node.className = cls
    if (text != null) node.textContent = text
    return node
  }
  // Only link explicit title markers. Never include spoiler text in results.
  function indexNotes(section, color, prefix) {
    const map = new Map()
    let n = 0
    for (let el = document.getElementById(section)?.nextElementSibling;
         el && el.tagName !== 'H2'; el = el.nextElementSibling) {
      for (const span of el.querySelectorAll('span.' + color)) {
        const titles = [...span.textContent.matchAll(/《([^》]+)》/g)]
        if (!titles.length) continue
        span.id ||= prefix + (++n)
        span.classList.add('lr-target')
        const back = make('a','lr-back',ui('↑ 回資料庫'))
        back.href = '#larp-search'
        span.after(back)
        for (const [,title] of titles) map.set(title, span.id)
      }
    }
    return map
  }
  const reviews = indexNotes('劇本排名與心得','rainbow','lr-review-')
  const extras = indexNotes('售後記錄','purple','lr-extra-')
  // Retain the same rating and role keys across every edition. Replacing only
  // the label preserves the table's color spans, original IDs and empty cells.
  function ratingKey(cell,choices){
    const text=cell.dataset.rating || cell.textContent.trim()
    if(!text)return ''
    const key=choices.find(item=>variants(item).includes(text)) || text
    const label=ui(key)
    if(label!==cell.textContent.trim())(cell.querySelector('span') || cell).textContent=label
    return key
  }
  const records = Array.from(table.tBodies[0].rows, tr => {
    const [id,title,role,,,place] = Array.from(tr.cells, td => td.textContent.trim())
    const score = ratingKey(tr.cells[3], ratings)
    const raw = ratingKey(tr.cells[4], roles)
    const color = Object.keys(genres).find(key => tr.cells[1].querySelector('.' + key))
    const genre = genres[color] || '未分類'
    const feeling = raw || '未評分'
    const search = normalize([title,role,place].join('|'))
    return {id,title,role,score,feeling,place,color,genre,search,
      review:reviews.get(title),extra:extras.get(title)}
  })
  function byTitle(rows) {
    const groups = new Map()
    for (const r of rows) {
      if (!groups.has(r.title)) groups.set(r.title,[])
      groups.get(r.title).push(r)
    }
    return groups
  }
  const games = byTitle(records)
  const total = records.length
  const reviewCount = new Set(reviews.values()).size
  const size = 8
  let page = 0, genre = ''
  root.innerHTML = `
  <div class="lr-top">
    <div><div class="lr-title"><svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M3 7h26v6a3 3 0 0 0 0 6v6H3v-6a3 3 0 0 0 0-6Z"/><path d="M21 7v18" stroke-dasharray="3 3"/><path d="m12 11 1.6 3.2 3.6.5-2.6 2.5.6 3.5-3.2-1.6-3.2 1.6.6-3.5-2.6-2.5 3.6-.5Z" fill="currentColor" stroke="none"/></svg>${ui('劇本殺資料庫')}</div>
    <div class="lr-stats">${ui('累計遊玩 ')}${playsText(total)} · ${games.size} ${ui('個劇名')} · ${reviewCount} ${ui('篇排名心得')}</div></div>
    <a href="#劇本排名與心得">${ui('看排名與心得')} ↓</a>
  </div>
  <div class="lr-bar">
    <label class="lr-search"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
    <input type="search" placeholder="${searchLabel}" aria-label="${searchLabel}" autocomplete="off"></label>
    <div class="lr-presets" role="group" aria-labelledby="lr-picks-title" aria-describedby="lr-picks-guide">
      <strong id="lr-picks-title">${ui('無雷快選')}</strong>
      <div class="lr-picks"></div>
      <div id="lr-picks-guide">${ui('快選只收錄我評為「必玩」或「大推」的場次。重刷指同一劇本玩過至少兩次。')}</div>
    </div>
    <div class="lr-types" role="group" aria-label="${ui('劇本類型')}"></div>
    <div class="lr-filters"></div>
  </div>
  <div class="lr-tools">
    <strong role="status" aria-live="polite"></strong>
    <button type="button" class="lr-clear">${ui('清除篩選')}</button>
  </div>
  <div class="lr-list"></div>
  <div class="lr-foot"><a href="#劇本殺評分清單">${ui('原始評分表')}</a><div class="lr-pager"></div></div>`
  const $ = selector => root.querySelector(selector)
  document.getElementById('劇本殺資料庫')?.classList.add('lr-db-heading')
  const query = $('input')
  let reviewFilter = ''
  const scope = make('div','lr-scope')
  scope.hidden = true
  $('.lr-types').before(scope)
  const button = (text, action) => {
    const b = make('button','',text)
    b.type = 'button'
    b.addEventListener('click',action)
    return b
  }
  // Some multi-play reviews continue in sibling lists after Markdown closes the ol.
  function foldRankings() {
    const heading = document.getElementById('劇本排名與心得')
    if (!heading) return
    const nav = make('nav','lr-jumps')
    nav.lang=root.lang
    nav.setAttribute('aria-label',ui('劇本排名分類'))
    const groups = []
    for (let el=heading.nextElementSibling; el && el.tagName!=='H2'; el=el.nextElementSibling) {
      if (el.tagName==='H3') groups.push({label:el,blocks:[]})
      else if (groups.length && el.tagName!=='HR') groups.at(-1).blocks.push(el)
    }
    for (const {label,blocks} of groups) {
      const entries = []
      for (const block of blocks) {
        if (block.tagName==='OL' && block.querySelector('span.rainbow.lr-target')) {
          for (const item of block.children) {
            const title = item.querySelector('span.rainbow.lr-target')
            if (title) entries.push({title,item,rest:[]})
          }
        } else if (entries.length) entries.at(-1).rest.push(block)
      }
      if (!entries.length || entries.some(e=>!e.title.parentElement.matches('h4.lr-heading')) ||
          blocks.some(b=>b.tagName==='OL' && !entries.some(e=>e.item.parentElement===b))) continue
      const shortcut = make('a','',ui(label.id.replace(/排名$/,'')))
      shortcut.href = '#'+label.id
      shortcut.append(make('small','',entries.length))
      nav.append(shortcut)
      const list = make('div','lr-ranking')
      label.after(list)
      for (const {title,item,rest} of entries) {
        const detail = make('details','lr-review')
        const summary = make('summary','')
        const number = item.parentElement.start + Array.from(item.parentElement.children).indexOf(item)
        const badge = make('span','lr-number',String(number).padStart(2,'0'))
        badge.setAttribute('aria-label',ui('第{n}名',number))
        const back = title.nextElementSibling
        const reviewHeading = title.parentElement
        const headingText = ui('{n} 劇本殺心得',title.textContent)
        detail.id = title.id
        title.removeAttribute('id')
        title.className = 'lr-book'
        const plays = records.filter(r=>r.review===detail.id)
        const scores = [...new Set(plays.map(r=>r.score).filter(Boolean))]
        summary.append(badge,title)
        reviewHeading.textContent = headingText
        if (scores.length) summary.append(make('span','lr-score',scores.map(score=>ui(score)).join(ui('／'))))
        const toggle = make('span','lr-toggle',ui('心得'))
        summary.append(toggle)
        detail.addEventListener('toggle',()=>{
          toggle.textContent=detail.open?ui('收合'):ui('心得')
          if (!detail.open) hideSpoilers(detail)
        })
        const body = make('div','lr-body')
        const footer = make('div','lr-end')
        const close = button(ui('收合心得 ↑'),()=>{
          detail.open = false
          summary.focus({preventScroll:true})
          detail.scrollIntoView({block:'start'})
        })
        footer.append(back)
        if (plays.length) footer.append(button(ui('查看遊玩紀錄'),()=>{
          clearFilters()
          selectReview(detail.id)
          resetPage()
          location.hash = 'larp-search'
          root.scrollIntoView({block:'start'})
        }))
        const extra = extras.get(title.textContent.slice(1,-1))
        if (extra) {
          const link = make('a','lr-back',ui('查看售後・有雷'))
          link.href = '#'+extra
          footer.append(link)
        }
        footer.append(close)
        body.append(...item.childNodes,...rest,footer)
        detail.append(summary,body)
        list.append(detail)
      }
      for (const block of blocks) if (block.parentElement===article) block.remove()
    }
    for (const [id,text] of [['劇本角色排名','角色與羈絆'],['cp排名','CP'],['售後記錄','售後'],['劇本殺評分清單','評分表']]) {
      const link = make('a','',ui(text))
      link.href = '#'+id
      nav.append(link)
    }
    heading.after(nav)
    const jump = () => {
      const detail = document.getElementById(location.hash.slice(1))
      if (!detail?.matches('details.lr-review')) return
      detail.open = true
      detail.scrollIntoView({block:'start'})
    }
    window.addEventListener('hashchange',jump)
    article.addEventListener('click',e=>{
      const a = e.target.closest('a')
      if (a && a.hash===location.hash) jump()
    })
    jump()
  }
  // Keep the original list items (including spoiler spans and player notes).
  function foldCast() {
    const tiers = {rainbow:'S',red:'A',yellow:'B',green:'C',blue:'D',other:ui('未標級')}
    for (const id of ['角色排名','親人','類親其他','cp排名']) {
      const heading = document.getElementById(id)
      const list = heading?.nextElementSibling
      if (!list || list.tagName !== 'UL') continue
      const items = Array.from(list.children)
      const panel = make('div','lr-ranking lr-cast')
      const buckets = new Map()
      for (const item of items) {
        const name = Array.from(item.querySelectorAll('span')).find(s=>s.textContent.startsWith('《'))
        const tier = Object.keys(tiers).find(key=>name?.classList.contains(key)) || 'other'
        if (!buckets.has(tier)) buckets.set(tier,[])
        buckets.get(tier).push(item)
      }
      for (const [key,label] of Object.entries(tiers)) {
        const group = buckets.get(key)
        if (!group) continue
        const row = make('div','lr-tier')
        const badge = make('span','lr-grade',label)
        badge.dataset.grade = key
        const rows = make('ul','lr-people')
        rows.append(...group)
        row.append(badge,rows)
        if (group.length>2) {
          const more = button('',()=>display(more.getAttribute('aria-expanded')!=='true'))
          function display(expanded) {
            for (const item of group.slice(2)) {
              item.hidden = !expanded
              if (!expanded) hideSpoilers(item)
            }
            more.setAttribute('aria-expanded',String(expanded))
            more.textContent = expanded?ui('收合名單'):ui('顯示更多（+{n}）',group.length-2)
          }
          display(false)
          row.append(more)
        }
        panel.append(row)
      }
      list.replaceWith(panel)
    }
  }

  function foldExtras() {
    const heading = document.getElementById('售後記錄')
    const groups = []
    for (let el=heading?.nextElementSibling; el && el.tagName!=='H2'; el=el.nextElementSibling) {
      const title = el.tagName==='OL' && el.querySelector('.purple.lr-target')
      if (title) groups.push({block:el,title,letters:[]})
      else if (groups.length && el.matches('details')) groups.at(-1).letters.push(el)
      else if (groups.length) return
    }
    if (!groups.length || groups.some(g=>!g.letters.length || g.block.children.length!==1)) return
    const panel = make('div','lr-ranking lr-extras')
    groups[0].block.before(make('div','lr-note',ui('以下內容包含劇透，建議遊玩後閱讀。')),panel)
    for (const {title,block,letters} of groups) {
      const detail = make('details','lr-review')
      detail.id = title.id
      title.removeAttribute('id')
      title.className = 'lr-book'
      const back = title.nextElementSibling
      const summary = make('summary','')
      summary.append(title,make('span','lr-toggle',ui('{n} 篇 · 有雷',letters.length)))
      const body = make('div','lr-body')
      const footer = make('div','lr-end')
      footer.append(back)
      body.append(...letters,footer)
      detail.append(summary,body)
      panel.append(detail)
      block.remove()
    }
  }

  function foldTable() {
    const heading = document.getElementById('劇本殺評分清單')
    if (!heading) return
    const section = make('details','lr-review lr-table')
    const summary = make('summary','')
    summary.append(make('span','lr-book',ui('原始評分表')),make('span','lr-toggle',ui('{n} 筆',total)))
    const body = make('div','lr-body')
    const legend = heading.nextElementSibling
    if (legend?.matches('.note.info')) body.append(legend)
    let wrapper = table
    while (wrapper.parentElement !== article) wrapper = wrapper.parentElement
    wrapper.before(section)
    body.append(wrapper)
    section.append(summary,body)
    const openTable = () => {
      if (location.hash===encodeURI('#劇本殺評分清單')) section.open = true
    }
    root.querySelector('.lr-foot a').addEventListener('click',()=>{ section.open = true })
    window.addEventListener('hashchange',openTable)
    openTable()
  }
  // A cast entry can mask both the relationship and the name surrounding
  // a public game title. Reveal those two spans together, never the whole list.
  const spoilerControls = new Map()
  function hideSpoilers(scope) {
    for (const [control,show] of spoilerControls) {
      if (scope.contains(control)) show(false)
    }
  }
  function installSpoilers() {
    const groups = new Map()
    let serial = 0
    for (const mask of article.querySelectorAll('.bulr')) {
      const row = mask.matches('span') ? mask.parentElement : mask
      if (!groups.has(row)) groups.set(row,[])
      mask.id ||= 'lr-spoiler-'+(++serial)
      groups.get(row).push(mask)
    }
    for (const [row,masks] of groups) {
      const control = button('',()=>show(masks[0].hidden))
      control.className = 'lr-spoiler-toggle'
      control.setAttribute('aria-controls',masks.map(mask=>mask.id).join(' '))
      function show(expanded) {
        for (const mask of masks) mask.hidden = !expanded
        control.setAttribute('aria-expanded',String(expanded))
        control.textContent = expanded ? ui('收起劇透') : ui('顯示劇透')
      }
      show(false)
      spoilerControls.set(control,show)
      if (row === masks[0]) row.before(control)
      else row.prepend(control)
    }
    // Do not restore an exposed passage from the browser's back/forward cache.
    window.addEventListener('pagehide',()=>hideSpoilers(article))
  }
  foldCast()
  foldExtras()
  foldTable()
  foldRankings()
  installSpoilers()
  function menu(parent, label, choices, all) {
    const box = make('label','lr-field',label)
    const select = make('select','')
    if (all) select.add(new Option(all,''))
    for (const value of choices) select.add(new Option(ui(value),value))
    select.addEventListener('change',resetPage)
    box.append(select)
    $(parent).append(box)
    return select
  }
  const choices = field => [...new Set(records.map(r => r[field]))]
  const filters = '.lr-filters'
  const score = menu(filters,ui('劇本評分'),ratings.filter(v=>choices('score').includes(v)),ui('全部評分'))
  // Append the combined choice so the original indices still work across editions.
  const high = '高評價'
  score.add(new Option(ui(high), high))
  const topRatings = new Set(['必玩','大推'])
  const role = menu(filters,ui('角色評分'),roles,ui('全部評分'))
  const venue = menu(filters,ui('地點'),choices('place').sort((a,b)=>a.localeCompare(b,'zh-TW')),ui('全部地點'))
  const note = menu(filters,ui('紀錄篩選'),['有心得','有售後','有重刷'],ui('全部紀錄'))
  const order = menu('.lr-tools',ui('排序'),['編號由大到小','編號由小到大','劇本評分高到低','角色評分高到低'])
  // Shortcuts drive the same visible controls as a manual selection. Keep the
  // query, role, venue, current review and sorting; never inspect review prose.
  const picks = [
    ['top',high,'',''],
    ['mystery','推理精選','推理本',''],
    ['replay','我重刷過','','有重刷']
  ].map(([key,label,type,record])=>{
    const active = ()=>score.value===high && genre===type && note.value===record
    const control = button(ui(label),()=>{
      const off = active()
      score.value = off ? '' : high
      genre = off ? '' : type
      note.value = off ? '' : record
      resetPage()
    })
    control.dataset.preset = key
    $('.lr-picks').append(control)
    return ()=>control.setAttribute('aria-pressed',String(active()))
  })
  const types = ['', ...Object.values(genres)]
  if (choices('genre').includes('未分類')) types.push('未分類')
  for (const value of types) {
    const chip = button(ui(value || '全部'),()=>{genre=value; resetPage()})
    chip.dataset.genre = value
    chip.append(make('small','',value ? byTitle(records.filter(r=>r.genre===value)).size : games.size))
    $('.lr-types').append(chip)
  }
  function playRow(r, primary) {
    const row = make('div','lr-row')
    const info = make('div','lr-info')
    const title = make('div','lr-name')
    title.append(make('small','','#'+r.id))
    if (primary) title.append(make('b','',r.title))
    const meta = make('div','lr-meta')
    const kind = make('span','lr-kind',ui(r.genre))
    kind.dataset.color = r.color
    meta.append(kind,make('span','',r.role),make('span','',r.place))
    info.append(title,meta)
    row.append(info)
    for (const [label,value] of [['劇本',r.score],['角色',r.feeling]]) {
      const cell = make('div','lr-rating')
      const badge = make('span','lr-badge',ui(value))
      badge.dataset.color = (label==='劇本'?scoreColors:roleColors)[
        (label==='劇本'?ratings:roles).indexOf(value)] || 'none'
      cell.append(make('small','',ui(label)),badge)
      row.append(cell)
    }
    if (!primary) return row
    const actions = make('div','lr-links')
    for (const [id,text] of [[r.review,'看心得'],[r.extra,'售後・有雷']]) {
      if (!id) continue
      const link = make('a','',ui(text))
      link.href = '#'+id
      link.setAttribute('aria-label',r.title+' '+ui(text))
      actions.append(link)
    }
    row.append(actions)
    return row
  }
  function result(plays) {
    const first = plays[0]
    const row = playRow(first,true)
    const count = games.get(first.title).length
    if (count===1) return row
    const label = ui('共 ')+playsText(count)+(plays.length<count?
      ui(' · 符合 {n} 場',plays.length):'')
    const title = row.querySelector('.lr-name')
    if (plays.length===1) {
      title.append(make('small','',label))
      return row
    }
    const more = make('div','lr-more')
    more.id = 'lr-plays-'+first.id
    more.hidden = !reviewFilter
    more.append(...plays.slice(1).map(r=>playRow(r,false)))
    const toggle = button('',()=>{more.hidden = !more.hidden; sync()})
    function sync() {
      toggle.textContent = label+(more.hidden?' ▾':' ▴')
      toggle.setAttribute('aria-expanded',String(!more.hidden))
      toggle.setAttribute('aria-label', ui(more.hidden?'展開{n}遊玩紀錄，':'收合{n}遊玩紀錄，',first.title)+label)
    }
    toggle.className = 'lr-plays'
    toggle.setAttribute('aria-controls',more.id)
    sync()
    title.append(toggle)
    row.append(more)
    return row
  }
  function draw() {
    for (const sync of picks) sync()
    for (const chip of $('.lr-types').children)
      chip.setAttribute('aria-pressed',String(chip.dataset.genre===genre))
    const words = query.value.trim().split(/\s+/).map(normalize)
    const rows = records.filter(r =>
      (!reviewFilter || r.review===reviewFilter) &&
      (!genre || genre===r.genre) &&
      (score.value===high ? topRatings.has(r.score) : !score.value || score.value===r.score) &&
      (!role.value || role.value===r.feeling) && (!venue.value || venue.value===r.place) &&
      (!note.value || [true,r.review,r.extra,games.get(r.title).length>1][note.selectedIndex]) &&
      words.every(w=>w.startsWith('#') ? r.id===w.slice(1) : r.search.includes(w) || r.id===w))
    rows.reverse()
    if(order.selectedIndex===1) rows.reverse()
    if(order.selectedIndex===2) rows.sort((a,b)=>ratings.indexOf(a.score)-ratings.indexOf(b.score))
    if(order.selectedIndex===3) rows.sort((a,b)=>roles.indexOf(a.feeling)-roles.indexOf(b.feeling))
    // The first matching play in the selected order represents each title.
    const groups = [...byTitle(rows).values()]
    const pages = Math.ceil(groups.length/size)
    page = Math.max(0,Math.min(page,pages-1))
    const start = size*page
    $('.lr-tools strong').textContent = groups.length+' / '+games.size+ui(' 本 · ')+playsText(rows.length)
      +(pages>1?' · '+ui('第 {n} 頁',(page+1)+' / '+pages):'')
    $('.lr-list').replaceChildren(...groups.slice(start,start+size).map(result))
    if (!rows.length) $('.lr-list').append(make('div','lr-empty',ui('沒有符合的紀錄，試試其他關鍵字或清除篩選。')))
    const pager = $('.lr-pager')
    pager.replaceChildren()
    if (pages<2) return
    function jump(target) {
      page = target
      draw()
      const first = $('.lr-list > .lr-row')
      first.tabIndex = -1
      first.focus({preventScroll:true})
      first.scrollIntoView({block:'start'})
    }
    const prev = button(ui('上一頁'),()=>jump(page-1)), next = button(ui('下一頁'),()=>jump(page+1))
    prev.disabled = page===0
    next.disabled = page===pages-1
    const select = make('select','')
    select.setAttribute('aria-label',ui('選擇頁碼'))
    for (let i=0;i<pages;i++) select.add(new Option((i+1)+' / '+pages,i))
    select.selectedIndex = page
    select.onchange = ()=>jump(select.selectedIndex)
    pager.append(prev,select,next)
  }
  function resetPage(){page=0;draw()}
  query.addEventListener('input',resetPage)
  $('.lr-clear').onclick=clearFilters
  function selectReview(id){
    const title = document.getElementById(id)?.querySelector('summary .lr-book')
    if (!title || !records.some(r=>r.review===id)) return
    reviewFilter = id
    scope.replaceChildren(make('span','',title.textContent),button(ui('顯示全部 ×'),clearFilters))
    scope.hidden = false
  }
  function clearFilters(){
    reviewFilter = ''
    scope.hidden = true
    query.value = genre = ''
    for(const field of [score,role,venue,note,order]) field.selectedIndex=0
    resetPage()
    query.focus()
  }
  // A one-use handoff only for explicit switches on this page. Keep queries
  // out of URLs, analytics and persistent storage. A venue is just an index.
  const editions=new Set(site?.locales
    .filter(locale=>locale.key!==site.current.key)
    .map(locale=>site.localize('/game/LARP/',locale.key)))
  const transfer = 'larp-switch-filters'
  const controls = [score,role,venue,note,order]
  document.addEventListener('click',e=>{
    const link = e.target.closest('.ph-language a[data-lang]')
    if (!link || link.origin!==location.origin || !editions.has(link.pathname) || link.target ||
        e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button>0) return
    const state = {
      when:Date.now(), from:location.pathname, to:link.pathname, q:query.value, page, genre, reviewFilter,
      choices:controls.map(s=>s.selectedIndex)
    }
    try {
      const data = JSON.stringify(state)
      sessionStorage.setItem(transfer,data)
      // If navigation is cancelled, the original document clears the handoff.
      setTimeout(()=>{
        try { if (sessionStorage.getItem(transfer)===data) sessionStorage.removeItem(transfer) } catch {}
      },30000)
    } catch {}
  },true)
  try {
    const data = sessionStorage.getItem(transfer)
    if (data) {
      sessionStorage.removeItem(transfer)
      const state = JSON.parse(data)
      const from = new URL(document.referrer)
      const age=Date.now()-state.when
      if (from.origin===location.origin && editions.has(from.pathname) && state.from===from.pathname && state.to===location.pathname &&
          age>=0 && age<30000 && Array.isArray(state.choices)) {
        if (typeof state.q==='string') query.value=state.q
        if (types.includes(state.genre)) genre=state.genre
        if (state.reviewFilter) selectReview(state.reviewFilter)
        controls.forEach((field,i)=>{
          const index=state.choices[i]
          if (Number.isInteger(index) && index>=0 && index<field.length) field.selectedIndex=index
        })
        if (Number.isInteger(state.page) && state.page>=0) page=state.page
      }
    }
  } catch {}
  draw()
})()
