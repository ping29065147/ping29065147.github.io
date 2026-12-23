(() => {
  const root = document.getElementById('cpe-db')
  const heading = document.getElementById('cpe歷屆考題-參考解答')
  if (!root || !heading || !root.hidden) return

  // Optional topic hints. New links work without an entry here.
  const topics = {
    748:'數學 大數乘法 高精度 小數 次方',
    993:'貪心 數學 因數分解 各位數乘積',
    1644:'數學 質數間距 埃氏篩法',
    10066:'動態規劃 DP 最長共同子序列 LCS',
    10106:'數學 大數乘法 直式乘法 字串',
    10200:'數學 質數判斷 前綴和 百分比 四捨五入',
    10382:'貪心 區間覆蓋 幾何 排序 灑水器',
    11067:'動態規劃 DP 障礙物 最短路徑計數 小紅帽',
    11344:'數學 字串 大數取餘數 最小公倍數 整除',
    12694:'貪心 活動選擇 區間排程 會議室',
    686:'數學 質數 哥德巴赫猜想 埃氏篩法',
    696:'數學 棋盤 騎士 分類討論',
    1200:'字串 剖析 一元一次方程式 向下取整',
    1730:'數學 因數和 整除分塊 最小公倍數 等差級數',
    10004:'圖論 BFS 二分圖 雙色著色 廣度優先搜尋',
    10142:'模擬 選舉 排序投票 淘汰 計票',
    11264:'貪心 硬幣 找零 幣值',
    12382:'圖論 最大流 最小割 排序 前綴和 燈泡',
    12797:'圖論 BFS 位元枚舉 最短路徑 大小寫',
    13185:'數學 真因數 完全數 不足數 過剩數',
    255:'模擬 棋盤 座標 邊界判斷',
    294:'數學 數論 質因數分解 因數個數 埃氏篩法',
    679:'模擬 完全二元樹 奇偶數 落球',
    846:'數學 平方根 找規律 最少步數',
    1056:'圖論 Floyd-Warshall 全點對最短路徑 直徑',
    1207:'動態規劃 DP 編輯距離 字串 Levenshtein',
    1262:'字串 集合交集 字典序 混合進位 密碼',
    10530:'模擬 猜數字 區間 上下界',
    11157:'貪心 隔石跳 往返 最大跳躍距離',
    13257:'字串 子序列 枚舉 去重 車牌',
    108:'動態規劃 最大子矩形 Kadane 最大連續和',
    380:'模擬 電話轉接 循環偵測 時間區間',
    815:'模擬 排序 水位 體積 百分比',
    855:'數學 中位數 曼哈頓距離 排序',
    1316:'貪心 優先佇列 最小堆積 排程 截止期限',
    1640:'數學 數位計數 前綴和 前導零',
    10191:'模擬 時間轉換 區間 最長空檔',
    11957:'動態規劃 DP 棋盤 跳棋 路徑計數',
    12869:'數學 階乘 尾零 區間計數',
    12918:'數學 等差級數 最差情況',
    160:'數學 質數 階乘 勒讓德公式 輸出格式',
    300:'模擬 曆法 日期轉換 週期 取餘數',
    442:'資料結構 Stack 堆疊 矩陣乘法 括號',
    512:'模擬 試算表 座標追蹤 插入刪除',
    1193:'貪心 區間選點 排序 幾何 雷達',
    10336:'圖論 BFS 連通區塊 地圖 排序',
    11121:'數學 負二進位 進位轉換 餘數',
    11240:'貪心 子序列 高低交錯 轉折點',
    12455:'動態規劃 DP 01背包 子集合總和 鋼條',
    12546:'數學 最小公倍數 質因數分解 乘法原理',
    340:'陣列 計數 猜數字 模擬',
    543:'數學 質數 篩法 哥德巴赫猜想',
    1118:'數學 組合 第二類斯特林數 位元運算 奇偶性',
    10150:'圖論 BFS 最短路徑 字典 單字接龍',
    10273:'模擬 週期 最小公倍數 牛奶',
    10355:'數學 幾何 線段與球體交集 內積',
    10539:'數學 質數冪 篩法 二分搜尋',
    10858:'遞迴與搜尋 DFS 因數分解 字典序',
    11518:'圖論 BFS 有向圖 多起點 骨牌',
    13242:'枚舉 連續區間 加權平均 溫度',
    417:'數學 組合 字典序 字串 編號',
    665:'枚舉 天平 假幣 輕重判斷',
    907:'搜尋 二分搜尋 貪心 最小化最大值 露營',
    10125:'搜尋 二分搜尋 兩數和 排序',
    10130:'動態規劃 DP 01背包 多人查詢',
    10344:'遞迴與搜尋 DFS 排列 回溯 運算子',
    10365:'枚舉 因數 長方體 表面積',
    10405:'動態規劃 LCS 最長共同子序列 字串',
    10665:'排序 字典序 貪心 信件格 計數',
    11039:'貪心 排序 正負交錯 樓層',
    272:'字串 引號替換 狀態切換',
    476:'數學 幾何 矩形 點與邊界',
    10012:'遞迴與搜尋 DFS 排列 幾何 圓相切 剪枝',
    10015:'數學 約瑟夫問題 質數 篩法 遞推',
    10176:'數學 二進位 大數 取餘數',
    10465:'動態規劃 DP 完全背包 漢堡',
    11150:'數學 空瓶兌換 貪心',
    256:'枚舉 平方數 補零 數字拆解',
    737:'數學 幾何 立方體 區間交集 體積',
    10170:'數學 二分搜尋 等差級數 累計天數',
    10929:'數學 字串 11的倍數 交錯和',
    10994:'數學 前綴和 末位非零數字 規律',
    11001:'枚舉 數學 最大值 項鍊',
    11713:'字串 母音 字元比對',
    12149:'數學 正方形 計數 平方和',
    12439:'數學 閏年 日期 區間計數',
    12503:'模擬 陣列 機器人 指令',
    105:'陣列 天際線 區間最大值 轉折點',
    141:'模擬 棋盤旋轉 集合 重複狀態',
    264:'數學 對角線 規律 分數',
    401:'字串 回文 鏡像 字元對照',
    406:'數學 質數 篩法 中間區間',
    10018:'模擬 回文 反轉數字 取餘數',
    10019:'數學 進位轉換 二進位 十六進位 位元計數',
    10235:'數學 質數 反轉數字 試除法',
    11917:'資料結構 Map 字串查詢 條件判斷',
    12602:'數學 字串 二十六進位 進位轉換',
    409:'字串 關鍵字 完整單字 大小寫',
    494:'字串 單字計數 狀態判斷',
    579:'數學 時鐘 時針 分針 夾角',
    591:'數學 平均值 最少搬移次數',
    630:'字串 排序 字母重組 異位詞',
    1585:'模擬 字串 連續計分',
    10474:'搜尋 二分搜尋 排序 lower_bound',
    10783:'數學 奇數和 區間求和',
    11005:'枚舉 進位轉換 取餘數 最小成本',
    11054:'貪心 前綴和 最小搬運量',
    455:'字串 最小週期 枚舉 重複字串',
    490:'字串 二維陣列 順時針旋轉 空白補齊',
    499:'字串 字母統計 大小寫 出現次數',
    948:'貪心 費氏數列 Fibonacci 進位轉換',
    10062:'排序 ASCII 字元統計 次數排序',
    10082:'字串 鍵盤位移 字元對照',
    10487:'排序 雙指標 最接近的和',
    11389:'貪心 排序 配對 最小加班費',
    11764:'模擬 高低差 相鄰比較',
    11942:'陣列 單調性 遞增 遞減',
    482:'陣列 索引重排 字串 輸出格式',
    496:'資料結構 集合 交集 子集合',
    865:'字串 字元對照 逐行替換',
    1225:'數學 位數統計 取餘數',
    1587:'排序 幾何 長方體 配對',
    10038:'陣列 相鄰差 絕對值 標記法',
    10056:'數學 機率 等比級數',
    11192:'字串 分組反轉 reverse',
    11364:'貪心 最大值 最小值 距離',
    12195:'模擬 字串 音符 小節 分數',
    145:'模擬 時間換算 跨日 通話費 輸出格式',
    299:'排序 逆序對 相鄰交換 泡沫排序',
    488:'模擬 巢狀迴圈 圖形輸出 空行',
    913:'數學 奇數和 等差數列 規律',
    10071:'數學 物理 等加速度 位移',
    10409:'模擬 骰子 方向 相對面',
    10633:'數學 代數 商與餘數 末位數',
    11455:'數學 幾何 四邊形 排序',
    11743:'模擬 字串 Luhn 檢查碼 位數和',
    13190:'資料結構 優先佇列 最小堆積 排程 priority_queue',
    1583:'枚舉 位數和 搜尋範圍',
    1594:'模擬 環狀陣列 相鄰差 絕對值',
    10101:'遞迴與搜尋 大數單位 數字轉文字 輸出格式',
    10221:'數學 幾何 弧長 弦長 角度換算',
    10420:'資料結構 Map 國家統計 字典序',
    10550:'模擬 轉盤 方向 取餘數',
    11220:'字串 分割單字 逐行讀取 下標',
    11636:'貪心 倍增 最少貼上次數',
    11678:'資料結構 集合 差集 去除重複',
    12650:'陣列 標記法 找缺少的編號',
    263:'模擬 數字鏈 排序 集合',
    1237:'搜尋 線性搜尋 區間判斷',
    1368:'字串 逐欄統計 字典序',
    10222:'字串 鍵盤位移 字元對照',
    10813:'模擬 賓果 二維陣列 連線判斷',
    11417:'數學 最大公因數 前綴和 預處理',
    11541:'字串 RLE 連續重複次數',
    11677:'數學 時間換算 跨日',
    12820:'字串 字母統計 頻率判重',
    12970:'數學 分數約分 交叉相乘 最大公因數',
    10190:'數學 連續整除 次方判斷',
    10789:'字串 出現次數 質數判斷 ASCII',
    10903:'模擬 剪刀石頭布 勝率',
    10931:'數學 二進位 位元計數',
    11000:'動態規劃 遞推 蜜蜂數量',
    11219:'模擬 日期比較 年齡 生日',
    11332:'數學 數位和 數根',
    12592:'資料結構 Map 口號查詢 整行輸入',
    12959:'陣列 回合分數 同分判斷',
    13055:'資料結構 Stack 堆疊 夢境',
    834:'數學 連分數 輾轉相除法',
    10035:'模擬 直式加法 進位次數',
    10093:'數學 進位轉換 數位和 整除',
    10161:'數學 螞蟻座標 完全平方數 找規律',
    10242:'數學 平行四邊形 向量 座標',
    10443:'模擬 矩陣 剪刀石頭布 同步更新',
    11349:'陣列 矩陣 中心對稱',
    11576:'字串 前綴後綴 重疊 跑馬燈',
    11824:'貪心 土地價格 排序 乘法溢位',
    11934:'枚舉 二次多項式 整除',
    392:'模擬 多項式 格式化輸出',
    573:'模擬 蝸牛爬井 整數運算',
    10008:'字串 字母次數統計 排序',
    10041:'數學 中位數 最小距離和',
    10107:'排序 中位數 插入排序',
    10110:'數學 完全平方數 因數個數',
    10908:'陣列 矩陣 中心擴張 正方形',
    11233:'字串 英文複數 字尾判斷 Map',
    11634:'模擬 平方取中法 循環判斷',
    12015:'陣列 最大值 並列排名',
    382:'數學 真因數和 完全數',
    441:'遞迴與搜尋 DFS 組合',
    483:'字串 單字反轉',
    541:'陣列 矩陣 奇偶檢查',
    10268:'數學 多項式微分 秦九韶演算法 Horner',
    10327:'排序 逆序對 相鄰交換',
    10815:'字串 單字切割 Set 去重複',
    11063:'枚舉 兩兩相加 判斷重複',
    11461:'數學 完全平方數 平方根',
    12250:'字串 語言判斷 查表',
    100:'數學 3n+1 迴圈長度',
    706:'模擬 七段顯示器 字元繪圖',
    10010:'字串 八方向搜尋',
    10079:'數學 等差級數 切披薩',
    10252:'字串 字母次數統計',
    10591:'數學 各位數平方和 循環判斷',
    10935:'資料結構 Queue 丟牌模擬',
    11321:'排序 自訂比較函式 餘數',
    11639:'數學 矩形交集面積',
    11956:'模擬 循環陣列 十六進位',
    10878:'字串 二進位 ASCII 解碼', 10377:'模擬 迷宮方向與座標', 10696:'數學 遞迴規律',
    10226:'資料結構 Map 樹種統計', 10534:'貪心 雙向 LIS', 1062:'貪心 LIS 貨櫃堆疊',
    10721:'動態規劃 DP 組合計數', 10954:'貪心 優先佇列合併', 11286:'排序 Map 組合計數',
    11456:'動態規劃 LIS 火車排序', 11747:'圖論 Kruskal 並查集', 11995:'資料結構 容器模擬',
    1203:'資料結構 優先佇列排程', 12442:'圖論 DFS 可達點計數', 315:'圖論 DFS 割點',
    357:'動態規劃 DP 零錢組合', 514:'資料結構 Stack 車廂調度', 673:'資料結構 Stack 括號配對',
    820:'圖論 Ford-Fulkerson 最大流', 821:'圖論 Floyd-Warshall', 929:'圖論 Dijkstra 最短路徑',
    10922:'數學 數位和',
    12908:'數學 等差級數累加', 10642:'數學 對角線座標', 13171:'模擬 顏料計數',
    11360:'模擬 矩陣操作', 10326:'數學 多項式展開', 12627:'遞迴與搜尋 分治計數',
    11659:'枚舉 位元遮罩',
    1260:'枚舉 雙迴圈計數', 11728:'數學 因數和查表', 118:'模擬 方向與座標',
    11078:'陣列 前綴最大值', 10800:'模擬 字元繪圖', 11792:'圖論 BFS 最短路徑',
    12019:'模擬 日期與星期', 10921:'字串 電話鍵盤轉換', 725:'枚舉 不重複數字',
    11489:'模擬 數位和博弈', 12218:'遞迴與搜尋 DFS 排列與質數', 11495:'排序 Merge Sort 逆序對',
    11689:'模擬 空瓶交換', 10188:'字串 輸出比對', 10415:'模擬 按鍵狀態',
    11536:'陣列 滑動視窗', 11960:'數學 質因數分解', 12319:'圖論 Floyd-Warshall',
    11633:'枚舉 每份餐量',
    10050:'模擬 罷工日標記', 458:'字串 字元位移', 389:'數學 進位轉換',
    10267:'遞迴與搜尋 DFS 填色', 615:'圖論 DFS 判斷樹', 1746:'枚舉 雙指標',
    165:'遞迴與搜尋 DFS 回溯',
    11498:'數學 座標判斷', 10189:'模擬 踩地雷九宮格'
  }

  const norm = text => text.normalize('NFKC').toLowerCase().replace(/[\s_./-]+/g,'')
  const records = []
  const original = []
  let date = ''
  for (let el=heading.nextElementSibling; el && !el.matches('h2,.tags,footer'); el=el.nextElementSibling) {
    const found = el.textContent.trim().match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/)
    if (found) date = found.slice(1).map(n=>n.padStart(2,'0')).join('/')
    if (!date) continue
    original.push(el)
    if (el.tagName !== 'OL') continue
    let pos = el.start
    for (const li of el.children) {
      if (li.hasAttribute('value')) pos = li.value
      const number = pos++
      const a = li.querySelector('a[href]')
      if (!a) continue
      const path = new URL(a.href).pathname
      const id = path.match(/^\/UVa-(\d+)-/i)?.[1]
      if (!id) continue
      const title = a.textContent.trim().replace(/^UVa\s*\d+\s*[-–—]\s*/i,'')
      const topic = topics[id] || '未分類'
      const category = topic.split(' ')[0]
      records.push({date,number,id,title,path,topic,category,
        search:norm([date,'UVa',id,title,topic,'第'+number+'題'].join(' '))})
    }
  }
  if (!records.length) return
  const unique = field => [...new Set(records.map(r=>r[field]))]
  const dates = unique('date').sort().reverse()
  root.innerHTML = `
    <div class="cp-head">
      <div><div class="cp-title"><svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true"><path d="M5 3h14v18H5zM8 8l1 1 2-2m2 1h3M8 13l1 1 2-2m2 1h3M8 17h8"/></svg>CPE 歷屆考題資料庫</div>
        <div class="cp-sub">${dates.length} 場考試 · ${records.length} 筆紀錄 · ${unique('id').length} 篇題解 · ${dates.at(-1).slice(0,7)} – ${dates[0].slice(0,7)}</div></div>
      <a href="#cpe介紹">看考試介紹 ↓</a>
    </div>
    <div class="cp-bar">
      <label class="cp-search"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input type="search" aria-label="搜尋題號、題名、日期或解法" placeholder="搜尋題號、題名、日期或解法" autocomplete="off"></label>
      <div class="cp-learn">
        <label>學習路線<select class="cp-track"><option value="">自由練習</option></select></label>
        <label class="cp-once"><input type="checkbox">相同題目只列一次</label>
      </div>
      <div class="cp-guide" hidden></div>
      <div class="cp-pills" role="group" aria-label="快速篩選"></div>
      <div class="cp-positions" role="group" aria-label="題序（可複選）"><span>題序（可複選，未勾選時顯示全部）</span></div>
      <div class="cp-fields"></div>
      <div class="cp-tools"><strong role="status"></strong><button class="cp-reset" type="button">清除篩選</button>
        <button class="cp-share" type="button">複製篩選連結</button>
        <label>排序<select aria-label="排序"><option>最新場次</option><option>最早場次</option><option>題號由小到大</option></select></label>
      </div>
    </div>
    <div class="cp-note" role="status"></div>
    <input type="text" readonly hidden class="cp-copy" aria-label="篩選連結">
    <div class="cp-results"></div>
    <div class="cp-pages"><button type="button">上一頁</button><select aria-label="選擇頁碼"></select><button type="button">下一頁</button></div>`
  const $ = s => root.querySelector(s)
  const make = (name,text,cls) => {
    const e=document.createElement(name)
    e.textContent=text
    if (cls) e.className=cls
    return e
  }
  const query=$('input'), order=$('.cp-tools select'), pager=$('.cp-pages'), pages=$('.cp-pages select')
  const limit=7
  let page=0, year=''
  function field(label,all,options) {
    const l=make('label',label)
    const s=document.createElement('select')
    s.add(new Option(all,''))
    for(const v of options) s.add(new Option(v,v))
    l.append(s)
    $('.cp-fields').append(l)
    return s
  }
  const session=field('考試場次','全部場次',dates)
  const kind=field('解題類型','全部類型',unique('category').sort((a,b)=>a.localeCompare(b,'zh-TW')))
  const boxes=unique('number').sort((a,b)=>a-b).map(n=>{
    const label=make('label','')
    const box=document.createElement('input')
    box.type='checkbox'
    box.value=n
    box.onchange=refresh
    label.append(box,'第 '+n+' 題')
    $('.cp-positions').append(label)
    return box
  })
  const firstOnly=()=>boxes.every(box=>box.checked===(Number(box.value)<=3))
  function setPositions(first=false) {
    for (const box of boxes) box.checked=first && Number(box.value)<=3
  }
  const pills=$('.cp-pills')
  function pill(label,value,amount) {
    const b=make('button',label)
    b.type='button'
    b.append(make('small',amount))
    b.dataset.filter=value
    b.onclick=()=>{
      if(value==='first') setPositions(!firstOnly())
      else if(value==='all') clear()
      else { year=year===value?'':value;session.value='' }
      refresh()
    }
    pills.append(b)
  }
  pill('全部','all',records.length)
  pill('前三題','first',records.filter(r=>r.number<=3).length)
  for(const y of new Set(dates.map(d=>d.slice(0,4)))) pill(y,y,records.filter(r=>r.date.startsWith(y)).length)
  const tracks=JSON.parse(root.dataset.paths)
  const track=$('.cp-track'),once=$('.cp-once input'),hint=$('.cp-guide')
  const note=$('.cp-note'),copy=$('.cp-copy')
  for(const [key,label] of tracks)track.add(new Option(label,key))
  const chosen=()=>tracks.find(p=>p[0]===track.value)
  const appearances=new Map()
  for(const r of records)appearances.set(r.id,(appearances.get(r.id)||0)+1)
  const keys=['path','q','year','session','kind','pos','sort','once','page']
  function state(){
    const values=[track.value,query.value,year,session.value,kind.value,
      boxes.filter(b=>b.checked).map(b=>b.value).join(','),order.selectedIndex,once.checked?1:0,page?page+1:0]
    const params=new URLSearchParams()
    keys.forEach((key,i)=>{if(values[i])params.set('cp_'+key,values[i])})
    return params
  }
  function save(){
    const url=new URL(location.href)
    for(const key of keys)url.searchParams.delete('cp_'+key)
    for(const [k,v] of state())url.searchParams.set(k,v)
    if(url.href!==location.href)history.replaceState(history.state,'',url)
    note.textContent=''
    copy.hidden=true
  }
  function load(){
    const params=new URLSearchParams(location.search)
    const get=key=>params.get('cp_'+key)||''
    for(const [key,field] of [['path',track],['session',session],['kind',kind]]){
      field.value=get(key)
      if(field.selectedIndex<0)field.selectedIndex=0
    }
    year=session.value.slice(0,4)||(dates.some(d=>d.slice(0,4)===get('year'))?get('year'):'')
    query.value=get('q')
    once.checked=get('once')==='1'
    for(const box of boxes)box.checked=get('pos').split(',').includes(box.value)
    order.selectedIndex=/^[12]$/.test(get('sort'))?Number(get('sort')):0
    page=/^\d{1,6}$/.test(get('page'))?Math.max(0,Number(get('page'))-1):0
    draw()
  }
  $('.cp-results').addEventListener('click',event=>{
    const link=event.target.closest('a')
    if(!link)return
    const filters=state().toString(),route=chosen()
    try{
      const key='cpe-list-context'
      if(!filters){sessionStorage.removeItem(key);return}
      const steps=route?[...root.querySelectorAll('.cp-name')].map(a=>a.pathname):[]
      sessionStorage.setItem(key,JSON.stringify({filters,steps,label:route?.[1],from:location.pathname,to:link.pathname}))
    }catch{}
  })
  $('.cp-share').onclick=async()=>{
    const url=new URL(location.pathname,location.origin)
    url.search=state().toString()
    url.hash='cpe-db'
    try{
      await navigator.clipboard.writeText(url.href)
      note.textContent='已複製目前的篩選連結'
    }catch{
      copy.value=url.href
      copy.hidden=false
      copy.select()
      note.textContent='請複製下方連結'
    }
  }
  function clear(){
    setPositions()
    year=query.value=''
    for(const s of [session,kind,order,track])s.selectedIndex=0
    once.checked=false
  }
  track.onchange=()=>{
    const path=track.value
    clear()
    track.value=path
    refresh()
  }
  once.onchange=refresh
  window.addEventListener('popstate',load)
  window.addEventListener('pageshow',e=>{if(e.persisted)load()})
  function row(r,step) {
    const line=make('div','','cp-row')
    const info=make('div','','cp-info')
    const title=make('a',r.title,'cp-name')
    title.href=r.path
    const meta=make('div',r.date+' · 第 '+r.number+' 題','cp-meta')
    meta.prepend(make('span','UVa '+r.id,'cp-id'))
    if(step)info.append(make('span','第 '+step+' 步','cp-step'))
    const times=appearances.get(r.id)
    if(times>1)meta.append(make('span','歷年考過 '+times+' 次','cp-repeat'))
    info.append(title,meta)
    const link=make('a','看題解 →','cp-link')
    link.href=r.path
    link.setAttribute('aria-label','查看 UVa '+r.id+' 題解')
    line.append(info,make('span',r.topic,'cp-topic'),link)
    return line
  }
  function draw() {
    const selected=boxes.filter(box=>box.checked).map(box=>Number(box.value))
    const route=chosen()
    const steps=route?.[3].map(String)
    const single=Boolean(route)||once.checked
    once.disabled=Boolean(route)
    once.checked=single
    order.disabled=Boolean(route)
    order.parentElement.hidden=Boolean(route)
    hint.hidden=!route
    if(route)hint.replaceChildren(make('strong','共 '+steps.length+' 題'),route[2])
    if(route&&order.selectedIndex)order.selectedIndex=0
    for (const b of pills.children) {
      const v=b.dataset.filter
      b.setAttribute('aria-pressed',String(v==='first'?firstOnly():v==='all'?!year&&!selected.length&&!session.value&&!route&&!kind.value&&!query.value:year===v))
    }
    const terms=query.value.trim().split(/\s+/).map(norm)
    const exact=query.value.trim().normalize('NFKC').match(/^(?:uva\s*|#)(\d+)$/i)?.[1]
    let matches=records.filter(r=>r.date.startsWith(year) && (!session.value||session.value===r.date)
      && (!selected.length||selected.includes(r.number))
      && (!kind.value||r.category===kind.value)
      && (exact?r.id===exact:terms.every(t=>r.search.includes(t)))
      && (!steps||steps.includes(r.id))
      && (track.value!=='start'||r.number===1)
      && (track.value!=='next'||[2,3].includes(r.number)))
    matches.sort((a,b)=>order.selectedIndex===2?a.id-b.id||b.date.localeCompare(a.date):
      (order.selectedIndex===1?1:-1)*a.date.localeCompare(b.date)||a.number-b.number)
    const total=matches.length
    if(single){
      const seen=new Set()
      matches=matches.filter(r=>!seen.has(r.id)&&seen.add(r.id))
    }
    if(steps)matches.sort((a,b)=>steps.indexOf(a.id)-steps.indexOf(b.id))
    const count=Math.ceil(matches.length/limit)
    page=Math.max(0,Math.min(page,count-1))
    $('.cp-tools strong').textContent=route? matches.length+' / '+steps.length+' 題':
      single?matches.length+' 題 · '+total+' 筆':matches.length+' / '+records.length+' 筆'
    $('.cp-results').replaceChildren(...matches.slice(page*limit,(page+1)*limit).map(r=>row(r,steps?steps.indexOf(r.id)+1:0)))
    if (!matches.length) $('.cp-results').append(make('div','找不到符合的題目，試試其他關鍵字或清除篩選。','cp-empty'))
    pager.hidden=count<2
    pager.firstElementChild.disabled=page===0
    pager.lastElementChild.disabled=page>=count-1
    pages.replaceChildren()
    for(let i=0;i<count;i++) pages.add(new Option((i+1)+' / '+count,i))
    pages.selectedIndex=page
  }
  function refresh(){page=0;draw();save()}
  function jump(i){
    page=i
    draw()
    save()
    $('.cp-tools').scrollIntoView({block:'start'})
    pages.focus({preventScroll:true})
  }
  pages.onchange=()=>jump(pages.selectedIndex)
  pager.firstElementChild.onclick=()=>jump(page-1)
  pager.lastElementChild.onclick=()=>jump(page+1)
  query.oninput=refresh
  session.onchange=()=>{year=session.value.slice(0,4);refresh()}
  for (const s of [kind,order]) s.onchange=refresh
  $('.cp-reset').onclick=()=>{
    clear()
    refresh()
    query.focus()
  }
  load()
  const archive=make('details','','cp-original')
  archive.append(make('summary','展開原始歷屆考題清單（'+records.length+' 筆）'))
  original[0].before(archive)
  archive.append(...original)
  root.hidden=false
})()
