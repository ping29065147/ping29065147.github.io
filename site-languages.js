(function(){const api=(function routes(locales,aliases={}) {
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
  const categoryWords=/(?:劇本殺|剧本杀|谋杀之谜|謀殺之謎|\blarp\b|murder mystery games?|マーダーミステリー|머더\s*미스터리|(?:juegos de )?rol en vivo)/i
  const gameCategory=new RegExp('^'+categoryWords.source+'|'+categoryWords.source+'$','i')
  // Strip a separator only at an explicit spoiler qualifier, after trying
  // the literal title. A dash or vertical bar can be part of a game's name.
  const safePrefix=new RegExp('^'+spoilerWords.source+'\\s*[|–—-]\\s*','i')
  const safeSuffix=new RegExp('\\s*[|–—-]\\s*'+spoilerWords.source+'$','i')
  const reviewWords=/(?:遊玩心得|游玩心得|心得|評價|评价|評分|评分|推薦|推荐|\b(?:reviews?|ratings?|recommendations?)\b|感想|評価|レビュー|おすすめ|후기|평가|추천|reseñas?|valoraci[oó]n(?:es)?|recomendaci[oó]n(?:es)?)/
  const qualifier='(?:'+[categoryWords,spoilerWords,reviewWords].map(r=>r.source).join('|')+')'
  const wrapped='\\(\\s*'+qualifier+'(?:\\s*'+qualifier+')?\\s*\\)'
  const edge='(?:'+qualifier+'|'+wrapped+')'
  const front=new RegExp('^'+edge,'i'),back=new RegExp(edge+'$','i')
  const pairs={'【':'】','「':'」','『':'』','《':'》','“':'”','‘':'’','"':'"',"'":"'","[":"]"}
  const unquote=s=>s.length>1&&pairs[s[0]]===s.at(-1)?s.slice(1,-1).trim():s
  const gameIntent=term=>front.test(term)||back.test(term.replace(/[?!]+$/,'').trimEnd())
  function gameQuery(raw,titles){
    const clean=s=>s.normalize('NFKC').toLowerCase().replace(/[《》\s:·・]/g,'')
    const term=raw.normalize('NFKC').trim().replace(/\s+/g,' ')
    if(!term)return null
    // Keep the literal spelling. Try punctuation and paired quotation marks
    // only at the edges, in either order with the public search qualifiers.
    const variants=new Set([term])
    for(let i=0;i<6;i++){
      const size=variants.size
      for(const value of [...variants]){
        variants.add(value.replace(/[?!]+$/,'').trimEnd())
        variants.add(unquote(value))
        variants.add(value.replace(front,'').trim())
        variants.add(value.replace(back,'').trim())
        variants.add(value.replace(safePrefix,'').replace(safeSuffix,'').trim())
      }
      if(variants.size===size)break
    }
    const words=new Set([...variants].map(clean).filter(Boolean))
    for(const word of words){
      const exact=titles.filter(title=>clean(title)===word)
      if(exact.length)return exact.length===1?exact[0]:null
      const converted=titles.filter(title=>Object.hasOwn(aliases,title)&&clean(aliases[title])===word)
      if(converted.length)return converted.length===1?converted[0]:null
    }
    // Check subtitles only after full titles. Count a title once across
    // spellings and decline ambiguous aliases, even across writing systems.
    for(const word of words){
      const alias=titles.filter(title=>[title,aliases[title]].some(name=>
        typeof name==='string'&&name.includes(':')&&clean(name.split(':').at(-1))===word))
      if(alias.length)return alias.length===1?alias[0]:null
    }
    return null
  }
  return {locales,original,localize,zhGuide,enGuide,spoilerFree,gameCategory,gameIntent,gameQuery}
})([{"key":"zh","lang":"zh-TW","href":"zh-Hant","prefix":"","label":"繁體中文","short":"繁中","og":"zh_TW"},{"key":"zh-cn","lang":"zh-CN","href":"zh-Hans","prefix":"/zh-cn","label":"简体中文","short":"简中","og":"zh_CN"},{"key":"en","lang":"en","href":"en","prefix":"/en","label":"English","short":"EN","og":"en_US","target":"英语"},{"key":"ja","lang":"ja","href":"ja","prefix":"/ja","label":"日本語","short":"日本語","og":"ja_JP","target":"日语"},{"key":"ko","lang":"ko","href":"ko","prefix":"/ko","label":"한국어","short":"한국어","og":"ko_KR","target":"韩语"},{"key":"es","lang":"es","href":"es","prefix":"/es","label":"Español","short":"ES","og":"es_ES","target":"西班牙语"}],{"赤紅之瞳":"赤红之瞳","女廁":"女厕","來解決一切的名偵探也死了":"来解决一切的名侦探也死了","繡花鞋":"绣花鞋","告別詩":"告别诗","我的朋友是一具會說話的屍體":"我的朋友是一具会说话的尸体","關於Y的奇蹟":"关于Y的奇迹","殯儀館":"殡仪馆","迪賽普":"迪赛普","鈴蘭女校2:富江花子":"铃兰女校2:富江花子","來電":"来电","不靠譜魔法指南":"不靠谱魔法指南","賣快樂的人":"卖快乐的人","還願":"还愿","因火成煙":"因火成烟","流氓敘事":"流氓叙事","病嬌男孩的精分日記":"病娇男孩的精分日记","病嬌男孩的戀愛日記":"病娇男孩的恋爱日记","推理作家的謀殺藝術":"推理作家的谋杀艺术","無盡夏的謊言":"无尽夏的谎言","廢墟中的偵探少女":"废墟中的侦探少女","沉默少女的溫柔暴動":"沉默少女的温柔暴动","沒頭腦東西不傷心":"没头脑东西不伤心","千佛夢":"千佛梦","顛倒生死的推理論戰":"颠倒生死的推理论战","布杜拉島":"布杜拉岛","花與挽歌":"花与挽歌","鐘鳴島的幽靈":"钟鸣岛的幽灵","時間演奏者的終章":"时间演奏者的终章","檔案。玻璃屋":"档案。玻璃屋","鈴蘭女校":"铃兰女校","貓島謀殺循環":"猫岛谋杀循环","羅拉西里的巫女":"罗拉西里的巫女","犬山謀殺循環":"犬山谋杀循环","馬丁內斯死在驚奇館":"马丁内斯死在惊奇馆","兇手是瑪莉":"凶手是玛莉","丁達爾克的神奇夜":"丁达尔克的神奇夜","月光酒館":"月光酒馆","不良少女與獨眼Kitty貓":"不良少女与独眼Kitty猫","天黑之後吃掉人魚":"天黑之后吃掉人鱼","詭計暫無":"诡计暂无","季風吹過橘色的海":"季风吹过橘色的海","安美納斯DE死亡推想o":"安美纳斯DE死亡推想o","戲鬼":"戏鬼","燈影裡的烏有鄉":"灯影里的乌有乡","病嬌3:近乎正常的我們":"病娇3:近乎正常的我们","傘靈:深夜酒館":"伞灵:深夜酒馆","深山中的悲鳴夜":"深山中的悲鸣夜","客西馬尼園的禱告":"客西马尼园的祷告","醫學院詭談2":"医学院诡谈2","北緯52度":"北纬52度","櫻，再會霜汐子":"樱，再会霜汐子","九州四海入鏡來":"九州四海入镜来","立方館":"立方馆","萬仞青山聽水寒":"万仞青山听水寒","風林火山":"风林火山","幻方館":"幻方馆","崇山樂園1":"崇山乐园1","逃出迷霧鎮":"逃出迷雾镇","蒼岐":"苍岐","同歸於盡":"同归于尽","戀路十六夜":"恋路十六夜","雀色蟬時雨":"雀色蝉时雨","崇山樂園2:小丑回魂":"崇山乐园2:小丑回魂","詭計甜美的死去":"诡计甜美的死去","大話西遊之一生所愛":"大话西游之一生所爱","幽靈小船":"幽灵小船","作者不詳":"作者不详","調音師:深淵下的泛音":"调音师:深渊下的泛音","白衣傾城":"白衣倾城","直刺天空的長矛":"直刺天空的长矛","山崗上的長風":"山岗上的长风","密室情侶生存指南":"密室情侣生存指南","河西家萬里":"河西家万里","請將我深埋":"请将我深埋","終焉之時的崩壞與獻祭":"终焉之时的崩坏与献祭","紅豆":"红豆","極夜":"极夜","1/2世界推理法則":"1/2世界推理法则","洗劫倫敦所有的玫瑰":"洗劫伦敦所有的玫瑰","散場2:遺憾也值得":"散场2:遗憾也值得","幾千春":"几千春","青山雲海":"青山云海","臣心好亂":"臣心好乱","星光電台":"星光电台","黑貓3:他從東方來":"黑猫3:他从东方来","二流貨色":"二流货色","廣島之戀":"广岛之恋","蒼岐2:青川":"苍岐2:青川","獨家古惑仔":"独家古惑仔","南牆":"南墙","迷失東京":"迷失东京","途經北海道":"途经北海道","粉燈":"粉灯","有花無實":"有花无实","當殺意漸起之時":"当杀意渐起之时","觀山海:雙生":"观山海:双生","山楂林終:紅梅花下":"山楂林终:红梅花下","溫床":"温床","偉大的一生":"伟大的一生","二十四橋明月夜":"二十四桥明月夜","閻羅夫人":"阎罗夫人","極晝之下":"极昼之下","豐饒合唱團":"丰饶合唱团","洗劫羅馬所有的情書":"洗劫罗马所有的情书","童話":"童话","雨疏風驟 海棠依舊":"雨疏风骤 海棠依旧","滄溟吟":"沧溟吟","孫策":"孙策","舊賦":"旧赋","惡之華":"恶之华","雨霖鈴":"雨霖铃","再見黎明":"再见黎明","兵臨城下(邪惡蛋版)":"兵临城下(邪恶蛋版)","此時彼刻之人":"此时彼刻之人","獵人筆記:雪夜":"猎人笔记:雪夜","女優浮世簿":"女优浮世簿","我夢見你也夢見我":"我梦见你也梦见我","九不思議街2雪境迷航":"九不思议街2雪境迷航","殺死巫師":"杀死巫师","那被遺忘的名字":"那被遗忘的名字","鹿川島的黑髮少女":"鹿川岛的黑发少女","梧桐:相見歡":"梧桐:相见欢","歸桑梓":"归桑梓","金針銀線":"金针银线","一夫一妻環島異聞":"一夫一妻环岛异闻","風煙倦":"风烟倦","竊雲台":"窃云台","諜影:南京風沙":"谍影:南京风沙","聊齋異世錄":"聊斋异世录","未有來時":"未有来时","諜影:重慶迷霧":"谍影:重庆迷雾","誠如惡魔低語":"诚如恶魔低语","罪示錄.夙":"罪示录.夙","風禾盡起":"风禾尽起","秦風頌":"秦风颂","元氣少女從天而降":"元气少女从天而降","罪示錄.妄":"罪示录.妄","魔王城詭計法則":"魔王城诡计法则","初戀の未解決事件":"初恋の未解决事件","六角館の謀殺鑒賞":"六角馆の谋杀鉴赏","梁間小話":"梁间小话","那時的我們":"那时的我们","諜影:申城風暴":"谍影:申城风暴","旋轉謀殺樂園":"旋转谋杀乐园","斑馬還沒睡":"斑马还没睡","女俠請留步":"女侠请留步","燃燒":"燃烧","朝露辭":"朝露辞","滄溟吟2:混沌":"沧溟吟2:混沌","請君入甕":"请君入瓮","東君書院":"东君书院","紅顏易老":"红颜易老","未逢春時":"未逢春时","二流貨色II:青花":"二流货色II:青花","鈴蘭女校3夏日再現":"铃兰女校3夏日再现","盛大登場":"盛大登场","她未能歌頌的明日":"她未能歌颂的明日","流氓敘事(二刷版)":"流氓叙事(二刷版)","諾登斯讚歌":"诺登斯赞歌","終極本源":"终极本源","碌碌無為的我與等候千年的神":"碌碌无为的我与等候千年的神","無圖區":"无图区","未有來時III:殺意循環":"未有来时III:杀意循环","無相人考古奇案":"无相人考古奇案","天驕":"天骄","玉藻前終焉之時":"玉藻前终焉之时"});api.current=api.locales.find(l=>l.lang===document.documentElement.lang)||api.locales[0];window.PH_ARCHIVE_QUERY=(function archiveQueries(){
  const name=/(?:^|\s)cpe(?![a-z])/i
  const datePattern=/\b(\d{4})(?:\s*[年./–—-]\s*|\s+)(\d{1,2})(?:\s*[月./–—-]\s*|\s+)(\d{1,2})(?!\d)(?:\s*日)?/
  // An eight-digit exam date has no overlap with a UVa number. Keep the
  // components separate from title digits, decimals and longer identifiers.
  // Accept a directly attached Q1 or P1, but not a ninth digit or an
  // arbitrary alphanumeric suffix. Keep the same 1–7 range as position.
  const compactDate=/(?<![\dA-Za-z.#])(20\d\d)(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?=(?![\dA-Za-z]|\.\d)|[qp][1-7]\b)/i
  const monthPattern=/\b(20\d{2})\s*[年./–—-]\s*(\d{1,2})(?!\d)(?:\s*月)?/
  const position=/第\s*([1-7一二三四五六七])\s*[題题問]|\b(?:Q(?:uestion)?|P(?:roblem(?:a)?|regunta)?)\s*([1-7])\b|\b([1-7])\s*번(?:\s*문제)?/i
  const intent=/(?:題解|题解|解題|解题|解答|解法|解説|풀이|\bsolutions?|\bsoluci[oó]n|\bsoluciones)$/i
  const intro=/^(?:歷屆試題|歷屆考題|历届试题|历届考题|历年试题|考古題|考古题|題庫|题库|archive|past papers|past exams|過去問|기출문제|exámenes anteriores)(?=\s|$)/i
  const format={python:'Python',cpp:'C++',java:'Java',c:'C'}
  // The localized badges separate techniques with a middle dot. Some English
  // labels use commas. Keep +, / and version numbers in the individual tokens.
  const terms=text=>text.split(/[\s·・,、]+/).filter(Boolean)
  // Keep the accepted language/version combinations identical for direct
  // problem links, CPE shortcuts and the archive's own search box.
  // A Python 3 minor/patch version selects the existing Python solution.
  // Recognize Java LTS labels without claiming Java 1–7 exam positions.
  // Keep tokens bounded so names such as "Pythonic" are still ordinary text.
  const language=/(?:c\+\+(?:\s*(?:11|14|17|20|23))?|cpp|c(?:語言|语言|言語)?|java(?:\s*(?:8|11|17|21|25))?|(?:python|py)(?:\s*3(?:\.\d{1,2}){0,2})?|파이썬)/
  const boundary=/(?=$|[\s)?!]|[解題题程范範풀이版の])/
  const joined=new RegExp(/(^|\s)((?:(?:uva|leetcode|lc|力扣)\s*[-–—]?\s*)?#?\d{1,6})/.source+'(?='+language.source+boundary.source+')','i')
  const tokenPattern=new RegExp(/(?:^|[\s./:–—-]|\(\s*)/.source+'('+language.source+')'+boundary.source,'i')
  const separateCode=value=>value.replace(joined,'$1$2 ')
  function languagePart(term,archive=false){
    const lang=term.match(tokenPattern)
    if(!lang)return null
    const key=lang[1].toLowerCase()
    let end=lang.index+lang[0].length
    const tail=term.slice(end)
    if(lang[0].startsWith('(')&&/^\s*\)/.test(tail))end+=tail.indexOf(')')+1
    if(/^[?!]+$/.test(term.slice(end)))end=term.length
    // Keep "Java 21" and "LC C++ 14" as problem shortcuts when there is
    // no other context. A date or an explicit ID makes the version clear.
    const standalone=!archive&&/^(?:(?:uva|leetcode|lc|力扣)\s+)?(?:java|c\+\+)\s+\d+$/i.test(term)
    const text=standalone?term.replace(/(?:java|c\+\+)\s+/i,''):(term.slice(0,lang.index)+' '+term.slice(end)).trim()
    const panel=key.startsWith('py')||key==='파이썬'?'python':key.startsWith('c++')||key==='cpp'?'cpp':key.startsWith('java')?'java':'c'
    return {text,panel}
  }
  function parse(value,repeatLabels=[],isLiteral=()=>false){
    const raw=value.normalize('NFKC').trim()
    // Strip a question ending only if the rest is structured input or has
    // an explicit solution suffix. Keep punctuation in titles and keywords.
    const plain=raw.replace(/[?!]+$/,'').trimEnd()
    if(plain&&plain!==raw){
      const parsed=read(plain,repeatLabels,isLiteral)
      if(intent.test(plain)||!parsed.text||parsed.exact&&!parsed.qualifier||/^\d{3,5}$/.test(parsed.text))return parsed
    }
    return read(raw,repeatLabels,isLiteral)
  }
  function read(raw,repeatLabels,isLiteral){
    const input=separateCode(raw.replace(name,' ').trim().replace(intro,'').trim().replace(intent,'').trimEnd()
      .replace(compactDate,'$1/$2/$3'))
    let text=input,date='',number=0,panel=''
    const when=text.match(datePattern)||text.match(monthPattern)
    if(when){
      date=when.slice(1).map(part=>part.padStart(2,'0')).join('/')
      text=text.replace(when[0],' ').replace(/[·・,、]/g,' ').trim()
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
    // Match the Python 3 badge even with a date. Offer a Q3 shortcut for
    // the previously ambiguous form. "Python Q3" and "3 Python" stay exact.
    const python3Choice=date.length===10&&!number&&/^py(?:thon)?\s+3$/i.test(text)
    const code=languagePart(text,true)
    // A version label on its own is also useful when the date is selected
    // from the archive dropdown instead of being typed into the search box.
    if(code&&(date||number||code.text||name.test(raw)||/\d/.test(text))){
      panel=code.panel
      text=code.text
    }
    // A full date allows a position before or after the other terms.
    // Preserve numeric titles ("2 the 9s", "Dominos 2"), decimals and fractions.
    if(date.length===10&&!number&&!isLiteral(text)&&!/^2\s+the\s+9s\b/i.test(text)){
      const slot=text.match(/^#?([1-7])(?:\.(?!\d)\s*|\s+|$)/)||
        (!/^uva\s*#?\d$/i.test(text)&&text.match(/\s+#?([1-7])\.?$/))
      if(slot){
        number=Number(slot[1])
        text=(text.slice(0,slot.index)+' '+text.slice(slot.index+slot[0].length)).trim()
      }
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
    return {input,date,number,panel,text,exact,python3Choice}
  }
  // Both entry points must match every constraint against ONE record.
  // The widget applies its own dropdown filters and sorting afterwards.
  function matcher({text,date,number,panel,exact,qualifier},exactPositions){
    const norm=value=>value.normalize('NFKC').toLowerCase().replace(/[\s_./–—’'-]+/g,'')
    // Don't find DSU inside "Odd Sum" or LIS in "List". Lowercase "bit"
    // still searches for bit operations, uppercase BIT means a Fenwick tree.
    const words=terms(text).map(word=>({
      value:word==='BIT'?'fenwick':norm(word),
      abbreviation:word==='BIT'||/^(DP|BFS|DFS|LIS|LCS|MST|DSU|PQ|APSP|MITM|GCD|LCM|EGCD|KMP|RLE)$/i.test(word)
    }))
    const title=text.match(/^uva\s*[-–—]?\s*#?\s*(\d{1,6})(?:\s*[-–—:.]\s*|\s+)(.+)$/i)
    const titleKey=norm(title?title[2]:text)
    const titleId=title&&String(Number(title[1]))
    const exactPosition=exactPositions.get(norm(text))
    const preferred=/^\d+$/.test(text)?text.replace(/^0+(?=\d)/,''):null
    const isTitle=r=>r.titleKey===titleKey&&(!titleId||r.id===titleId)
    const matches=r=>(!panel||!r.panels||r.panels.includes(panel))
      && (!date||r.date.startsWith(date)) && (!number||number===r.number)
      && (!exact||r.id===exact)
      && (exact&&!qualifier?true:exactPosition?r.number===exactPosition:
        r.id===preferred||isTitle(r)||words.every(({value,abbreviation})=>abbreviation&&r.methods
        ? r.methods.includes(' '+value+' ')
        : r.search.includes(value)||r.methods?.includes(' '+value)))
    return {matches,preferred,isTitle}
  }
  return {name,datePattern,compactDate,monthPattern,position,intent,format,separateCode,languagePart,terms,parse,matcher}
})();window.PH_I18N=api})();