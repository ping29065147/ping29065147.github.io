(function(){const api=(function routes(locales) {
  const lookup = new Map(locales.map(l=>[l.key,l]))
  const zhGuide='/game/a-equals-b/',enGuide='/game/a-equals-b-en/'
  function original(path) {
    const from=locales.find(l=>l.prefix&&(path===l.prefix||path.startsWith(l.prefix+'/')))
    const bare=(from?path.slice(from.prefix.length):path)||'/'
    return bare===enGuide?zhGuide:bare
  }
  function localize(path,key){
    const lang=lookup.get(key)
    if(!lang) throw new Error('Unknown locale '+key)
    const base=original(path)
    return key==='en'&&base===zhGuide?enGuide:lang.prefix+base
  }
  // Resolve against public table titles only, never role names or reviews.
  // Keep literal titles containing a qualifier and give full titles priority.
  const spoilerWords=/(?:無雷|无雷|無劇透|无剧透|spoiler[- ]free|no spoilers|ネタバレなし|스포 없이|스포일러 없는|sin spoilers)/
  const spoilerFree=new RegExp('^'+spoilerWords.source+'|'+spoilerWords.source+'$','i')
  function gameQuery(raw,titles){
    const clean=s=>s.normalize('NFKC').toLowerCase().replace(/[《》\s:·・]/g,'')
    const term=raw.normalize('NFKC').trim().replace(/\s+/g,' ')
    const full=clean(term)
    if(!full)return null
    const exact=titles.find(title=>clean(title)===full)
    if(exact)return exact
    const word=clean(term.replace(spoilerFree,''))
    if(!word)return null
    const match=titles.find(title=>clean(title)===word)
    if(match)return match
    // e.g. 青川 is the public subtitle in 蒼岐2:青川.
    const alias=titles.filter(title=>title.includes(':')&&clean(title.split(':').at(-1))===word)
    return alias.length===1?alias[0]:null
  }
  return {locales,original,localize,zhGuide,enGuide,spoilerFree,gameQuery}
})([{"key":"zh","lang":"zh-TW","href":"zh-Hant","prefix":"","label":"繁體中文","short":"繁中","og":"zh_TW"},{"key":"zh-cn","lang":"zh-CN","href":"zh-Hans","prefix":"/zh-cn","label":"简体中文","short":"简中","og":"zh_CN"},{"key":"en","lang":"en","href":"en","prefix":"/en","label":"English","short":"EN","og":"en_US","target":"英语"},{"key":"ja","lang":"ja","href":"ja","prefix":"/ja","label":"日本語","short":"日本語","og":"ja_JP","target":"日语"},{"key":"ko","lang":"ko","href":"ko","prefix":"/ko","label":"한국어","short":"한국어","og":"ko_KR","target":"韩语"},{"key":"es","lang":"es","href":"es","prefix":"/es","label":"Español","short":"ES","og":"es_ES","target":"西班牙语"}]);api.current=api.locales.find(l=>l.lang===document.documentElement.lang)||api.locales[0];window.PH_ARCHIVE_QUERY=(function archiveQueries(){
  const name=/(?:^|\s)cpe(?![a-z])/i
  const datePattern=/\b(\d{4})(?:\s*[年./–—-]\s*|\s+)(\d{1,2})(?:\s*[月./–—-]\s*|\s+)(\d{1,2})(?!\d)(?:\s*日)?/
  const monthPattern=/\b(20\d{2})\s*[年./–—-]\s*(\d{1,2})(?!\d)(?:\s*月)?/
  const position=/第\s*([1-7一二三四五六七])\s*[題题問]|\b(?:Q(?:uestion)?|P(?:roblem(?:a)?|regunta)?)\s*([1-7])\b|\b([1-7])\s*번(?:\s*문제)?/i
  const intent=/(?:題解|题解|解題|解题|解答|解法|解説|풀이|\bsolutions?|\bsoluci[oó]n|\bsoluciones)$/i
  const intro=/^(?:歷屆試題|歷屆考題|历届试题|历届考题|历年试题|考古題|考古题|題庫|题库|archive|past papers|past exams|過去問|기출문제|exámenes anteriores)(?=\s|$)/i
  const format={python:'Python',cpp:'C++',java:'Java',c:'C'}
  function languagePart(term,expectPosition=false){
    const lang=term.match(/(?:^|[\s./:–—-]|\(\s*)(c\+\+(?:11|14|17|20|23)?|cpp|c(?:語言|语言|言語)?|java|python(?:\s*3)?|py3?|파이썬)(?=$|[\s)]|[解題题程范範풀이版の])/i)
    if(!lang)return null
    const key=lang[1].toLowerCase()
    let end=lang.index+lang[0].length
    const tail=term.slice(end)
    // In "date Python 3" the 3 is an exam position. Python3, (Python 3)
    // and "date Q1 Python 3" are explicit language/version expressions.
    if(lang[0].startsWith('(')&&/^\s*\)/.test(tail))end+=tail.indexOf(')')+1
    else if(expectPosition&&/^python\s+3$/.test(key)&&!tail.trim()&&!term.slice(0,lang.index).trim())end--
    const text=(term.slice(0,lang.index)+' '+term.slice(end)).trim()
    const panel=key.startsWith('py')||key==='파이썬'?'python':key.startsWith('c++')||key==='cpp'?'cpp':key==='java'?'java':'c'
    return {text,panel}
  }
  function parse(value,repeatLabels=[]){
    const raw=value.normalize('NFKC').trim()
    const input=raw.replace(name,' ').trim().replace(intro,'').trim().replace(intent,'').trimEnd()
    let text=input,date='',number=0,panel=''
    const when=text.match(datePattern)||text.match(monthPattern)
    if(when){
      date=when.slice(1).map(part=>part.padStart(2,'0')).join('/')
      text=text.replace(when[0],' ').replace(/[·・]/g,' ').trim()
      for(const [before,after] of repeatLabels){
        const start=text.lastIndexOf(before)
        if(start>=0&&text.endsWith(after)&&/^\d+$/.test(text.slice(start+before.length,text.length-after.length))){
          text=text.slice(0,start).trim()
          break
        }
      }
    }else{
      // A year is a date constraint, except in explicit IDs such as UVa 2026.
      const year=text.match(/\b(20\d\d)\b(?:\s*年)?/)
      if(year&&!/(?:uva\s*[-–—]?|#)\s*$/i.test(text.slice(0,year.index))){
        date=year[1]
        text=text.replace(year[0],' ').trim()
      }
    }
    text=text.replace(position,(_,cn,other,ko)=>{
      number=Number(cn||other||ko)||'一二三四五六七'.indexOf(cn)+1
      return ' '
    }).trim()
    const code=languagePart(text,date.length===10&&!number)
    if(code&&(date||number||code.text||name.test(raw))){
      panel=code.panel
      text=code.text
    }
    // Leave a leading digit in titles such as "2 the 9s". A bare
    // position is unambiguous only in a specific exam.
    if(date.length===10&&!number&&/^#?[1-7]$/.test(text)){
      number=Number(text.at(-1))
      text=''
    }
    const id=text.match(/^(?:uva(?:\s*[-–—])?(?:\s*#)?|#)\s*(\d+)$/i)?.[1]
    const numeric=/^\d{3,5}$/.test(text)&&!/^20\d\d$/.test(text)
    // Match a standalone problem ID separately from the remaining words.
    // Digits embedded in titles such as "498-bis" are not problem IDs.
    if(!id&&!numeric){
      const token=text.match(/(?:^|\s)(?:uva\s*[-–—]?\s*#?\s*|#\s*)?(\d{3,5})(?=$|\s)/i)
      if(token){
        const qualifier=text.replace(token[0],' ').trim().replace(/^[-–—:.]\s*/,'')
        if(qualifier)return {input,date,number,panel,text:qualifier,exact:String(Number(token[1])),qualifier}
      }
    }
    const exact=id?id.replace(/^0+(?=\d)/,''):numeric&&(date||number||name.test(raw))?String(Number(text)):''
    return {input,date,number,panel,text,exact}
  }
  return {name,datePattern,monthPattern,position,intent,format,languagePart,parse}
})();window.PH_I18N=api})();