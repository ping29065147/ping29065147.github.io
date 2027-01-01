(() => {
  // Optional topic hints. New links work without an entry here.
  const topics = {
    10579:'動態規劃 費氏數列 斐波那契 大數加法 Fibonacci',
    147:'動態規劃 零錢兌換 組合數 完全背包',
    166:'動態規劃 找零 有限背包 完全背包 硬幣',
    719:'字串 最小表示法 最小字典序 環狀項鍊 雙指標',
    10042:'數學 質因數分解 各位數字和 史密斯數',
    10177:'數學 排列組合 正方形 長方形 立方體 高維計數',
    10254:'動態規劃 四柱河內塔 大數 差分 規律',
    10404:'動態規劃 博弈 必勝必敗 拿石頭',
    10700:'貪心 加法 乘法 算式 最大值 最小值',
    10856:'數學 質因數個數 階乘 質數篩 前綴和 二分搜尋',
    11030:'幾何 點在多邊形內 射線法 叉積 跳牆',
    288:'模擬 大數運算 字串解析 快速冪 運算子優先順序',
    10090:'數學 擴展歐幾里得 二元一次不定方程 最小成本 彈珠',
    10162:'數學 個位數 週期 次方 前綴和',
    10296:'圖論 中國郵差問題 歐拉迴路 Floyd-Warshall 位元遮罩 DP',
    10308:'圖論 樹的直徑 最遠距離 BFS 村莊',
    10309:'枚舉 位元運算 關燈 第一排 XOR',
    10905:'排序 字串串接 最大整數 自訂排序',
    11336:'圖論 BFS 地圖 新舊道路 連通性',
    12335:'數學 字典序 排列 階乘 外星文字',
    12654:'動態規劃 DP 環狀區間 雙指標 補胎',
    240:'貪心 Huffman Encoding 霍夫曼編碼 多元樹',
    242:'動態規劃 DP 無限背包 郵票 連續金額',
    302:'圖論 歐拉迴路 Hierholzer 字典順序 一筆畫',
    501:'資料結構 樹狀陣列 BIT 離散化 第 k 小 順序統計',
    714:'搜尋 二分搜尋 答案二分 貪心 抄書 分段',
    753:'圖論 二分圖最大匹配 BFS DFS 增廣路 插座 轉接頭',
    798:'遞迴與搜尋 DFS 回溯 拼磚 矩形拼圖 Tile Puzzle',
    1632:'動態規劃 區間 DP 寶藏 時間限制 滾動陣列',
    10099:'圖論 Floyd-Warshall 最大瓶頸路徑 導遊 旅客 搭車',
    10369:'圖論 最小生成樹 Prim MST 衛星 距離',
    122:'資料結構 二元樹 BFS 層序走訪 字串處理',
    439:'圖論 BFS 西洋棋 騎士 馬 最短路徑',
    1650:'動態規劃 DP 前綴和 排列 相對排名 遞增遞減',
    10025:'數學 等差級數 加減號 奇偶性 最小項數',
    10026:'貪心 排序 交換論證 工作排程 罰金 鞋匠',
    10032:'動態規劃 DP 背包 位元運算 拔河分隊',
    10533:'數學 質數篩法 位數和 數字和 前綴和',
    11003:'動態規劃 DP 堆箱子 承重 最小重量 背包',
    11401:'數學 三角形不等式 計數 前綴和',
    11472:'動態規劃 DP 位元遮罩 相鄰差一 進位 美麗數',
    532:'圖論 BFS 三維迷宮 地下城 最短路徑',
    1208:'圖論 最小生成樹 MST Kruskal 並查集 隧道',
    1513:'資料結構 樹狀陣列 Fenwick Tree BIT 電影 移到最前面 前綴和',
    10074:'資料結構 單調堆疊 最大全零矩形 直方圖',
    10364:'遞迴與搜尋 DFS 回溯 剪枝 位元遮罩 木棒正方形',
    11085:'遞迴與搜尋 DFS 八皇后 回溯 最少移動',
    11908:'動態規劃 DP 加權區間排程 大樓廣告',
    12208:'數學 二進位 位元計數 前綴和 週期',
    12223:'圖論 樹狀 DP 換根 加權距離總和 地鐵 搬家',
    12532:'資料結構 線段樹 Segment Tree 單點修改 區間乘積 正負號',
    544:'圖論 Dijkstra 最大瓶頸路徑 載重限制',
    10036:'動態規劃 DP 餘數 加減法 整除',
    10603:'圖論 Dijkstra 最短路徑 優先佇列 倒水 水壺',
    10810:'排序 合併排序 逆序數 逆序對 相鄰交換 Merge Sort',
    11284:'動態規劃 狀態壓縮 DP 位元遮罩 Floyd-Warshall 最短路徑 購物',
    11730:'圖論 BFS 質因數 篩法 數字轉換',
    11987:'圖論 並查集 Union Find 移動元素 虛擬節點',
    12041:'遞迴與搜尋 二進位費氏字串 分治 子字串 Fibonacci',
    12096:'資料結構 堆疊 集合 聯集 交集 模擬 SetStack',
    12385:'貪心 區間選擇 最早結束 重複數字 子序列',
    437:'動態規劃 DP 記憶化搜尋 堆積木 巴比倫塔',
    674:'動態規劃 DP 無限背包 找零 硬幣組合',
    709:'動態規劃 DP 文章排版 空白分配 字串',
    1101:'數學 addmul 枚舉 貪心 進位 加法乘法 字典順序',
    10397:'圖論 最小生成樹 MST Prim 校園纜線',
    10583:'圖論 並查集 聯集查找 Union Find 宗教 連通分量',
    10635:'動態規劃 DP LCS LIS 最長共同子序列 最長遞增子序列 二分搜尋 王子公主 The Art Gallery',
    11258:'動態規劃 DP 字串切割 前導零 最大總和',
    11584:'動態規劃 DP 回文切割 中心擴展',
    12911:'枚舉 折半枚舉 Meet in the Middle 子集合總和 雙指標',
    580:'動態規劃 排列組合 連續三個 DP',
    828:'字串 模擬 字母位移 格式檢查',
    1292:'圖論 樹狀 DP 最小點覆蓋 士兵',
    1366:'動態規劃 DP 前綴和 火星採礦',
    1714:'圖論 BFS 虛擬鍵盤 最少按鍵',
    10229:'數學 費氏數列 快速倍增 取餘數',
    10672:'圖論 樹 拓樸排序 搬彈珠',
    11175:'圖論 有向圖 鄰接矩陣 集合',
    11624:'圖論 多源 BFS 迷宮 火災逃生 最短路徑',
    12428:'圖論 橋 完全圖 最大橋數',
    941:'數學 排列組合 階乘 字典序 康托展開',
    1234:'圖論 最大生成森林 Kruskal 並查集 聯集查找',
    1371:'動態規劃 DP 編輯距離 二分搜尋 近似週期 字串',
    1657:'模擬 枚舉 邏輯推理 和與積 候選數對',
    10626:'動態規劃 DP 記憶化搜尋 硬幣 找零 狀態壓縮',
    10690:'動態規劃 DP 01背包 負數 子集合總和 位元集合',
    10740:'圖論 Dijkstra 第K短路 循環 優先佇列',
    12882:'幾何 排序 線段 合併區間 並查集 連通塊',
    13204:'數學 排列組合 階乘 絕對值 中位數',
    13211:'圖論 最短路徑 Floyd-Warshall 逆序加點 通訊塔',
    111:'動態規劃 DP 最長遞增子序列 LIS 排名轉換',
    297:'遞迴與搜尋 四分樹 前序 影像合併',
    1660:'圖論 最大流 最小割 拆點 點連通度 Edmonds-Karp',
    10154:'動態規劃 DP 排序 烏龜 堆疊 最小重量',
    10436:'圖論 最短路徑 Floyd-Warshall 路徑還原 票價',
    10712:'動態規劃 數位DP 字串 KMP 連續子字串',
    11481:'數學 排列組合 容斥原理 固定點 錯排',
    11526:'數學 整數除法 格點計數 平方根 對稱',
    11806:'數學 容斥原理 排列組合 位元枚舉 啦啦隊',
    12063:'動態規劃 DP 二進位 餘數 數位DP',
    10085:'圖論 BFS 廣度優先搜尋 八數碼 拼圖 狀態搜尋 路徑還原',
    10617:'動態規劃 DP 區間DP 回文子序列 容斥原理',
    10664:'動態規劃 DP 01背包 子集合總和 行李 平分',
    374:'數學 快速冪 取餘數 二進位',
    495:'數學 大數加法 費氏數列 Fibonacci 預處理',
    572:'遞迴與搜尋 DFS 八方向 連通塊 油田',
    1210:'數學 質數 埃氏篩法 連續質數和 預處理',
    10020:'貪心 區間覆蓋 排序 線段',
    10104:'數學 擴展歐幾里得演算法 輾轉相除法 最大公因數 GCD',
    10137:'貪心 排序 平均 分帳 金額 精度',
    10193:'數學 最大公因數 GCD 二進位 字串',
    10684:'動態規劃 最大連續和 Kadane 最大子陣列',
    10718:'貪心 位元運算 OR 遮罩 上下界',
    151:'數學 約瑟夫問題 Josephus 遞迴 停電',
    245:'字串 模擬 解壓縮 鏈結串列 Move to Front',
    516:'數學 質因數分解 質數 次方',
    612:'排序 逆序對 穩定排序 DNA',
    657:'遞迴與搜尋 DFS 連通塊 骰子 點數',
    722:'圖論 BFS 廣度優先搜尋 湖泊 連通塊',
    10666:'數學 位元運算 淘汰賽 排名 lowbit',
    11040:'數學 模擬 三角形 磚牆',
    11094:'遞迴與搜尋 DFS 連通塊 環狀地圖',
    11475:'字串 KMP 最長回文後綴 前綴函數',
    337:'模擬 字串 終端機 游標 插入 覆寫',
    378:'幾何 直線交點 外積 平行 重合',
    397:'字串 模擬 四則運算 運算子優先順序',
    534:'圖論 最小瓶頸路徑 Dijkstra 青蛙',
    536:'遞迴 二元樹 前序 中序 後序 DFS',
    540:'模擬 佇列 隊伍 Queue',
    967:'數學 循環質數 埃氏篩法 前綴和',
    10407:'數學 最大公因數 GCD 同餘 差值',
    10763:'排序 配對 交換學生',
    11538:'數學 棋盤 皇后 排列組合 對角線',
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

  const norm = text => text.normalize('NFKC').toLowerCase().replace(/[\s_./–—’'-]+/g,'')
  // Translate whole techniques by problem, so phrases such as 第 k 小 and
  // their existing Chinese keywords need not be split or guessed at runtime.
  const methods = {
    100:'3n+1 · Collatz cycle length',
    105:'Skyline · range maximum · breakpoints',
    108:'Maximum submatrix sum · Kadane’s algorithm',
    111:'Rank mapping · longest increasing subsequence (LIS)',
    118:'Headings and coordinates',
    122:'Binary tree · level-order traversal (BFS) · string parsing',
    141:'Board rotations · sets · repeated states',
    145:'Time conversion · midnight rollover · call charges',
    147:'Coin change · counting combinations · unbounded knapsack',
    151:'Josephus problem · recursion',
    160:'Primes in factorials · Legendre’s formula',
    165:'DFS · backtracking',
    166:'Coin change · bounded knapsack · unbounded knapsack',
    240:'Multiway Huffman coding',
    242:'Unbounded knapsack · consecutive postage values',
    245:'Decompression · linked list · move to front',
    255:'Chessboard coordinates · boundary checks',
    256:'Perfect squares · digit splitting · zero padding',
    263:'Digit chains · sorting · sets',
    264:'Diagonal enumeration · fractions',
    272:'Quotation marks · alternating states',
    288:'Big integers · expression parsing · fast exponentiation · operator precedence',
    294:'Prime factorization · divisor count · sieve of Eratosthenes',
    297:'Quadtrees · preorder traversal · image merging',
    299:'Inversions · adjacent swaps · bubble sort',
    300:'Calendar conversion · cycles · modular arithmetic',
    302:'Eulerian circuit · Hierholzer’s algorithm · lexicographic order',
    315:'DFS · articulation points',
    337:'Terminal commands · cursor movement · insert and overwrite',
    340:'Digit frequencies · guessing game',
    357:'Coin change · counting combinations',
    374:'Binary exponentiation · modular arithmetic',
    378:'Line intersections · cross product · parallel and coincident lines',
    380:'Call forwarding · cycle detection · time intervals',
    382:'Sum of proper divisors · perfect numbers',
    389:'Base conversion',
    392:'Polynomial formatting',
    397:'Expression evaluation · operator precedence',
    401:'Palindromes · mirror images · character mapping',
    406:'Prime sieve · middle interval',
    409:'Case-insensitive whole-word matching',
    417:'Combinations · lexicographic rank',
    437:'Memoized search · block stacking',
    439:'Knight moves · BFS · shortest path',
    441:'DFS · combinations',
    442:'Stack · parentheses · matrix multiplication',
    455:'Minimum period · repeated substrings',
    458:'Character shifts',
    476:'Point in rectangle · boundary checks',
    482:'Index permutation · output formatting',
    483:'Word reversal',
    488:'Nested loops · pattern formatting',
    490:'Clockwise rotation · 2D array · space padding',
    494:'Word count · state tracking',
    495:'Fibonacci numbers · big integer addition · precomputation',
    496:'Sets · intersections · subsets',
    499:'Letter frequencies · case sensitivity',
    501:'Fenwick tree (BIT) · coordinate compression · kth smallest',
    512:'Spreadsheet updates · coordinate tracking',
    514:'Stack · train rearrangement',
    516:'Prime factorization · prime powers',
    532:'3D maze · BFS · shortest path',
    534:'Minimax path · Dijkstra’s algorithm',
    536:'Binary tree · preorder, inorder and postorder · DFS',
    540:'Team queues',
    541:'Matrix parity checks',
    543:'Prime sieve · Goldbach’s conjecture',
    544:'Widest path · Dijkstra’s algorithm',
    572:'DFS · 8-way connected components',
    573:'Climbing simulation · integer arithmetic',
    579:'Angle between clock hands',
    580:'Counting arrangements · runs of three',
    591:'Average · minimum moves',
    612:'Inversion count · stable sort',
    615:'DFS · tree recognition',
    630:'Anagrams · sorting letters',
    657:'DFS · connected components · counting pips',
    665:'Balance scales · counterfeit coin',
    673:'Stack · matching brackets',
    674:'Coin change · unbounded knapsack',
    679:'Complete binary tree · parity',
    686:'Goldbach’s conjecture · sieve of Eratosthenes',
    696:'Knight placement · case analysis',
    706:'Seven-segment display · ASCII art',
    709:'Text justification · space distribution',
    714:'Binary search on the answer · greedy partitioning',
    719:'Lexicographically smallest rotation · two pointers',
    722:'Lake size · BFS · connected components',
    725:'Distinct digits',
    737:'Cube intersection · volume',
    748:'High-precision decimal exponentiation',
    753:'Maximum bipartite matching · BFS · DFS · augmenting paths',
    798:'DFS · backtracking · rectangular tiling',
    815:'Sorting · water levels · volume and percentages',
    820:'Maximum flow · Ford–Fulkerson',
    821:'All-pairs shortest paths · Floyd–Warshall',
    828:'Letter shifts · format validation',
    834:'Continued fractions · Euclidean algorithm',
    846:'Square roots · minimum steps',
    855:'Median · Manhattan distance · sorting',
    865:'Character mapping · line-by-line substitution',
    907:'Minimize the maximum · binary search · greedy partitioning',
    913:'Sum of odd numbers · arithmetic progression',
    929:'Shortest path · Dijkstra’s algorithm',
    941:'Permutations · factorials · lexicographic rank',
    948:'Fibonacci representation · base conversion',
    967:'Circular primes · sieve of Eratosthenes · prefix sums',
    993:'Factorization · product of digits',
    1056:'All-pairs shortest paths · Floyd–Warshall · graph diameter',
    1062:'Container stacking · longest increasing subsequence (LIS)',
    1101:'Greedy enumeration · base representation · lexicographic order',
    1118:'Stirling numbers of the second kind · bitwise parity',
    1193:'Interval stabbing · sorting · geometry',
    1200:'Linear equation parsing · floor division',
    1203:'Priority queue scheduling',
    1207:'Levenshtein edit distance',
    1208:'Minimum spanning tree (MST) · Kruskal · union-find',
    1210:'Consecutive prime sums · sieve of Eratosthenes',
    1225:'Digit frequencies · remainders',
    1234:'Maximum spanning forest · Kruskal · union-find',
    1237:'Linear search · interval containment',
    1260:'Pair counting · nested loops',
    1262:'Set intersection · lexicographic order · mixed radix',
    1292:'Tree DP · minimum vertex cover',
    1316:'Deadline scheduling · min-heap priority queue',
    1366:'Prefix sums · grid paths',
    1368:'Column frequencies · lexicographic order',
    1371:'Edit distance · binary search · approximate periods',
    1513:'Fenwick tree (BIT) · prefix sums · move to front',
    1583:'Digit sum · search bounds',
    1585:'Scoring consecutive answers',
    1587:'Cuboids · pairing faces',
    1594:'Circular array · absolute differences',
    1632:'Interval DP · time limits · rolling array',
    1640:'Digit counts · prefix sums · leading zeros',
    1644:'Prime gaps · sieve of Eratosthenes',
    1650:'Permutation ranks · prefix sums · increasing and decreasing runs',
    1657:'Logical deduction · candidate pairs · sum and product',
    1660:'Vertex connectivity · node splitting · max flow / min cut · Edmonds–Karp',
    1714:'Virtual keyboard · BFS · minimum keystrokes',
    1730:'Divisor sums · quotient grouping · LCM · arithmetic series',
    1746:'Two pointers',
    10004:'Bipartite graph · two-coloring · BFS',
    10008:'Letter frequencies · sorting',
    10010:'Eight-direction word search',
    10012:'Circle tangency · DFS · permutations · pruning',
    10015:'Josephus recurrence · prime sieve',
    10018:'Palindromes · reversing digits',
    10019:'Base conversion · binary and hexadecimal · bit count',
    10020:'Interval covering · sorting segments',
    10025:'Arithmetic series · parity · minimum number of terms',
    10026:'Job scheduling · sorting · exchange argument',
    10032:'Team partitioning · knapsack · bit operations',
    10035:'Long addition · counting carries',
    10036:'Divisibility · remainders · choosing signs',
    10038:'Absolute differences · marking seen values',
    10041:'Median · minimum sum of distances',
    10042:'Prime factorization · digit sums · Smith numbers',
    10050:'Marking strike days',
    10056:'Probability · geometric series',
    10062:'ASCII character frequencies · frequency sort',
    10066:'Longest common subsequence (LCS)',
    10071:'Displacement · constant acceleration',
    10074:'Monotonic stack · histogram · largest rectangle of zeros',
    10079:'Pizza cuts · arithmetic series',
    10082:'Keyboard shifts · character mapping',
    10085:'8-puzzle · BFS · state search · path reconstruction',
    10090:'Extended Euclidean algorithm · linear Diophantine equation · minimum cost',
    10093:'Base conversion · digit sums · divisibility',
    10099:'Widest path · Floyd–Warshall',
    10101:'Large number formatting · number names',
    10104:'Extended Euclidean algorithm · greatest common divisor (GCD)',
    10106:'Big integers · long multiplication',
    10107:'Running median · insertion sort',
    10110:'Perfect squares · divisor count',
    10125:'Pair sums · sorting · binary search',
    10130:'0/1 knapsack · multiple queries',
    10137:'Expense sharing · averages · rounding',
    10142:'Ranked ballots · elimination rounds · vote counts',
    10150:'Word ladder · BFS · shortest path',
    10154:'Sorting · stacking by weight and strength',
    10161:'Grid coordinates · perfect squares',
    10162:'Last digit of powers · cycles · prefix sums',
    10170:'Arithmetic series · cumulative days · binary search',
    10176:'Large binary integers · modular arithmetic',
    10177:'Combinatorics · counting squares, rectangles and hypercubes',
    10188:'Comparing program output',
    10189:'Minesweeper · neighboring cells',
    10190:'Repeated division · powers',
    10191:'Time conversion · intervals · longest gap',
    10193:'Binary strings · greatest common divisor (GCD)',
    10200:'Primality testing · prefix sums · percentage rounding',
    10221:'Arc and chord lengths · angle conversion',
    10222:'Keyboard shifts · character mapping',
    10226:'Map · species frequencies',
    10229:'Fibonacci numbers · fast doubling · modular arithmetic',
    10235:'Primality testing · reversed digits · trial division',
    10242:'Parallelograms · vectors · coordinates',
    10252:'Letter frequencies',
    10254:'Four-peg Tower of Hanoi · big integers · differences',
    10267:'Flood fill · DFS',
    10268:'Polynomial derivative · Horner’s method',
    10273:'Periodic sequences · least common multiple (LCM)',
    10296:'Chinese postman problem · Eulerian circuit · Floyd–Warshall · bitmask DP',
    10308:'Tree diameter · BFS · farthest vertex',
    10309:'First-row enumeration · bit operations · XOR',
    10326:'Polynomial expansion',
    10327:'Inversions · adjacent swaps',
    10336:'BFS · connected components · sorting',
    10344:'DFS · permutations · backtracking · operators',
    10355:'Segment–sphere intersection · dot product',
    10364:'DFS · backtracking · pruning · bitmask',
    10365:'Factors · cuboid surface area',
    10369:'Minimum spanning tree (MST) · Prim · distances',
    10377:'Maze navigation · directions and coordinates',
    10382:'Interval covering · geometry · sorting',
    10397:'Minimum spanning tree (MST) · Prim',
    10404:'Game theory · winning and losing positions',
    10405:'Longest common subsequence (LCS)',
    10407:'Congruences · GCD of differences',
    10409:'Die orientation · opposite faces',
    10415:'Tracking key presses',
    10420:'Map · counts by country · lexicographic order',
    10436:'Shortest path · Floyd–Warshall · path reconstruction',
    10443:'Grid simulation · simultaneous updates',
    10465:'Unbounded knapsack',
    10474:'Sorting · binary search · lower bound',
    10487:'Two pointers · closest pair sum',
    10530:'Guessing game · interval bounds',
    10533:'Prime sieve · digit sums · prefix sums',
    10534:'Bidirectional longest increasing subsequence (LIS)',
    10539:'Prime powers · sieve · binary search',
    10550:'Dial rotation · modular arithmetic',
    10579:'Fibonacci numbers · big integer addition',
    10583:'Union-find · connected components',
    10591:'Sum of squared digits · cycle detection',
    10603:'Shortest path · Dijkstra · priority queue · water jugs',
    10617:'Interval DP · palindromic subsequences · inclusion-exclusion',
    10626:'Coin change · memoization · state compression',
    10633:'Quotient and remainder · last digit',
    10635:'Longest common subsequence (LCS) via LIS · binary search',
    10642:'Diagonal coordinates',
    10664:'0/1 knapsack · subset sum · equal partition',
    10665:'Lexicographic order · greedy counting',
    10666:'Bit operations · tournament rankings · lowbit',
    10672:'Tree · topological sort · moving marbles',
    10684:'Maximum subarray sum · Kadane’s algorithm',
    10690:'0/1 knapsack · subset sum with negatives · bitset',
    10696:'Recurrence patterns',
    10700:'Expression extrema · addition and multiplication',
    10712:'Digit DP · substring matching · KMP',
    10718:'Bitwise OR · masks · upper and lower bounds',
    10721:'Counting combinations',
    10740:'Kth shortest path · Dijkstra · priority queue',
    10763:'Matching exchange pairs',
    10783:'Sum of odd numbers in a range',
    10789:'ASCII character frequencies · primality testing',
    10800:'ASCII art',
    10810:'Merge sort · inversion count · adjacent swaps',
    10813:'Bingo · 2D array · line detection',
    10815:'Word tokenization · set deduplication',
    10856:'Prime factor counts in factorials · sieve · prefix sums · binary search',
    10858:'DFS · factorization · lexicographic order',
    10878:'Binary ASCII decoding',
    10903:'Rock-paper-scissors · win ratio',
    10905:'Custom sort · string concatenation · largest number',
    10908:'Matrix · expanding squares from the center',
    10921:'Telephone keypad mapping',
    10922:'Digit sum · divisibility by 9',
    10929:'Alternating sum · divisibility by 11',
    10931:'Binary representation · bit count',
    10935:'Queue · discarding cards',
    10954:'Optimal merge · priority queue',
    10994:'Last nonzero digit · prefix sums',
    11000:'Population recurrence',
    11001:'Optimal necklace length · disc count',
    11003:'Box stacking · load limits · knapsack',
    11005:'Base conversion · remainders · minimum cost',
    11030:'Point in polygon · ray casting · cross product',
    11039:'Alternating signs · sorting',
    11040:'Triangular array · brick sums',
    11054:'Prefix sums · minimum transport cost',
    11063:'Pair sums · duplicate detection',
    11067:'Counting shortest paths around obstacles',
    11078:'Prefix maximum',
    11085:'Eight queens · DFS · backtracking · minimum moves',
    11094:'DFS · connected components · wraparound map',
    11121:'Base conversion · negabinary · remainders',
    11150:'Bottle exchange · greedy choice',
    11157:'Round trip · minimizing the longest jump',
    11175:'Directed graph · adjacency matrix · sets',
    11192:'Reversing groups',
    11219:'Comparing dates · age calculation',
    11220:'Word splitting · indexing',
    11233:'Pluralization · suffix rules · map',
    11240:'Alternating subsequence · turning points',
    11258:'String partitioning · leading zeros · maximum sum',
    11264:'Coin selection · making change',
    11284:'Bitmask DP · shortest paths · Floyd–Warshall',
    11286:'Counting combinations · map',
    11321:'Custom comparator · remainders',
    11332:'Digit sums · digital root',
    11336:'BFS · comparing road network connectivity',
    11344:'Large integer remainders · LCM · divisibility',
    11349:'Matrix · central symmetry',
    11360:'Matrix operations',
    11364:'Minimum and maximum · travel distance',
    11389:'Sorted pairing · minimum overtime cost',
    11401:'Counting triangles · triangle inequality · prefix sums',
    11417:'Greatest common divisor (GCD) · prefix sums',
    11455:'Quadrilateral classification · sorting',
    11456:'Train arrangement · longest increasing subsequence (LIS)',
    11461:'Counting perfect squares · square roots',
    11472:'Bitmask DP · adjacent digits differing by one',
    11475:'KMP · prefix function · longest palindromic suffix',
    11481:'Inclusion-exclusion · permutations · fixed points · derangements',
    11489:'Digit sum game',
    11495:'Merge sort · inversion count',
    11498:'Coordinate comparison',
    11518:'Multi-source BFS · directed graph',
    11526:'Integer division · lattice points · square roots · symmetry',
    11536:'Sliding window',
    11538:'Counting queen attacks · diagonals',
    11541:'Run-length encoding (RLE)',
    11576:'Prefix and suffix overlap',
    11584:'Palindrome partitioning · center expansion',
    11624:'Multi-source BFS · shortest path · fire escape',
    11633:'Meal portion sizes',
    11634:'Middle-square method · cycle detection',
    11636:'Doubling · minimum paste operations',
    11639:'Area of rectangle intersection',
    11659:'Bitmask enumeration',
    11677:'Time conversion · midnight rollover',
    11678:'Set difference · deduplication',
    11689:'Bottle exchange',
    11713:'Vowels · character comparison',
    11728:'Divisor sums · lookup table',
    11730:'BFS · prime factors · sieve',
    11743:'Luhn check digit · digit sum',
    11747:'Kruskal · union-find',
    11764:'Comparing adjacent heights',
    11792:'BFS · shortest paths',
    11806:'Inclusion-exclusion · combinations · bitmask enumeration',
    11824:'Sorting prices · multiplication overflow',
    11908:'Weighted interval scheduling',
    11917:'Map · string lookup',
    11934:'Quadratic polynomial · divisibility',
    11942:'Monotonicity · increasing and decreasing order',
    11956:'Circular array · hexadecimal output',
    11957:'Counting paths on a checkerboard',
    11960:'Prime factorization · divisor count',
    11987:'Union-find · moving elements · virtual nodes',
    11995:'Simulating a stack, queue and priority queue',
    12015:'Maximum value · tied rankings',
    12019:'Calendar dates · days of the week',
    12041:'Binary Fibonacci strings · divide and conquer · substrings',
    12063:'Binary digit DP · remainders',
    12096:'Set stack · union and intersection',
    12149:'Counting squares · sum of squares',
    12195:'Musical notes · measure lengths · fractions',
    12208:'Binary bit counts · prefix sums · cycles',
    12218:'DFS · permutations · primes',
    12223:'Tree DP · rerooting · sum of weighted distances',
    12250:'Language identification · lookup table',
    12319:'All-pairs shortest paths · Floyd–Warshall',
    12335:'Lexicographic order · permutations · factorials',
    12382:'Maximum flow · minimum cut · sorting · prefix sums',
    12385:'Interval scheduling · earliest finish · repeated values',
    12428:'Maximum number of bridges · complete graphs',
    12439:'Leap years · date ranges',
    12442:'DFS · counting reachable vertices',
    12455:'0/1 knapsack · subset sum',
    12503:'Robot instructions · array lookup',
    12532:'Segment tree · point updates · range product signs',
    12546:'Least common multiple (LCM) · prime factorization · rule of product',
    12592:'Map · full-line string lookup',
    12602:'Base conversion · base 26',
    12627:'Divide and conquer · counting',
    12650:'Marking values · finding missing numbers',
    12654:'Circular intervals · two pointers',
    12694:'Activity selection · interval scheduling',
    12797:'BFS · bitmask enumeration · shortest path · letter case',
    12820:'Letter frequencies · duplicate detection',
    12869:'Trailing zeros in factorials · range counting',
    12882:'Sorting segments · merging intervals · union-find · connected components',
    12908:'Arithmetic series · cumulative sums',
    12911:'Meet in the middle · subset sum · two pointers',
    12918:'Arithmetic series · worst-case analysis',
    12959:'Round scores · tie detection',
    12970:'Reducing fractions · cross multiplication · GCD',
    13055:'Stack · dream tracking',
    13171:'Counting paint colors',
    13185:'Proper divisors · perfect, deficient and abundant numbers',
    13190:'Priority queue · min-heap scheduling',
    13204:'Combinatorics · factorials · absolute differences · median',
    13211:'Shortest paths · Floyd–Warshall · reverse vertex insertion',
    13242:'Contiguous ranges · weighted averages',
    13257:'Subsequence enumeration · deduplication'
  }
  // Expand only relevant techniques. Keep search synonyms out of the badges.
  const aliases = [
    [/\bBFS\b/, 'breadth-first search', 'breadth first search', '廣度優先搜尋', '廣度優先搜索', '廣搜'],
    [/\bDFS\b/, 'depth-first search', 'depth first search', '深度優先搜尋', '深度優先搜索', '深搜'],
    [/\bDP\b|dynamic programming/i, 'DP', 'dynamic programming', '動態規劃', '動規'],
    [/\bLCS\b/, 'longest common subsequence', '最長共同子序列', '最長公共子序列'],
    [/\bLIS\b/, 'longest increasing subsequence', '最長遞增子序列', '最長上升子序列'],
    [/\bMST\b/, 'minimum spanning tree', '最小生成樹', '最小展開樹'],
    [/union-find/i, 'disjoint set union', 'DSU', 'union find', '並查集', '聯集查找', '不相交集合'],
    [/Fenwick/, 'binary indexed tree', 'BIT', 'Fenwick tree', '樹狀陣列', '順序統計'],
    [/priority queue/i, 'priority_queue', 'priority queue', 'PQ', '優先佇列', '優先隊列'],
    [/min-heap/i, 'min heap', 'minimum heap', '最小堆積'],
    [/maximum flow|max flow/i, 'max flow', 'maximum flow', 'network flow', '最大流', '網路流'],
    [/minimum cut|min cut/i, 'minimum cut', 'min cut', '最小割'],
    [/Floyd/, 'Floyd Warshall', 'APSP', 'all pairs shortest paths', '全點對最短路徑'],
    [/Dijkstra/, 'shortest path', '最短路徑'],
    [/widest path/i, 'maximum bottleneck path', '最大瓶頸路徑'],
    [/connected components/i, '連通分量', '連通塊', '連通區塊'],
    [/articulation point/i, 'cut vertex', '割點'],
    [/bitmask/i, 'bit mask', 'state compression', '位元遮罩', '狀態壓縮'],
    [/unbounded knapsack/i, 'complete knapsack', 'unlimited knapsack', '完全背包', '無限背包'],
    [/\bbounded knapsack/i, 'limited knapsack', 'multiple knapsack', '有限背包', '多重背包'],
    [/0\/1 knapsack/, 'zero one knapsack', '0-1 knapsack', '01背包'],
    [/coin change/i, 'making change', 'change counting', '找零', '零錢兌換'],
    [/extended Euclidean/i, 'extended Euclid', 'extended gcd', 'extgcd', 'exgcd', 'EGCD', '擴展歐幾里得', '擴充歐幾里得', '延伸歐幾里得'],
    [/Euclidean algorithm|\bGCD\b/i, 'greatest common divisor', 'GCD', 'Euclid', '歐幾里得', '輾轉相除法', '最大公因數', '最大公約數'],
    [/\bLCM\b/, 'least common multiple', '最小公倍數'],
    [/prime factorization/i, 'prime factorisation', 'prime factors', '質因數分解', '質因子分解'],
    [/sieve/i, 'prime sieve', 'prime numbers', '質數篩法', '篩法'],
    [/digit sum/i, 'sum of digits', '位數和', '數位和', '各位數字和'],
    [/bit count/i, 'popcount', 'set bits', '位元計數'],
    [/exponentiation/i, 'binary exponentiation', 'fast power', '快速冪'],
    [/big integer/i, 'arbitrary precision', 'bignum', '大數', '高精度'],
    [/Fibonacci/, '費氏數列', '費波那契', '斐波那契'],
    [/binary search/i, 'bisection', '二分搜尋', '二分搜', '二分查找'],
    [/Kadane/, 'maximum contiguous sum', 'max subarray', '最大連續和'],
    [/\bKMP\b/, 'Knuth Morris Pratt', 'string matching', '字串匹配'],
    [/meet in the middle/i, 'meet-in-the-middle', 'MITM', '折半枚舉'],
    [/divide and conquer/i, 'divide-and-conquer', '分治法'],
    [/two pointers/i, 'two-pointer', '雙指標'],
    [/prefix sums/i, 'prefix sum', 'cumulative sum', '前綴和', '累積和']
  ]
  // Keep phrases intact for exact technique lookup in global search.
  function methodAliases(text) {
    const names=[]
    for(const [pattern,...extra] of aliases)if(pattern.test(text))names.push(...extra)
    return names
  }
  function methodTerms(detail,category) {
    const text=[category,detail].filter(Boolean).join(' ')
    const names=[text,...methodAliases(text)]
    // Retain word starts so "bounded" won't also match "unbounded".
    const words=names.join(' ').replace(/[·(),]/g,' ')
    const tokens=words+' '+words.replace(/[-–—_/]/g,' ')
    return ' '+tokens.split(/\s+/).map(norm).join(' ')+' '
  }
  // Complete technique labels keyed by the English badge component. Each row
  // contains Simplified Chinese, Japanese, Korean and Spanish respectively.
  const techniqueNames = {
    "3n+1":["3n+1","3n+1","3n+1","3n+1"],
    "collatz cycle length":["考拉兹序列长度","コラッツ列の長さ","콜라츠 수열의 길이","Longitud del ciclo de Collatz"],
    "skyline":["天际线","スカイライン","스카이라인","Silueta urbana"],
    "range maximum":["区间最大值","区間最大値","구간 최댓값","Máximo en un intervalo"],
    "breakpoints":["转折点","変化点","변화 지점","Puntos de cambio"],
    "maximum submatrix sum":["最大子矩阵和","部分行列の最大和","부분 행렬의 최대 합","Suma máxima de una submatriz"],
    "kadane’s algorithm":["Kadane 算法","カダネ法","카데인 알고리즘","Algoritmo de Kadane"],
    "rank mapping":["排名映射","順位の対応付け","순위 매핑","Correspondencia de posiciones"],
    "longest increasing subsequence (lis)":["最长递增子序列 (LIS)","最長増加部分列 (LIS)","최장 증가 부분 수열 (LIS)","Subsecuencia creciente más larga (LIS)"],
    "headings and coordinates":["朝向与坐标","向きと座標","방향과 좌표","Orientación y coordenadas"],
    "binary tree":["二叉树","二分木","이진 트리","Árbol binario"],
    "level-order traversal (bfs)":["层序遍历 (BFS)","レベル順走査 (BFS)","레벨 순회 (BFS)","Recorrido por niveles (BFS)"],
    "string parsing":["字符串解析","文字列の解析","문자열 파싱","Análisis de cadenas"],
    "board rotations":["棋盘旋转","盤面の回転","게임판 회전","Rotación del tablero"],
    "sets":["集合","集合","집합","Conjuntos"],
    "repeated states":["重复状态","状態の重複","중복 상태","Estados repetidos"],
    "time conversion":["时间换算","時刻の変換","시간 변환","Conversión de horas"],
    "midnight rollover":["跨午夜","日付をまたぐ処理","자정 넘기기","Cruce de medianoche"],
    "call charges":["通话费用","通話料金","통화 요금","Tarifas de llamadas"],
    "coin change":["零钱兑换","硬貨の両替","동전 교환","Cambio de monedas"],
    "counting combinations":["组合计数","組合せの数え上げ","조합의 수","Recuento de combinaciones"],
    "unbounded knapsack":["完全背包","個数制限なしナップサック","무한 배낭 문제","Mochila ilimitada"],
    "josephus problem":["约瑟夫问题","ヨセフスの問題","요세푸스 문제","Problema de Josefo"],
    "recursion":["递归","再帰","재귀","Recursión"],
    "primes in factorials":["阶乘中的质因子","階乗の素因数","팩토리얼의 소인수","Factores primos de un factorial"],
    "legendre’s formula":["勒让德公式","ルジャンドルの公式","르장드르 공식","Fórmula de Legendre"],
    "dfs":["深度优先搜索 (DFS)","深さ優先探索 (DFS)","깊이 우선 탐색 (DFS)","Búsqueda en profundidad (DFS)"],
    "backtracking":["回溯","バックトラック","백트래킹","Vuelta atrás"],
    "bounded knapsack":["有限背包","個数制限付きナップサック","유한 배낭 문제","Mochila acotada"],
    "multiway huffman coding":["多叉哈夫曼编码","多分岐ハフマン符号","다진 허프만 부호화","Codificación de Huffman multivía"],
    "consecutive postage values":["连续邮资","連続して作れる郵便料金","연속 우편 요금","Importes postales consecutivos"],
    "decompression":["解压缩","解凍","압축 해제","Descompresión"],
    "linked list":["链表","連結リスト","연결 리스트","Lista enlazada"],
    "move to front":["移到表头","先頭への移動","맨 앞으로 이동","Mover al principio"],
    "chessboard coordinates":["棋盘坐标","チェス盤の座標","체스판 좌표","Coordenadas del tablero de ajedrez"],
    "boundary checks":["边界检查","境界チェック","경계 검사","Control de límites"],
    "perfect squares":["完全平方数","平方数","완전제곱수","Cuadrados perfectos"],
    "digit splitting":["数位拆分","桁の分割","자릿수 분리","Separación de dígitos"],
    "zero padding":["补零","ゼロ埋め","0으로 채우기","Relleno con ceros"],
    "digit chains":["数字链","数の連鎖","숫자 연쇄","Cadenas de dígitos"],
    "sorting":["排序","ソート","정렬","Ordenación"],
    "diagonal enumeration":["对角线枚举","対角線順の列挙","대각선 순서로 나열","Enumeración diagonal"],
    "fractions":["分数","分数","분수","Fracciones"],
    "quotation marks":["引号","引用符","따옴표","Comillas"],
    "alternating states":["交替状态","状態の切り替え","상태 전환","Alternancia de estados"],
    "big integers":["大整数","多倍長整数","큰 정수","Enteros grandes"],
    "expression parsing":["表达式解析","式の解析","수식 파싱","Análisis de expresiones"],
    "fast exponentiation":["快速幂","高速べき乗","빠른 거듭제곱","Exponenciación rápida"],
    "operator precedence":["运算符优先级","演算子の優先順位","연산자 우선순위","Precedencia de operadores"],
    "prime factorization":["质因数分解","素因数分解","소인수분해","Factorización en primos"],
    "divisor count":["约数个数","約数の個数","약수의 개수","Número de divisores"],
    "sieve of eratosthenes":["埃拉托斯特尼筛法","エラトステネスの篩","에라토스테네스의 체","Criba de Eratóstenes"],
    "quadtrees":["四叉树","四分木","쿼드 트리","Árboles cuaternarios"],
    "preorder traversal":["前序遍历","先行順走査","전위 순회","Recorrido en preorden"],
    "image merging":["图像合并","画像の合成","이미지 합성","Combinación de imágenes"],
    "inversions":["逆序对","転倒数","역전쌍","Inversiones"],
    "adjacent swaps":["相邻交换","隣接要素の交換","인접 원소 교환","Intercambios adyacentes"],
    "bubble sort":["冒泡排序","バブルソート","버블 정렬","Ordenación de burbuja"],
    "calendar conversion":["历法转换","暦の変換","달력 변환","Conversión de calendarios"],
    "cycles":["周期","周期","주기","Ciclos"],
    "modular arithmetic":["模运算","剰余演算","모듈러 연산","Aritmética modular"],
    "eulerian circuit":["欧拉回路","オイラー閉路","오일러 회로","Circuito euleriano"],
    "hierholzer’s algorithm":["Hierholzer 算法","ヒエルホルツァー法","히어홀처 알고리즘","Algoritmo de Hierholzer"],
    "lexicographic order":["字典序","辞書順","사전순","Orden lexicográfico"],
    "articulation points":["割点","関節点","단절점","Puntos de articulación"],
    "terminal commands":["终端指令","端末コマンド","터미널 명령","Comandos de terminal"],
    "cursor movement":["光标移动","カーソル移動","커서 이동","Movimiento del cursor"],
    "insert and overwrite":["插入与覆盖","挿入と上書き","삽입과 덮어쓰기","Inserción y sobrescritura"],
    "digit frequencies":["数字出现频率","各数字の出現頻度","숫자별 등장 빈도","Frecuencia de dígitos"],
    "guessing game":["猜数游戏","数当てゲーム","숫자 맞히기","Juego de adivinanzas"],
    "binary exponentiation":["二进制快速幂","繰り返し二乗法","이진 거듭제곱","Exponenciación binaria"],
    "line intersections":["直线交点","直線の交点","직선의 교점","Intersección de rectas"],
    "cross product":["叉积","外積","외적","Producto vectorial"],
    "parallel and coincident lines":["平行与重合直线","直線の平行と一致","평행하거나 일치하는 직선","Rectas paralelas y coincidentes"],
    "call forwarding":["呼叫转移","着信転送","착신 전환","Desvío de llamadas"],
    "cycle detection":["环检测","閉路検出","사이클 탐지","Detección de ciclos"],
    "time intervals":["时间区间","時間区間","시간 구간","Intervalos de tiempo"],
    "sum of proper divisors":["真约数之和","真の約数の和","진약수의 합","Suma de divisores propios"],
    "perfect numbers":["完全数","完全数","완전수","Números perfectos"],
    "base conversion":["进制转换","基数変換","진법 변환","Cambio de base"],
    "polynomial formatting":["多项式格式化","多項式の整形","다항식 출력 형식","Formato de polinomios"],
    "expression evaluation":["表达式求值","式の評価","수식 계산","Evaluación de expresiones"],
    "palindromes":["回文","回文","회문","Palíndromos"],
    "mirror images":["镜像","鏡像","거울상","Imágenes especulares"],
    "character mapping":["字符映射","文字の対応付け","문자 매핑","Correspondencia de caracteres"],
    "prime sieve":["素数筛","素数の篩","소수 체","Criba de primos"],
    "middle interval":["中间区间","中央の区間","가운데 구간","Intervalo central"],
    "case-insensitive whole-word matching":["忽略大小写的全词匹配","大文字と小文字を区別しない単語単位の照合","대소문자를 구분하지 않는 단어 단위 검색","Palabras completas sin distinguir mayúsculas"],
    "combinations":["组合","組合せ","조합","Combinaciones"],
    "lexicographic rank":["字典序排名","辞書順の順位","사전순 순위","Posición lexicográfica"],
    "memoized search":["记忆化搜索","メモ化探索","메모이제이션 탐색","Búsqueda con memoización"],
    "block stacking":["积木堆叠","ブロック積み","블록 쌓기","Apilamiento de bloques"],
    "knight moves":["骑士走法","ナイトの移動","나이트의 이동","Movimientos del caballo"],
    "bfs":["广度优先搜索 (BFS)","幅優先探索 (BFS)","너비 우선 탐색 (BFS)","Búsqueda en anchura (BFS)"],
    "shortest path":["最短路径","最短経路","최단 경로","Camino más corto"],
    "stack":["栈","スタック","스택","Pila"],
    "parentheses":["圆括号","丸括弧","소괄호","Paréntesis"],
    "matrix multiplication":["矩阵乘法","行列積","행렬 곱셈","Multiplicación de matrices"],
    "minimum period":["最小周期","最小周期","최소 주기","Período mínimo"],
    "repeated substrings":["重复子串","繰り返し部分文字列","반복 부분 문자열","Subcadenas repetidas"],
    "character shifts":["字符移位","文字のシフト","문자 이동","Desplazamiento de caracteres"],
    "point in rectangle":["点在矩形内","長方形の内外判定","사각형 내부 판정","Punto en un rectángulo"],
    "index permutation":["下标置换","添字の置換","인덱스 순열","Permutación de índices"],
    "output formatting":["输出格式","出力形式","출력 형식","Formato de salida"],
    "word reversal":["单词反转","単語の反転","단어 뒤집기","Inversión de palabras"],
    "nested loops":["嵌套循环","多重ループ","중첩 반복문","Bucles anidados"],
    "pattern formatting":["图案输出","パターン出力","패턴 출력","Formato de patrones"],
    "clockwise rotation":["顺时针旋转","時計回りの回転","시계 방향 회전","Rotación en sentido horario"],
    "2d array":["二维数组","二次元配列","2차원 배열","Arreglo bidimensional"],
    "space padding":["空格填充","空白埋め","공백 채우기","Relleno con espacios"],
    "word count":["单词计数","単語数","단어 수","Recuento de palabras"],
    "state tracking":["状态跟踪","状態の追跡","상태 추적","Seguimiento de estados"],
    "fibonacci numbers":["斐波那契数","フィボナッチ数","피보나치 수","Números de Fibonacci"],
    "big integer addition":["大整数加法","多倍長整数の加算","큰 정수 덧셈","Suma de enteros grandes"],
    "precomputation":["预计算","事前計算","사전 계산","Precálculo"],
    "intersections":["交集","共通部分","교집합","Intersecciones"],
    "subsets":["子集","部分集合","부분집합","Subconjuntos"],
    "letter frequencies":["字母频率","文字の出現頻度","알파벳 빈도","Frecuencia de letras"],
    "case sensitivity":["区分大小写","大文字と小文字の区別","대소문자 구분","Distinción de mayúsculas"],
    "fenwick tree (bit)":["树状数组 (BIT)","フェニック木 (BIT)","펜윅 트리 (BIT)","Árbol de Fenwick (BIT)"],
    "coordinate compression":["坐标压缩","座標圧縮","좌표 압축","Compresión de coordenadas"],
    "kth smallest":["第 k 小","小さい方から k 番目","k번째로 작은 값","K-ésimo menor"],
    "spreadsheet updates":["电子表格更新","表計算シートの更新","스프레드시트 갱신","Actualización de hojas de cálculo"],
    "coordinate tracking":["坐标跟踪","座標の追跡","좌표 추적","Seguimiento de coordenadas"],
    "train rearrangement":["火车重排","列車の並べ替え","열차 재배열","Reordenación de trenes"],
    "prime powers":["质数幂","素数のべき乗","소수의 거듭제곱","Potencias de primos"],
    "3d maze":["三维迷宫","三次元迷路","3차원 미로","Laberinto 3D"],
    "minimax path":["最小瓶颈路径","最大辺重みを最小化する経路","최대 가중치가 최소인 경로","Camino minimax"],
    "dijkstra’s algorithm":["迪杰斯特拉算法","ダイクストラ法","다익스트라 알고리즘","Algoritmo de Dijkstra"],
    "preorder, inorder and postorder":["前序、中序和后序遍历","先行順・通りがけ順・帰りがけ順","전위·중위·후위 순회","Preorden, inorden y postorden"],
    "team queues":["团队队列","チームごとのキュー","팀별 대기열","Colas por equipos"],
    "matrix parity checks":["矩阵奇偶校验","行列のパリティ検査","행렬 패리티 검사","Comprobación de paridad de una matriz"],
    "goldbach’s conjecture":["哥德巴赫猜想","ゴールドバッハ予想","골드바흐의 추측","Conjetura de Goldbach"],
    "widest path":["最大瓶颈路径","最大容量経路","최대 용량 경로","Camino de máxima capacidad"],
    "8-way connected components":["八连通分量","8 近傍の連結成分","8방향 연결 요소","Componentes conexas en ocho direcciones"],
    "climbing simulation":["爬井模拟","登り方のシミュレーション","등반 시뮬레이션","Simulación de ascenso"],
    "integer arithmetic":["整数运算","整数演算","정수 연산","Aritmética entera"],
    "angle between clock hands":["时针与分针夹角","時計の針の角度","시곗바늘 사이의 각도","Ángulo entre las agujas del reloj"],
    "counting arrangements":["排列计数","並べ方の数え上げ","배열의 수","Recuento de disposiciones"],
    "runs of three":["连续三个","3 個連続","연속된 세 개","Rachas de tres"],
    "average":["平均值","平均","평균","Media"],
    "minimum moves":["最少移动次数","最小移動回数","최소 이동 횟수","Mínimo de movimientos"],
    "inversion count":["逆序对计数","転倒数の計算","역전쌍 개수","Número de inversiones"],
    "stable sort":["稳定排序","安定ソート","안정 정렬","Ordenación estable"],
    "tree recognition":["判断是否为树","木の判定","트리 판별","Reconocimiento de árboles"],
    "anagrams":["字母异位词","アナグラム","애너그램","Anagramas"],
    "sorting letters":["字母排序","文字のソート","글자 정렬","Ordenación de letras"],
    "connected components":["连通分量","連結成分","연결 요소","Componentes conexas"],
    "counting pips":["骰子点数统计","サイコロの目の数え上げ","주사위 눈 세기","Recuento de puntos de un dado"],
    "balance scales":["天平","天秤","양팔저울","Balanza"],
    "counterfeit coin":["假币","偽硬貨","가짜 동전","Moneda falsa"],
    "matching brackets":["括号匹配","括弧の対応","괄호 짝 맞추기","Emparejamiento de delimitadores"],
    "complete binary tree":["完全二叉树","完全二分木","완전 이진 트리","Árbol binario completo"],
    "parity":["奇偶性","偶奇","홀짝 판별","Paridad"],
    "knight placement":["骑士摆放","ナイトの配置","나이트 배치","Colocación de caballos"],
    "case analysis":["分类讨论","場合分け","경우 나누기","Análisis de casos"],
    "seven-segment display":["七段数码管","7 セグメント表示","7세그먼트 표시기","Pantalla de siete segmentos"],
    "ascii art":["ASCII 字符画","アスキーアート","아스키 아트","Arte ASCII"],
    "text justification":["文本两端对齐","両端揃え","양쪽 맞춤","Justificación de texto"],
    "space distribution":["空格分配","空白の配分","공백 분배","Distribución de espacios"],
    "binary search on the answer":["二分答案","答えの二分探索","정답 이분 탐색","Búsqueda binaria sobre la respuesta"],
    "greedy partitioning":["贪心划分","貪欲法による分割","그리디 분할","Partición voraz"],
    "lexicographically smallest rotation":["字典序最小循环移位","辞書順最小の巡回シフト","사전순으로 가장 앞서는 순환 이동","Rotación lexicográficamente mínima"],
    "two pointers":["双指针","尺取り法","투 포인터","Dos punteros"],
    "lake size":["湖泊面积","湖の面積","호수 넓이","Superficie del lago"],
    "distinct digits":["互不相同的数位","重複しない数字","서로 다른 자릿수","Dígitos distintos"],
    "cube intersection":["立方体相交","立方体の共通部分","정육면체의 교집합","Intersección de cubos"],
    "volume":["体积","体積","부피","Volumen"],
    "high-precision decimal exponentiation":["高精度小数乘方","高精度小数のべき乗","고정밀 소수 거듭제곱","Potencias decimales de alta precisión"],
    "maximum bipartite matching":["二分图最大匹配","二部グラフの最大マッチング","이분 그래프 최대 매칭","Emparejamiento bipartito máximo"],
    "augmenting paths":["增广路径","増加路","증가 경로","Caminos aumentantes"],
    "rectangular tiling":["矩形铺砌","長方形の敷き詰め","직사각형 타일링","Recubrimiento con rectángulos"],
    "water levels":["水位","水位","수위","Nivel del agua"],
    "volume and percentages":["体积与百分比","体積と割合","부피와 백분율","Volumen y porcentajes"],
    "maximum flow":["最大流","最大流","최대 유량","Flujo máximo"],
    "ford–fulkerson":["福特–富尔克森算法","フォード・ファルカーソン法","포드–풀커슨","Ford–Fulkerson"],
    "all-pairs shortest paths":["全源最短路径","全点対最短経路","모든 정점 쌍의 최단 경로","Caminos mínimos entre todos los pares"],
    "floyd–warshall":["弗洛伊德算法","ワーシャル・フロイド法","플로이드–워셜","Floyd–Warshall"],
    "letter shifts":["字母移位","英字のシフト","알파벳 이동","Desplazamiento de letras"],
    "format validation":["格式验证","書式の検証","형식 검사","Verificación de formato"],
    "continued fractions":["连分数","連分数","연분수","Fracciones continuas"],
    "euclidean algorithm":["欧几里得算法","ユークリッドの互除法","유클리드 호제법","Algoritmo de Euclides"],
    "square roots":["平方根","平方根","제곱근","Raíces cuadradas"],
    "minimum steps":["最少步数","最小手数","최소 단계 수","Mínimo de pasos"],
    "median":["中位数","中央値","중앙값","Mediana"],
    "manhattan distance":["曼哈顿距离","マンハッタン距離","맨해튼 거리","Distancia de Manhattan"],
    "line-by-line substitution":["逐行替换","行単位の置換","줄 단위 치환","Sustitución línea por línea"],
    "minimize the maximum":["最小化最大值","最大値の最小化","최댓값 최소화","Minimización del máximo"],
    "binary search":["二分查找","二分探索","이분 탐색","Búsqueda binaria"],
    "sum of odd numbers":["奇数之和","奇数の和","홀수의 합","Suma de impares"],
    "arithmetic progression":["等差数列","等差数列","등차수열","Progresión aritmética"],
    "permutations":["排列","順列","순열","Permutaciones"],
    "factorials":["阶乘","階乗","팩토리얼","Factoriales"],
    "fibonacci representation":["斐波那契表示法","フィボナッチ表現","피보나치 표현","Representación de Fibonacci"],
    "circular primes":["循环素数","循環素数","순환 소수","Primos circulares"],
    "prefix sums":["前缀和","累積和","누적 합","Sumas de prefijos"],
    "factorization":["因式分解","因数分解","인수분해","Factorización"],
    "product of digits":["各位数字之积","各桁の積","각 자릿수의 곱","Producto de los dígitos"],
    "graph diameter":["图的直径","グラフの直径","그래프의 지름","Diámetro de un grafo"],
    "container stacking":["集装箱堆叠","コンテナ積み","컨테이너 쌓기","Apilamiento de contenedores"],
    "greedy enumeration":["贪心枚举","貪欲法による列挙","그리디 열거","Enumeración voraz"],
    "base representation":["进制表示","基数表現","진법 표현","Representación en una base"],
    "stirling numbers of the second kind":["第二类斯特林数","第二種スターリング数","제2종 스털링 수","Números de Stirling de segunda especie"],
    "bitwise parity":["位奇偶性","ビットのパリティ","비트 패리티","Paridad de bits"],
    "interval stabbing":["区间选点","区間を覆う点の選択","구간을 지나는 점 선택","Selección de puntos que cubren intervalos"],
    "geometry":["几何","幾何","기하","Geometría"],
    "linear equation parsing":["一次方程解析","一次方程式の解析","일차방정식 파싱","Análisis de ecuaciones lineales"],
    "floor division":["向下取整除法","切り下げ除算","내림 나눗셈","División redondeada hacia abajo"],
    "priority queue scheduling":["优先队列调度","優先度付きキューによるスケジューリング","우선순위 큐 스케줄링","Planificación con cola de prioridad"],
    "levenshtein edit distance":["莱文斯坦编辑距离","レーベンシュタイン距離","레벤슈타인 편집 거리","Distancia de Levenshtein"],
    "minimum spanning tree (mst)":["最小生成树 (MST)","最小全域木 (MST)","최소 신장 트리 (MST)","Árbol de expansión mínima (MST)"],
    "kruskal":["克鲁斯卡尔算法","クラスカル法","크루스칼","Kruskal"],
    "union-find":["并查集","素集合データ構造","유니온 파인드","Conjuntos disjuntos"],
    "consecutive prime sums":["连续质数之和","連続する素数の和","연속된 소수의 합","Suma de primos consecutivos"],
    "remainders":["余数","余り","나머지","Restos"],
    "maximum spanning forest":["最大生成森林","最大全域森","최대 신장 포리스트","Bosque de expansión máxima"],
    "linear search":["线性查找","線形探索","선형 탐색","Búsqueda lineal"],
    "interval containment":["区间包含","区間の包含","구간 포함 관계","Inclusión de intervalos"],
    "pair counting":["数对计数","ペアの数え上げ","쌍의 개수","Recuento de pares"],
    "set intersection":["集合交集","集合の共通部分","교집합","Intersección de conjuntos"],
    "mixed radix":["混合进制","混合基数","혼합 기수법","Base mixta"],
    "tree dp":["树形动态规划","木 DP","트리 DP","Programación dinámica en árboles"],
    "minimum vertex cover":["最小顶点覆盖","最小頂点被覆","최소 정점 덮개","Cobertura mínima de vértices"],
    "deadline scheduling":["截止时间调度","締切を考慮したスケジューリング","마감 기한 스케줄링","Planificación con plazos"],
    "min-heap priority queue":["最小堆优先队列","最小ヒープの優先度付きキュー","최소 힙 우선순위 큐","Cola de prioridad con montículo mínimo"],
    "grid paths":["网格路径","格子上の経路","격자 경로","Caminos en una cuadrícula"],
    "column frequencies":["各列频率","列ごとの頻度","열별 빈도","Frecuencias por columna"],
    "edit distance":["编辑距离","編集距離","편집 거리","Distancia de edición"],
    "approximate periods":["近似周期","近似周期","근사 주기","Períodos aproximados"],
    "digit sum":["数位和","各桁の和","자릿수의 합","Suma de dígitos"],
    "search bounds":["搜索范围","探索範囲","탐색 범위","Límites de búsqueda"],
    "scoring consecutive answers":["连续答对计分","連続正解の得点計算","연속 정답 점수 계산","Puntuación de aciertos consecutivos"],
    "cuboids":["长方体","直方体","직육면체","Prismas rectangulares"],
    "pairing faces":["面配对","面の組合せ","면 짝짓기","Emparejamiento de caras"],
    "circular array":["循环数组","循環配列","원형 배열","Arreglo circular"],
    "absolute differences":["绝对差","差の絶対値","차의 절댓값","Diferencias absolutas"],
    "interval dp":["区间动态规划","区間 DP","구간 DP","Programación dinámica por intervalos"],
    "time limits":["时间限制","時間制限","시간 제한","Límites de tiempo"],
    "rolling array":["滚动数组","配列の使い回し","롤링 배열","Arreglo rotativo"],
    "digit counts":["数字计数","数字の個数","숫자 개수","Recuento de dígitos"],
    "leading zeros":["前导零","先頭のゼロ","앞자리 0","Ceros iniciales"],
    "prime gaps":["质数间隔","素数の間隔","소수 간격","Distancia entre primos"],
    "permutation ranks":["排列排名","順列の順位","순열 순위","Posición de permutaciones"],
    "increasing and decreasing runs":["连续上升与下降段","連続する増加列と減少列","연속 증가 및 감소 구간","Tramos crecientes y decrecientes"],
    "logical deduction":["逻辑推理","論理的推論","논리적 추론","Deducción lógica"],
    "candidate pairs":["候选数对","候補のペア","후보 쌍","Pares candidatos"],
    "sum and product":["和与积","和と積","합과 곱","Suma y producto"],
    "vertex connectivity":["点连通度","頂点連結度","정점 연결도","Conectividad de vértices"],
    "node splitting":["拆点","頂点分割","정점 분할","División de nodos"],
    "max flow / min cut":["最大流与最小割","最大流・最小カット","최대 유량과 최소 컷","Flujo máximo y corte mínimo"],
    "edmonds–karp":["埃德蒙兹–卡普算法","エドモンズ・カープ法","에드몬드–카프","Edmonds–Karp"],
    "virtual keyboard":["虚拟键盘","仮想キーボード","가상 키보드","Teclado virtual"],
    "minimum keystrokes":["最少按键次数","最小打鍵数","최소 키 입력 횟수","Mínimo de pulsaciones"],
    "divisor sums":["约数和","約数の和","약수의 합","Suma de divisores"],
    "quotient grouping":["数论分块","商ごとの区間分割","몫이 같은 구간 묶기","Agrupación por cociente"],
    "lcm":["最小公倍数","最小公倍数","최소공배수","Mínimo común múltiplo"],
    "arithmetic series":["等差级数","等差級数","등차급수","Serie aritmética"],
    "bipartite graph":["二分图","二部グラフ","이분 그래프","Grafo bipartito"],
    "two-coloring":["二染色","2 色塗り分け","두 색 칠하기","Coloración con dos colores"],
    "eight-direction word search":["八方向单词搜索","8 方向の単語探索","8방향 단어 찾기","Búsqueda de palabras en ocho direcciones"],
    "circle tangency":["圆相切","円の接触","원의 접촉","Tangencia de círculos"],
    "pruning":["剪枝","枝刈り","가지치기","Poda"],
    "josephus recurrence":["约瑟夫递推式","ヨセフスの漸化式","요세푸스 점화식","Recurrencia de Josefo"],
    "reversing digits":["数字反转","桁の反転","자릿수 뒤집기","Inversión de dígitos"],
    "binary and hexadecimal":["二进制与十六进制","2 進数と 16 進数","2진수와 16진수","Binario y hexadecimal"],
    "bit count":["比特计数","ビット数の計算","비트 수 세기","Recuento de bits"],
    "interval covering":["区间覆盖","区間被覆","구간 덮기","Cobertura de intervalos"],
    "sorting segments":["线段排序","線分のソート","선분 정렬","Ordenación de segmentos"],
    "minimum number of terms":["最少项数","最小項数","최소 항의 개수","Número mínimo de términos"],
    "job scheduling":["作业调度","ジョブスケジューリング","작업 스케줄링","Planificación de trabajos"],
    "exchange argument":["交换论证","交換法による証明","교환 논증","Argumento de intercambio"],
    "team partitioning":["团队划分","チーム分け","팀 나누기","División en equipos"],
    "knapsack":["背包问题","ナップサック問題","배낭 문제","Problema de la mochila"],
    "bit operations":["位运算","ビット演算","비트 연산","Operaciones de bits"],
    "long addition":["竖式加法","筆算の足し算","세로셈 덧셈","Suma en columna"],
    "counting carries":["进位计数","繰り上がりの回数","받아올림 횟수","Recuento de acarreos"],
    "divisibility":["整除性","整除性","나누어떨어지는지 판별","Divisibilidad"],
    "choosing signs":["正负号选择","符号の選択","부호 선택","Elección de signos"],
    "marking seen values":["标记已出现的值","既出の値の記録","이미 나온 값 표시","Marcado de valores vistos"],
    "minimum sum of distances":["最小距离和","距離の総和の最小化","거리 합의 최솟값","Suma mínima de distancias"],
    "digit sums":["各位数字之和","各桁の和","각 자릿수의 합","Suma de los dígitos"],
    "smith numbers":["史密斯数","スミス数","스미스 수","Números de Smith"],
    "marking strike days":["标记罢工日","ストライキ日の記録","파업일 표시","Marcado de días de huelga"],
    "probability":["概率","確率","확률","Probabilidad"],
    "geometric series":["等比级数","等比級数","등비급수","Serie geométrica"],
    "ascii character frequencies":["ASCII 字符频率","ASCII 文字の出現頻度","ASCII 문자 빈도","Frecuencia de caracteres ASCII"],
    "frequency sort":["按频率排序","頻度順ソート","빈도순 정렬","Ordenación por frecuencia"],
    "longest common subsequence (lcs)":["最长公共子序列 (LCS)","最長共通部分列 (LCS)","최장 공통 부분 수열 (LCS)","Subsecuencia común más larga (LCS)"],
    "displacement":["位移","変位","변위","Desplazamiento"],
    "constant acceleration":["匀加速运动","等加速度運動","등가속도 운동","Aceleración constante"],
    "monotonic stack":["单调栈","単調スタック","단조 스택","Pila monótona"],
    "histogram":["直方图","ヒストグラム","히스토그램","Histograma"],
    "largest rectangle of zeros":["最大全零矩形","0 だけの最大長方形","0으로만 이루어진 최대 직사각형","Mayor rectángulo de ceros"],
    "pizza cuts":["切披萨","ピザの切り分け","피자 자르기","Cortes de pizza"],
    "keyboard shifts":["键盘移位","キーボードのずれ","키보드 위치 이동","Desplazamiento de teclas"],
    "8-puzzle":["八数码","8 パズル","8 퍼즐","Puzle de ocho fichas"],
    "state search":["状态搜索","状態探索","상태 탐색","Búsqueda de estados"],
    "path reconstruction":["路径还原","経路復元","경로 복원","Reconstrucción de caminos"],
    "extended euclidean algorithm":["扩展欧几里得算法","拡張ユークリッドの互除法","확장 유클리드 호제법","Algoritmo extendido de Euclides"],
    "linear diophantine equation":["线性丢番图方程","一次不定方程式","일차 디오판토스 방정식","Ecuación diofántica lineal"],
    "minimum cost":["最小成本","最小費用","최소 비용","Coste mínimo"],
    "large number formatting":["大数格式化","大きな数の整形","큰 수 출력 형식","Formato de números grandes"],
    "number names":["数字读法","数の読み方","수 읽기","Nombres de números"],
    "greatest common divisor (gcd)":["最大公约数 (GCD)","最大公約数 (GCD)","최대공약수 (GCD)","Máximo común divisor (MCD)"],
    "long multiplication":["竖式乘法","筆算の掛け算","세로셈 곱셈","Multiplicación en columna"],
    "running median":["动态中位数","逐次中央値","실시간 중앙값","Mediana incremental"],
    "insertion sort":["插入排序","挿入ソート","삽입 정렬","Ordenación por inserción"],
    "pair sums":["两数之和","2 数の和","두 수의 합","Suma de pares"],
    "0/1 knapsack":["0/1 背包","0/1 ナップサック","0/1 배낭 문제","Mochila 0/1"],
    "multiple queries":["多次查询","複数のクエリ","다중 쿼리","Consultas múltiples"],
    "expense sharing":["费用分摊","費用の分担","비용 분담","Reparto de gastos"],
    "averages":["平均值","平均値","평균값","Promedios"],
    "rounding":["四舍五入","四捨五入","반올림","Redondeo"],
    "ranked ballots":["偏好排序选票","順位付き投票","선호 순위 투표","Votos por orden de preferencia"],
    "elimination rounds":["逐轮淘汰","段階的な脱落","단계별 탈락","Rondas eliminatorias"],
    "vote counts":["计票","得票数","득표수","Recuento de votos"],
    "word ladder":["单词阶梯","単語のはしご","단어 사다리","Escalera de palabras"],
    "stacking by weight and strength":["按重量与承重堆叠","重量と耐荷重に基づく積み重ね","무게와 지지력에 따른 쌓기","Apilamiento por peso y resistencia"],
    "grid coordinates":["网格坐标","格子座標","격자 좌표","Coordenadas de cuadrícula"],
    "last digit of powers":["幂的个位数","べき乗の一の位","거듭제곱의 일의 자리","Último dígito de una potencia"],
    "cumulative days":["累计天数","累積日数","누적 일수","Días acumulados"],
    "large binary integers":["大二进制整数","大きな 2 進整数","큰 이진 정수","Enteros binarios grandes"],
    "combinatorics":["组合数学","組合せ論","조합론","Combinatoria"],
    "counting squares, rectangles and hypercubes":["正方形、矩形与超立方体计数","正方形・長方形・超立方体の数え上げ","정사각형, 직사각형, 초입방체 세기","Recuento de cuadrados, rectángulos e hipercubos"],
    "comparing program output":["程序输出比较","プログラム出力の比較","프로그램 출력 비교","Comparación de salidas de programas"],
    "minesweeper":["扫雷","マインスイーパー","지뢰 찾기","Buscaminas"],
    "neighboring cells":["相邻单元格","隣接マス","이웃 칸","Celdas vecinas"],
    "repeated division":["连续除法","繰り返し除算","반복 나눗셈","División repetida"],
    "powers":["幂","べき乗","거듭제곱","Potencias"],
    "intervals":["区间","区間","구간","Intervalos"],
    "longest gap":["最长间隔","最長の空き時間","최장 공백 시간","Intervalo libre más largo"],
    "binary strings":["二进制字符串","二進文字列","이진 문자열","Cadenas binarias"],
    "primality testing":["素性测试","素数判定","소수 판별","Prueba de primalidad"],
    "percentage rounding":["百分比取整","百分率の丸め","백분율 반올림","Redondeo de porcentajes"],
    "arc and chord lengths":["弧长与弦长","弧と弦の長さ","호와 현의 길이","Longitud de arco y cuerda"],
    "angle conversion":["角度换算","角度の変換","각도 변환","Conversión de ángulos"],
    "map":["映射表","連想配列","맵","Mapa asociativo"],
    "species frequencies":["物种频率","種別の出現頻度","종별 빈도","Frecuencia de especies"],
    "fast doubling":["快速倍增","高速ダブリング","빠른 배가법","Duplicación rápida"],
    "reversed digits":["数字反转","桁の逆順","자릿수 역순","Dígitos invertidos"],
    "trial division":["试除法","試し割り","시행 나눗셈","División por tentativa"],
    "parallelograms":["平行四边形","平行四辺形","평행사변형","Paralelogramos"],
    "vectors":["向量","ベクトル","벡터","Vectores"],
    "coordinates":["坐标","座標","좌표","Coordenadas"],
    "four-peg tower of hanoi":["四柱汉诺塔","4 本の棒のハノイの塔","기둥 네 개의 하노이 탑","Torres de Hanói con cuatro postes"],
    "differences":["差分","差分","차분","Diferencias"],
    "flood fill":["洪水填充","塗りつぶし","영역 채우기","Relleno por difusión"],
    "polynomial derivative":["多项式求导","多項式の微分","다항식 미분","Derivada de un polinomio"],
    "horner’s method":["秦九韶算法","ホーナー法","호너의 방법","Método de Horner"],
    "periodic sequences":["周期序列","周期数列","주기 수열","Sucesiones periódicas"],
    "least common multiple (lcm)":["最小公倍数 (LCM)","最小公倍数 (LCM)","최소공배수 (LCM)","Mínimo común múltiplo (MCM)"],
    "chinese postman problem":["中国邮递员问题","中国人郵便配達問題","중국인 우체부 문제","Problema del cartero chino"],
    "bitmask dp":["状态压缩动态规划","ビット DP","비트마스크 DP","Programación dinámica con máscaras de bits"],
    "tree diameter":["树的直径","木の直径","트리의 지름","Diámetro de un árbol"],
    "farthest vertex":["最远顶点","最遠頂点","가장 먼 정점","Vértice más lejano"],
    "first-row enumeration":["枚举第一行","最初の行の全探索","첫 행 완전 탐색","Enumeración de la primera fila"],
    "xor":["异或","排他的論理和","배타적 논리합","O exclusiva"],
    "polynomial expansion":["多项式展开","多項式の展開","다항식 전개","Expansión de polinomios"],
    "operators":["运算符","演算子","연산자","Operadores"],
    "segment–sphere intersection":["线段与球相交","線分と球の交差","선분과 구의 교차","Intersección de un segmento y una esfera"],
    "dot product":["点积","内積","내적","Producto escalar"],
    "bitmask":["位掩码","ビットマスク","비트마스크","Máscara de bits"],
    "factors":["因数","因数","인수","Factores"],
    "cuboid surface area":["长方体表面积","直方体の表面積","직육면체의 겉넓이","Área de un prisma rectangular"],
    "prim":["普里姆算法","プリム法","프림 알고리즘","Prim"],
    "distances":["距离","距離","거리","Distancias"],
    "maze navigation":["迷宫寻路","迷路探索","미로 탐색","Recorrido de laberintos"],
    "directions and coordinates":["方向与坐标","方向と座標","방향과 좌표","Direcciones y coordenadas"],
    "game theory":["博弈论","ゲーム理論","게임 이론","Teoría de juegos"],
    "winning and losing positions":["必胜态与必败态","必勝局面と必敗局面","필승 상태와 필패 상태","Posiciones ganadoras y perdedoras"],
    "congruences":["同余","合同式","합동식","Congruencias"],
    "gcd of differences":["差值的最大公约数","差の最大公約数","차의 최대공약수","MCD de diferencias"],
    "die orientation":["骰子朝向","サイコロの向き","주사위 방향","Orientación del dado"],
    "opposite faces":["相对面","向かい合う面","마주 보는 면","Caras opuestas"],
    "tracking key presses":["按键跟踪","キー入力の追跡","키 입력 추적","Seguimiento de pulsaciones"],
    "counts by country":["按国家统计","国別集計","국가별 집계","Recuento por país"],
    "grid simulation":["网格模拟","格子上のシミュレーション","격자 시뮬레이션","Simulación en cuadrícula"],
    "simultaneous updates":["同步更新","同時更新","동시 갱신","Actualizaciones simultáneas"],
    "lower bound":["下界","下限","하한","Cota inferior"],
    "closest pair sum":["最接近的两数之和","目標値に最も近い 2 数の和","목표에 가장 가까운 두 수의 합","Suma de dos valores más cercana"],
    "interval bounds":["区间边界","区間の境界","구간 경계","Extremos de un intervalo"],
    "bidirectional longest increasing subsequence (lis)":["双向最长递增子序列 (LIS)","両方向の最長増加部分列 (LIS)","양방향 최장 증가 부분 수열 (LIS)","Subsecuencia creciente más larga en ambos sentidos (LIS)"],
    "sieve":["筛法","篩法","체 알고리즘","Criba"],
    "dial rotation":["拨盘旋转","ダイヤルの回転","다이얼 회전","Giro del dial"],
    "sum of squared digits":["各位数字的平方和","各桁の二乗和","각 자릿수의 제곱합","Suma de los cuadrados de los dígitos"],
    "dijkstra":["迪杰斯特拉算法","ダイクストラ法","다익스트라","Dijkstra"],
    "priority queue":["优先队列","優先度付きキュー","우선순위 큐","Cola de prioridad"],
    "water jugs":["水壶问题","水差し問題","물통 문제","Problema de las jarras"],
    "palindromic subsequences":["回文子序列","回文部分列","회문 부분 수열","Subsecuencias palíndromas"],
    "inclusion-exclusion":["容斥原理","包除原理","포함 배제 원리","Principio de inclusión y exclusión"],
    "memoization":["记忆化","メモ化","메모이제이션","Memoización"],
    "state compression":["状态压缩","状態圧縮","상태 압축","Compresión de estados"],
    "quotient and remainder":["商与余数","商と余り","몫과 나머지","Cociente y resto"],
    "last digit":["个位数","一の位","일의 자리","Último dígito"],
    "longest common subsequence (lcs) via lis":["用 LIS 求最长公共子序列 (LCS)","LIS による最長共通部分列 (LCS)","LIS로 최장 공통 부분 수열(LCS) 구하기","Subsecuencia común más larga (LCS) mediante LIS"],
    "diagonal coordinates":["对角线坐标","対角線の座標","대각선 좌표","Coordenadas diagonales"],
    "subset sum":["子集和","部分和","부분집합의 합","Suma de subconjuntos"],
    "equal partition":["等和划分","等和分割","합이 같은 두 집합으로 분할","Partición en sumas iguales"],
    "greedy counting":["贪心计数","貪欲法による数え上げ","그리디 방식으로 세기","Recuento voraz"],
    "tournament rankings":["锦标赛排名","大会順位","대회 순위","Clasificación del torneo"],
    "lowbit":["最低有效位","最下位の 1 ビット","가장 낮은 1 비트","Bit activo menos significativo"],
    "tree":["树","木","트리","Árbol"],
    "topological sort":["拓扑排序","トポロジカルソート","위상 정렬","Ordenación topológica"],
    "moving marbles":["移动弹珠","ビー玉の移動","구슬 이동","Movimiento de canicas"],
    "maximum subarray sum":["最大子数组和","連続部分列の最大和","최대 연속 부분 배열 합","Suma máxima de un subarreglo"],
    "subset sum with negatives":["含负数的子集和","負数を含む部分和","음수가 있는 부분집합의 합","Suma de subconjuntos con negativos"],
    "bitset":["位集","ビット集合","비트 집합","Conjunto de bits"],
    "recurrence patterns":["递推规律","漸化式の規則性","점화식 규칙","Patrones de recurrencia"],
    "expression extrema":["表达式极值","式の最大値と最小値","수식의 최댓값과 최솟값","Extremos de expresiones"],
    "addition and multiplication":["加法与乘法","加算と乗算","덧셈과 곱셈","Suma y multiplicación"],
    "digit dp":["数位动态规划","桁 DP","자릿수 DP","Programación dinámica por dígitos"],
    "substring matching":["子串匹配","部分文字列の照合","부분 문자열 매칭","Coincidencia de subcadenas"],
    "kmp":["KMP 算法","KMP 法","KMP 알고리즘","Algoritmo KMP"],
    "bitwise or":["按位或","ビットごとの論理和","비트 OR","O bit a bit"],
    "masks":["掩码","マスク","마스크","Máscaras"],
    "upper and lower bounds":["上下界","上限と下限","상한과 하한","Cotas superior e inferior"],
    "kth shortest path":["第 k 短路径","k 番目の最短経路","k번째 최단 경로","K-ésimo camino más corto"],
    "matching exchange pairs":["交换配对","交換ペアの照合","교환 쌍 매칭","Emparejamiento de intercambios"],
    "sum of odd numbers in a range":["区间奇数和","区間内の奇数の和","구간 내 홀수의 합","Suma de impares en un intervalo"],
    "merge sort":["归并排序","マージソート","병합 정렬","Ordenación por mezcla"],
    "bingo":["宾果","ビンゴ","빙고","Bingo"],
    "line detection":["连线检测","ライン判定","줄 완성 판정","Detección de líneas"],
    "word tokenization":["单词切分","単語への分割","단어 분리","Separación en palabras"],
    "set deduplication":["集合去重","集合による重複排除","집합으로 중복 제거","Eliminación de duplicados con conjuntos"],
    "prime factor counts in factorials":["阶乘中的质因子计数","階乗の素因数の個数","팩토리얼의 소인수 개수","Recuento de factores primos en factoriales"],
    "binary ascii decoding":["二进制 ASCII 解码","2 進 ASCII の復号","이진 ASCII 해독","Decodificación de ASCII binario"],
    "rock-paper-scissors":["石头剪刀布","じゃんけん","가위바위보","Piedra, papel o tijera"],
    "win ratio":["胜率","勝率","승률","Proporción de victorias"],
    "custom sort":["自定义排序","独自のソート","사용자 정의 정렬","Ordenación personalizada"],
    "string concatenation":["字符串拼接","文字列連結","문자열 연결","Concatenación de cadenas"],
    "largest number":["最大数","最大の数","가장 큰 수","Número más grande"],
    "matrix":["矩阵","行列","행렬","Matriz"],
    "expanding squares from the center":["从中心扩展正方形","中心からの正方形の拡張","중심에서 정사각형 확장","Expansión de cuadrados desde el centro"],
    "telephone keypad mapping":["电话按键映射","電話キーの対応付け","전화 키패드 매핑","Correspondencia del teclado telefónico"],
    "divisibility by 9":["9 的整除性","9 の倍数判定","9의 배수 판정","Divisibilidad por 9"],
    "alternating sum":["交错和","交代和","교대합","Suma alternada"],
    "divisibility by 11":["11 的整除性","11 の倍数判定","11의 배수 판정","Divisibilidad por 11"],
    "binary representation":["二进制表示","2 進表現","이진 표현","Representación binaria"],
    "queue":["队列","キュー","큐","Cola"],
    "discarding cards":["弃牌","カードを捨てる操作","카드 버리기","Descarte de cartas"],
    "optimal merge":["最优合并","最適併合","최적 병합","Mezcla óptima"],
    "last nonzero digit":["末尾非零数字","末尾の 0 でない数字","끝에서 처음 만나는 0이 아닌 숫자","Último dígito distinto de cero"],
    "population recurrence":["种群数量递推","個体数の漸化式","개체 수 점화식","Recurrencia de población"],
    "optimal necklace length":["最优项链长度","ネックレスの最適な長さ","목걸이의 최적 길이","Longitud óptima de un collar"],
    "disc count":["圆盘数量","円盤の枚数","원판 개수","Número de discos"],
    "box stacking":["箱子堆叠","箱の積み重ね","상자 쌓기","Apilamiento de cajas"],
    "load limits":["承重限制","耐荷重","하중 제한","Límites de carga"],
    "point in polygon":["点在多边形内","多角形の内外判定","다각형 내부 판정","Punto en un polígono"],
    "ray casting":["射线法","レイキャスティング","광선 투사법","Lanzamiento de rayos"],
    "alternating signs":["正负交替","符号の交替","부호 교대","Signos alternos"],
    "triangular array":["三角形数组","三角配列","삼각형 배열","Arreglo triangular"],
    "brick sums":["砖块求和","レンガの和","벽돌의 합","Suma de ladrillos"],
    "minimum transport cost":["最小运输成本","最小輸送費","최소 운송 비용","Coste mínimo de transporte"],
    "duplicate detection":["重复检测","重複検出","중복 탐지","Detección de duplicados"],
    "counting shortest paths around obstacles":["绕障碍物的最短路径计数","障害物を避ける最短経路の数え上げ","장애물을 피하는 최단 경로의 수","Recuento de caminos mínimos con obstáculos"],
    "prefix maximum":["前缀最大值","先頭からの最大値","누적 최댓값","Máximo de prefijos"],
    "eight queens":["八皇后","8 クイーン","여덟 퀸 문제","Ocho reinas"],
    "wraparound map":["边缘相连的地图","端がつながる地図","양 끝이 이어진 지도","Mapa con bordes conectados"],
    "negabinary":["负二进制","負の 2 進法","음의 이진법","Base negativa −2"],
    "bottle exchange":["空瓶兑换","空き瓶交換","빈 병 교환","Canje de botellas"],
    "greedy choice":["贪心选择","貪欲選択","그리디 선택","Elección voraz"],
    "round trip":["往返","往復","왕복","Ida y vuelta"],
    "minimizing the longest jump":["最小化最大跳跃距离","最大ジャンプ距離の最小化","최대 점프 거리 최소화","Minimización del salto más largo"],
    "directed graph":["有向图","有向グラフ","방향 그래프","Grafo dirigido"],
    "adjacency matrix":["邻接矩阵","隣接行列","인접 행렬","Matriz de adyacencia"],
    "reversing groups":["分组反转","グループごとの反転","그룹별 뒤집기","Inversión por grupos"],
    "comparing dates":["比较日期","日付の比較","날짜 비교","Comparación de fechas"],
    "age calculation":["年龄计算","年齢計算","나이 계산","Cálculo de edad"],
    "word splitting":["拆分单词","単語の分割","단어 나누기","División de palabras"],
    "indexing":["索引","添字付け","인덱싱","Indexación"],
    "pluralization":["复数形式转换","複数形への変換","복수형 변환","Formación del plural"],
    "suffix rules":["词尾规则","語尾の規則","어미 규칙","Reglas de sufijos"],
    "alternating subsequence":["交替子序列","交互部分列","교대 부분 수열","Subsecuencia alternante"],
    "turning points":["转折点","転換点","전환점","Puntos de giro"],
    "string partitioning":["字符串划分","文字列分割","문자열 분할","Partición de cadenas"],
    "maximum sum":["最大和","最大和","최대 합","Suma máxima"],
    "coin selection":["硬币选择","硬貨の選択","동전 선택","Selección de monedas"],
    "making change":["找零","お釣りの計算","거스름돈 계산","Cálculo del cambio"],
    "shortest paths":["最短路径","最短経路","최단 경로","Caminos más cortos"],
    "custom comparator":["自定义比较器","独自の比較関数","사용자 정의 비교 함수","Comparador personalizado"],
    "digital root":["数字根","数字根","디지털 루트","Raíz digital"],
    "comparing road network connectivity":["路网连通性比较","道路網の連結性の比較","도로망 연결성 비교","Comparación de conectividad vial"],
    "large integer remainders":["大整数取余","多倍長整数の剰余","큰 정수의 나머지","Restos de enteros grandes"],
    "central symmetry":["中心对称","点対称","점대칭","Simetría central"],
    "matrix operations":["矩阵操作","行列操作","행렬 연산","Operaciones matriciales"],
    "minimum and maximum":["最小值与最大值","最小値と最大値","최솟값과 최댓값","Mínimo y máximo"],
    "travel distance":["行程距离","移動距離","이동 거리","Distancia recorrida"],
    "sorted pairing":["排序后配对","ソート後のペア作り","정렬 후 짝짓기","Emparejamiento tras ordenar"],
    "minimum overtime cost":["最低加班费","最小残業代","최소 초과 근무 수당","Coste mínimo de horas extra"],
    "counting triangles":["三角形计数","三角形の数え上げ","삼각형 개수","Recuento de triángulos"],
    "triangle inequality":["三角形不等式","三角不等式","삼각 부등식","Desigualdad triangular"],
    "quadrilateral classification":["四边形分类","四角形の分類","사각형 분류","Clasificación de cuadriláteros"],
    "train arrangement":["火车编组","列車の編成","열차 편성","Organización de trenes"],
    "counting perfect squares":["完全平方数计数","平方数の個数","완전제곱수 개수","Recuento de cuadrados perfectos"],
    "adjacent digits differing by one":["相邻数位差为一","隣り合う桁の差が 1","이웃한 자릿수의 차가 1","Dígitos adyacentes con diferencia de uno"],
    "prefix function":["前缀函数","接頭辞関数","접두사 함수","Función de prefijo"],
    "longest palindromic suffix":["最长回文后缀","最長回文接尾辞","가장 긴 회문 접미사","Sufijo palíndromo más largo"],
    "fixed points":["不动点","不動点","고정점","Puntos fijos"],
    "derangements":["错排","完全順列","완전순열","Desarreglos"],
    "digit sum game":["数位和游戏","各桁の和のゲーム","자릿수 합 게임","Juego de la suma de dígitos"],
    "coordinate comparison":["坐标比较","座標の比較","좌표 비교","Comparación de coordenadas"],
    "multi-source bfs":["多源广度优先搜索 (BFS)","多始点幅優先探索 (BFS)","다중 시작점 너비 우선 탐색 (BFS)","Búsqueda en anchura desde múltiples orígenes (BFS)"],
    "integer division":["整数除法","整数除算","정수 나눗셈","División entera"],
    "lattice points":["格点","格子点","격자점","Puntos de la retícula"],
    "symmetry":["对称性","対称性","대칭성","Simetría"],
    "sliding window":["滑动窗口","スライディングウィンドウ","슬라이딩 윈도우","Ventana deslizante"],
    "counting queen attacks":["皇后攻击计数","クイーンの攻撃の数え上げ","퀸의 공격 횟수","Recuento de ataques de la reina"],
    "diagonals":["对角线","対角線","대각선","Diagonales"],
    "run-length encoding (rle)":["游程编码 (RLE)","ランレングス符号化 (RLE)","런 길이 부호화 (RLE)","Codificación por longitud de rachas (RLE)"],
    "prefix and suffix overlap":["前后缀重叠","接頭辞と接尾辞の重なり","접두사와 접미사의 겹침","Solapamiento de prefijos y sufijos"],
    "palindrome partitioning":["回文划分","回文分割","회문 분할","Partición en palíndromos"],
    "center expansion":["中心扩展","中心からの拡張","중심에서 확장","Expansión desde el centro"],
    "fire escape":["火场逃生","火災からの脱出","화재 탈출","Escape de un incendio"],
    "meal portion sizes":["每份餐量","1 食分の量","한 끼 분량","Tamaño de las raciones"],
    "middle-square method":["平方取中法","平方採中法","제곱 중간법","Método de cuadrados medios"],
    "doubling":["倍增","倍増","두 배로 늘리기","Duplicación"],
    "minimum paste operations":["最少粘贴次数","最小貼り付け回数","최소 붙여넣기 횟수","Mínimo de operaciones de pegado"],
    "area of rectangle intersection":["矩形相交面积","長方形の共通部分の面積","직사각형의 겹치는 넓이","Área de intersección de rectángulos"],
    "bitmask enumeration":["位掩码枚举","ビット全探索","비트마스크 완전 탐색","Enumeración de máscaras de bits"],
    "set difference":["差集","差集合","차집합","Diferencia de conjuntos"],
    "deduplication":["去重","重複排除","중복 제거","Eliminación de duplicados"],
    "vowels":["元音","母音","모음","Vocales"],
    "character comparison":["字符比较","文字比較","문자 비교","Comparación de caracteres"],
    "lookup table":["查找表","参照表","조회표","Tabla de consulta"],
    "prime factors":["质因子","素因数","소인수","Factores primos"],
    "luhn check digit":["卢恩校验位","ルーン検査数字","룬 검사 숫자","Dígito de control de Luhn"],
    "comparing adjacent heights":["相邻高度比较","隣り合う高さの比較","이웃한 높이 비교","Comparación de alturas contiguas"],
    "sorting prices":["价格排序","価格のソート","가격 정렬","Ordenación de precios"],
    "multiplication overflow":["乘法溢出","乗算のオーバーフロー","곱셈 오버플로","Desbordamiento en la multiplicación"],
    "weighted interval scheduling":["带权区间调度","重み付き区間スケジューリング","가중 구간 스케줄링","Planificación de intervalos ponderados"],
    "string lookup":["字符串查找","文字列検索","문자열 조회","Búsqueda de cadenas"],
    "quadratic polynomial":["二次多项式","二次多項式","이차다항식","Polinomio cuadrático"],
    "monotonicity":["单调性","単調性","단조성","Monotonía"],
    "increasing and decreasing order":["升序与降序","昇順と降順","오름차순과 내림차순","Orden ascendente y descendente"],
    "hexadecimal output":["十六进制输出","16 進出力","16진수 출력","Salida hexadecimal"],
    "counting paths on a checkerboard":["棋盘路径计数","盤上の経路数","체커판 경로의 수","Recuento de caminos en un tablero"],
    "moving elements":["元素移动","要素の移動","원소 이동","Movimiento de elementos"],
    "virtual nodes":["虚拟节点","仮想頂点","가상 노드","Nodos virtuales"],
    "simulating a stack, queue and priority queue":["模拟栈、队列与优先队列","スタック・キュー・優先度付きキューのシミュレーション","스택, 큐, 우선순위 큐 시뮬레이션","Simulación de pila, cola y cola de prioridad"],
    "maximum value":["最大值","最大値","최댓값","Valor máximo"],
    "tied rankings":["并列排名","同順位","공동 순위","Empates en la clasificación"],
    "calendar dates":["日历日期","暦の日付","달력 날짜","Fechas del calendario"],
    "days of the week":["星期","曜日","요일","Días de la semana"],
    "binary fibonacci strings":["斐波那契二进制字符串","フィボナッチ二進文字列","피보나치 이진 문자열","Cadenas binarias de Fibonacci"],
    "divide and conquer":["分治法","分割統治法","분할 정복","Divide y vencerás"],
    "substrings":["子串","部分文字列","부분 문자열","Subcadenas"],
    "binary digit dp":["二进制数位动态规划","2 進桁 DP","이진 자릿수 DP","Programación dinámica por dígitos binarios"],
    "set stack":["集合栈","集合のスタック","집합 스택","Pila de conjuntos"],
    "union and intersection":["并集与交集","和集合と共通部分","합집합과 교집합","Unión e intersección"],
    "counting squares":["正方形计数","正方形の数え上げ","정사각형 개수","Recuento de cuadrados"],
    "sum of squares":["平方和","平方和","제곱합","Suma de cuadrados"],
    "musical notes":["音符","音符","음표","Notas musicales"],
    "measure lengths":["小节时长","小節の長さ","마디 길이","Duración de compases"],
    "binary bit counts":["二进制位计数","ビット数の計算","이진 비트 수 세기","Recuento de bits binarios"],
    "primes":["素数","素数","소수","Números primos"],
    "rerooting":["换根","根の付け替え","루트 바꾸기","Cambio de raíz"],
    "sum of weighted distances":["加权距离和","重み付き距離の和","가중 거리의 합","Suma de distancias ponderadas"],
    "language identification":["语言识别","言語識別","언어 판별","Identificación de idiomas"],
    "minimum cut":["最小割","最小カット","최소 컷","Corte mínimo"],
    "interval scheduling":["区间调度","区間スケジューリング","구간 스케줄링","Planificación de intervalos"],
    "earliest finish":["最早结束时间","最も早い終了時刻","가장 빠른 종료 시각","Finalización más temprana"],
    "repeated values":["重复值","重複値","중복 값","Valores repetidos"],
    "maximum number of bridges":["最大桥数","橋の最大本数","최대 다리 수","Número máximo de puentes"],
    "complete graphs":["完全图","完全グラフ","완전 그래프","Grafos completos"],
    "leap years":["闰年","うるう年","윤년","Años bisiestos"],
    "date ranges":["日期范围","日付の範囲","날짜 범위","Intervalos de fechas"],
    "counting reachable vertices":["可达顶点计数","到達可能な頂点数","도달 가능한 정점 수","Recuento de vértices alcanzables"],
    "robot instructions":["机器人指令","ロボットの命令","로봇 명령","Instrucciones de robot"],
    "array lookup":["数组查找","配列参照","배열 조회","Consulta de arreglos"],
    "segment tree":["线段树","セグメント木","세그먼트 트리","Árbol de segmentos"],
    "point updates":["单点更新","一点更新","한 점 갱신","Actualización puntual"],
    "range product signs":["区间乘积符号","区間積の符号","구간 곱의 부호","Signo del producto de un intervalo"],
    "rule of product":["乘法原理","積の法則","곱의 법칙","Principio multiplicativo"],
    "full-line string lookup":["整行字符串查找","行全体の文字列検索","한 줄 전체 문자열 검색","Búsqueda de líneas completas"],
    "base 26":["二十六进制","26 進法","26진법","Base 26"],
    "counting":["计数","数え上げ","개수 세기","Recuento"],
    "marking values":["标记数值","値の記録","값 표시","Marcado de valores"],
    "finding missing numbers":["查找缺失数字","欠けた数字の探索","빠진 숫자 찾기","Búsqueda de números faltantes"],
    "circular intervals":["环形区间","循環区間","원형 구간","Intervalos circulares"],
    "activity selection":["活动选择","活動選択","활동 선택","Selección de actividades"],
    "letter case":["字母大小写","大文字と小文字","대소문자","Mayúsculas y minúsculas"],
    "trailing zeros in factorials":["阶乘末尾零的个数","階乗の末尾のゼロの数","팩토리얼 끝의 0의 개수","Ceros finales de un factorial"],
    "range counting":["区间计数","区間内の個数","구간 내 개수","Recuento en un intervalo"],
    "merging intervals":["合并区间","区間の併合","구간 병합","Fusión de intervalos"],
    "cumulative sums":["累加和","累積和","누적 합","Sumas acumuladas"],
    "meet in the middle":["折半枚举","半分全列挙","중간에서 만나기","Búsqueda por mitades"],
    "worst-case analysis":["最坏情况分析","最悪時解析","최악의 경우 분석","Análisis del peor caso"],
    "round scores":["各轮得分","ラウンド別得点","라운드별 점수","Puntuaciones por ronda"],
    "tie detection":["平局判断","引き分け判定","무승부 판정","Detección de empates"],
    "reducing fractions":["分数约分","約分","약분","Simplificación de fracciones"],
    "cross multiplication":["交叉相乘","交差乗算","교차 곱셈","Multiplicación en cruz"],
    "gcd":["最大公约数","最大公約数","최대공약수","Máximo común divisor"],
    "dream tracking":["梦境跟踪","夢の追跡","꿈 추적","Seguimiento de sueños"],
    "counting paint colors":["油漆颜色计数","塗料の色数","페인트 색상 수","Recuento de colores de pintura"],
    "proper divisors":["真约数","真の約数","진약수","Divisores propios"],
    "perfect, deficient and abundant numbers":["完全数、亏数与盈数","完全数・不足数・過剰数","완전수, 부족수, 과잉수","Números perfectos, deficientes y abundantes"],
    "min-heap scheduling":["最小堆调度","最小ヒープによるスケジューリング","최소 힙 스케줄링","Planificación con montículo mínimo"],
    "reverse vertex insertion":["逆序插入顶点","逆順の頂点挿入","정점 역순 삽입","Inserción inversa de vértices"],
    "contiguous ranges":["连续区间","連続区間","연속 구간","Intervalos contiguos"],
    "weighted averages":["加权平均","加重平均","가중 평균","Medias ponderadas"],
    "subsequence enumeration":["子序列枚举","部分列の列挙","부분 수열 열거","Enumeración de subsecuencias"]
  }
  const localizedTechniques=detail=>(detail||'').split(' · ').map(s=>techniqueNames[s.toLowerCase()]||[s,s,s,s])
  const categoryKey=value=>value==='排序'?'排序演算法':value
  if(typeof module==='object'&&module.exports&&typeof document==='undefined'){
    module.exports={norm,topics,methods,methodAliases,localizedTechniques,categoryKey}
    return
  }
  const root = document.getElementById('cpe-db')
  const heading = document.getElementById('cpe歷屆考題-參考解答')
  if (!root || !heading || !root.hidden) return
  const site=window.PH_I18N
  if (!window.PH_UI||!window.PH_ARCHIVE_QUERY) return // Raw links remain readable if translations cannot load.
  const {t,variants,key}=window.PH_UI
  const techniqueColumn=['zh-cn','ja','ko','es'].indexOf(key)
  // Controls which only appear in the compact archive.
  const controls=[
    ['最新收錄場次','Latest exam in this archive','最新收录场次','最新の収録回','최근 수록 시험','Último examen incluido'],
    ['改搜全站文章','Search all articles','搜索全站文章','サイト全体を検索','사이트 전체 검색','Buscar en todo el sitio'],
    ['題號、題名、日期或解法','ID, title, date or topic','题号、题名、日期或解法','問題番号・題名・日付・解法','번호, 제목, 날짜, 풀이','N.º, título, fecha o tema'],
    ['進階篩選','Filters','高级筛选','絞り込み','상세 필터','Filtros'],
    ['跳到結果','Jump to results','跳到结果','結果へ移動','결과로 이동','Ir a resultados'],
    ['連結會包含搜尋文字與篩選條件。','The link includes your search text and filters.','链接会包含搜索文字与筛选条件。','リンクには検索語と絞り込み条件が含まれます。','링크에 검색어와 필터가 포함됩니다.','El enlace incluye el texto de búsqueda y los filtros.'],
    ['複製連結','Copy link','复制链接','リンクをコピー','링크 복사','Copiar enlace'],
    ['題庫搜尋結果','Problem search results','题库搜索结果','問題の検索結果','문제 검색 결과','Resultados de la búsqueda de problemas'],
    ['不重複','Unique problems','不重复','重複なし','중복 제외','Sin duplicados'],
    ['沒有符合條件的程式碼，請換個語言或減少篩選條件。','No code matches these filters. Try another language or fewer filters.','没有符合条件的代码，请更换语言或减少筛选条件。','条件に合うコードがありません。言語を変えるか、条件を減らしてください。','조건에 맞는 코드가 없습니다. 언어를 바꾸거나 필터를 줄여 보세요.','No hay código que coincida. Prueba con otro lenguaje o con menos filtros.'],
    ['支援 C++、C、Java 和 Python。','Available languages are C++, C, Java and Python.','支持 C++、C、Java 和 Python。','対応言語は C++、C、Java、Python です。','C++, C, Java, Python을 지원합니다.','Los lenguajes disponibles son C++, C, Java y Python.'],
    ['搜尋範例','Search example','搜索示例','例','예','Ejemplo'],
    ['這場考試的指定題序與題號不符。','The problem ID does not match this position in this exam.','本场考试的指定题序与题号不符。','この試験の出題順と問題 ID が一致しません。','이 시험의 문제 순서와 문제 번호가 일치하지 않습니다.','El número del problema no corresponde a esa posición en el examen.'],
    ['移除題號','Remove problem ID','移除题号','問題 ID を外す','문제 번호 지우기','Quitar el número del problema'],
    ['此題未符合其餘搜尋條件。','This problem does not match the other search terms.','此题未满足其他搜索条件。','この問題は他の検索条件に一致しません。','이 문제가 다른 검색 조건과 일치하지 않습니다.','Este problema no coincide con los demás criterios de búsqueda.'],
    ['只看這一題','Show this problem only','只看这道题','この問題だけを表示','이 문제만 보기','Ver solo este problema'],
    ['已選 ','Selected ','已选 ','選択中　','선택한 조건　','Filtros activos · ']
  ]
  const column=['zh','en','zh-cn','ja','ko','es'].indexOf(key)
  const compact=new Map(controls.map(row=>[row[0],row[column]||row[1]]))
  const ui=(name,n)=>compact.get(name)??t(name,n)
  root.lang=document.documentElement.lang
  const searchLabel=ui('搜尋題號、題名、日期或解法')
  // The URL and filter always use the original category and exam date.
  const categoryName=value=>key==='zh'?value:ui(categoryKey(value))
  const position=n=>ui('第 {n} 題',n)
  // Include all labels so a shared query still matches after switching languages.
  const positionAliases=n=>variants('第 {n} 題').map(label=>label.replace('{n}',n))
  const examLabel=r=>r.date+' · '+position(r.number)
  const repeatLabels=variants('歷年考過 {n} 次').map(t=>t.split('{n}'))
  // A pasted title or technique can itself end with a number (e.g. UVa 11472).
  const literalKeys=new Set()
  const literalKey=text=>norm(text).replace(/[·・,、]/g,'')
  const archiveQuery=value=>window.PH_ARCHIVE_QUERY.parse(value,repeatLabels,text=>literalKeys.has(literalKey(text)))
  const records = []
  const exactPositions = new Map()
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
      const id = (site?.original(path) || path).match(/^\/UVa-(\d+)-/i)?.[1]
      if (!id) continue
      const title = a.textContent.trim().replace(/^UVa\s*\d+\s*[-–—]\s*/i,'')
      literalKeys.add(literalKey(title))
      const topic = topics[id] || '未分類'
      const category = topic.split(' ')[0]
      const labels=positionAliases(number)
      for(const label of labels) exactPositions.set(norm(label),number)
      const detail=methods[id]
      const names=localizedTechniques(detail)
      const localized=techniqueColumn<0?detail:names.map(row=>row[techniqueColumn]).join(' · ')
      const display=key==='zh'?topic:[categoryName(category),localized].filter(Boolean).join(' · ')
      for(const term of [display,...names.flat()])literalKeys.add(literalKey(term))
      records.push({date,number,id,title,titleKey:norm(title),path,topic:display,category,panels:a.dataset?.panels?.split(' '),
        methods:methodTerms(detail,variants(categoryKey(category))[1]),
        search:norm([date,'UVa',id,title,topic,...labels,...variants(categoryKey(category)),...names.flat(),
          id==='798'?'Title Puzzle':''].join(' '))})
    }
  }
  if (!records.length) return
  const unique = field => [...new Set(records.map(r=>r[field]))]
  const dates = unique('date').sort().reverse()
  root.innerHTML = `
    <div class="cp-head">
      <div><div class="cp-title"><svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true"><path d="M5 3h14v18H5zM8 8l1 1 2-2m2 1h3M8 13l1 1 2-2m2 1h3M8 17h8"/></svg>${ui('CPE 歷屆考題資料庫')}</div>
        <div class="cp-latest">${ui('最新收錄場次')} <time datetime="${dates[0].replaceAll('/','-')}">${dates[0]}</time></div>
        <div class="cp-sub">${dates.length} ${ui('場考試')} · ${records.length} ${ui('筆紀錄')} · ${unique('id').length} ${ui('篇題解')}<span class="cp-range">${dates.at(-1).slice(0,7)} – ${dates[0].slice(0,7)}</span></div></div>
      <a href="#cpe介紹">${ui('看考試介紹')} ↓</a>
    </div>
    <div class="cp-bar">
      <label class="cp-search"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input type="search" aria-label="${searchLabel}" aria-describedby="cp-search-help" placeholder="${ui('題號、題名、日期或解法')}" autocomplete="off"></label>
      <div class="cp-sub" id="cp-search-help">${ui('輸入 #100 可只看 UVa 100。')}</div>
      <div class="cp-quick">
        <button type="button" class="cp-toggle" aria-expanded="false" aria-controls="cp-advanced">${ui('進階篩選')}</button>
        <button type="button" class="cp-jump" aria-controls="cp-results">${ui('跳到結果')} ↓</button>
      </div>
      <div class="cp-selected" hidden></div>
      <div id="cp-advanced">
        <div class="cp-pills" role="group" aria-label="${ui('年份篩選')}"></div>
        <div class="cp-options"><span>${ui('題序（可複選，未勾選時顯示全部）')}</span><label class="cp-once"><input type="checkbox">${ui('相同題目只列一次')}</label></div>
        <div class="cp-positions" role="group" aria-label="${ui('題序（可複選）')}"></div>
        <div class="cp-fields"></div>
      </div>
      <div class="cp-tools"><strong role="status"></strong><button class="cp-reset" type="button">${ui('清除篩選')}</button>
        <button class="cp-share" type="button" aria-describedby="cp-share-help" aria-label="${ui('複製篩選連結')}">${ui('複製連結')}</button>
        <label>${ui('排序')}<select aria-label="${ui('排序')}"><option>${ui('最新場次')}</option><option>${ui('最早場次')}</option><option>${ui('題號由小到大')}</option></select></label>
      </div>
    </div>
    <div class="cp-note" role="status"></div>
    <div class="cp-note" id="cp-share-help" hidden>${ui('連結會包含搜尋文字與篩選條件。')}</div>
    <input type="text" readonly hidden class="cp-copy" aria-label="${ui('篩選連結')}">
    <div class="cp-results" id="cp-results" role="region" aria-label="${ui('題庫搜尋結果')}" tabindex="-1"></div>
    <div class="cp-pages"><button type="button">${ui('上一頁')}</button><select aria-label="${ui('選擇頁碼')}"></select><button type="button">${ui('下一頁')}</button></div>`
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
    for(const v of options) s.add(new Option(categoryName(v),v))
    l.append(s)
    $('.cp-fields').append(l)
    return s
  }
  const session=field(ui('考試場次'),ui('全部場次'),dates)
  const kind=field(ui('解題類型'),ui('全部類型'),unique('category').sort((a,b)=>
    categoryName(a).localeCompare(categoryName(b),root.lang)))
  const boxes=unique('number').sort((a,b)=>a-b).map(n=>{
    const label=make('label','')
    const box=document.createElement('input')
    box.type='checkbox'
    box.value=n
    box.onchange=refresh
    label.append(box,position(n))
    $('.cp-positions').append(label)
    return box
  })
  const pills=$('.cp-pills')
  function yearPill(value,amount) {
    const b=make('button',value)
    b.type='button'
    b.append(make('small',amount))
    b.dataset.filter=value
    b.onclick=()=>{
      year=year===value?'':value
      session.value=''
      refresh()
    }
    pills.append(b)
  }
  for(const y of new Set(dates.map(d=>d.slice(0,4)))) yearPill(y,records.filter(r=>r.date.startsWith(y)).length)
  const once=$('.cp-once input')
  const note=$('.cp-note'),copy=$('.cp-copy')
  const toggle=$('.cp-toggle'),summary=$('.cp-selected')
  toggle.onclick=()=>toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'))
  $('.cp-jump').onclick=focusResults
  const appearances=new Map()
  for(const r of records)appearances.set(r.id,(appearances.get(r.id)||0)+1)
  const keys=['q','year','session','kind','pos','sort','once','page']
  function state(){
    const values=[query.value,year,session.value,kind.value,
      boxes.filter(b=>b.checked).map(b=>b.value).join(','),order.selectedIndex,once.checked?1:0,page?page+1:0]
    const params=new URLSearchParams()
    keys.forEach((key,i)=>{if(values[i])params.set('cp_'+key,values[i])})
    return params
  }
  let copyAttempt=0
  function resetCopy(){
    copyAttempt++
    note.textContent=''
    copy.hidden=true
    copy.value=''
  }
  function save(){
    const url=new URL(location.href)
    url.searchParams.delete('cp_path')
    for(const key of keys)url.searchParams.delete('cp_'+key)
    for(const [k,v] of state())url.searchParams.set(k,v)
    if(url.href!==location.href){
      history.replaceState(history.state,'',url)
      window.dispatchEvent(new Event('ph:state'))
    }
    resetCopy()
  }
  function load(event){
    const params=new URLSearchParams(location.search)
    const get=key=>params.get('cp_'+key)||''
    for(const [key,field] of [['session',session],['kind',kind]]){
      field.value=get(key)
      if(field.selectedIndex<0)field.selectedIndex=0
    }
    year=session.value.slice(0,4)||(dates.some(d=>d.slice(0,4)===get('year'))?get('year'):'')
    query.value=get('q')
    once.checked=get('once')==='1'
    for(const box of boxes)box.checked=get('pos').split(',').includes(box.value)
    order.selectedIndex=/^[12]$/.test(get('sort'))?Number(get('sort')):0
    page=/^\d{1,6}$/.test(get('page'))?Math.max(0,Number(get('page'))-1):0
    renderFilters(event?'restore':'initial')
    if(params.has('cp_path'))save()
  }
  $('.cp-results').addEventListener('click',event=>{
    const link=event.target.closest('a')
    if(!link)return
    const filters=state().toString()
    try{
      const key='cpe-list-context'
      if(!filters){sessionStorage.removeItem(key);return}
      sessionStorage.setItem(key,JSON.stringify({filters,from:location.pathname,to:link.pathname}))
    }catch{}
  })
  $('.cp-share').onclick=async()=>{
    resetCopy()
    const attempt=copyAttempt
    const url=new URL(location.pathname,location.origin)
    url.search=state().toString()
    url.hash='cpe-db'
    try{
      await navigator.clipboard.writeText(url.href)
      if(attempt!==copyAttempt)return
      note.textContent=ui('已複製目前的篩選連結')
    }catch{
      if(attempt!==copyAttempt)return
      copy.value=url.href
      copy.hidden=false
      copy.select()
      note.textContent=ui('請複製下方連結')
    }
  }
  function clear(){
    for(const box of boxes)box.checked=false
    year=query.value=''
    for(const s of [session,kind,order])s.selectedIndex=0
    once.checked=false
  }
  once.onchange=refresh
  window.addEventListener('popstate',load)
  window.addEventListener('pageshow',e=>{if(e.persisted)load(e)})
  function row(r,panel) {
    const line=make('div','','cp-row')
    const info=make('div','','cp-info')
    const title=make('a',r.title,'cp-name')
    title.href=r.path+(panel?'#solution-'+panel:'')
    const meta=make('div',examLabel(r),'cp-meta')
    meta.prepend(make('span','UVa '+r.id,'cp-id'))
    const times=appearances.get(r.id)
    if(times>1)meta.append(make('span',ui('歷年考過 {n} 次',times),'cp-repeat'))
    info.append(title,meta)
    const language=panel?({python:'Python',cpp:'C++',java:'Java',c:'C'})[panel]:''
    const link=make('a',(language||ui('看題解'))+' →','cp-link')
    link.href=title.href
    link.setAttribute('aria-label',ui('查看 UVa {n} 題解',r.id)+(language?' · '+language:''))
    line.append(info,make('span',r.topic,'cp-topic'),link)
    return line
  }
  function draw() {
    const selected=boxes.filter(box=>box.checked).map(box=>Number(box.value))
    const single=once.checked
    for(const b of pills.children)b.setAttribute('aria-pressed',String(year===b.dataset.filter))
    const {text,date,number,panel,exact,qualifier}=archiveQuery(query.value)
    // Compact title matching would find DSU inside "Odd Sum" and LIS in
    // "List". Match algorithm abbreviations as words. Lowercase "bit" still
    // searches for bit operations, while uppercase BIT names a Fenwick tree.
    const terms=window.PH_ARCHIVE_QUERY.terms(text).map(word=>({
      value:word==='BIT'?'fenwick':norm(word),
      abbreviation:word==='BIT'||/^(DP|BFS|DFS|LIS|LCS|MST|DSU|PQ|APSP|MITM|GCD|LCM|EGCD|KMP|RLE)$/i.test(word)
    }))
    const title=text.match(/^uva\s*[-–—]?\s*#?\s*(\d{1,6})(?:\s*[-–—:.]\s*|\s+)(.+)$/i)
    const titleKey=norm(title?title[2]:text)
    const titleId=title&&String(Number(title[1]))
    const exactPosition=exactPositions.get(norm(text))
    const preferred=/^\d+$/.test(text)?text.replace(/^0+(?=\d)/,''):null
    const isTitle=r=>r.titleKey===titleKey&&(!titleId||r.id===titleId)
    let matches=records.filter(r=>r.date.startsWith(year) && (!session.value||session.value===r.date)
      && (!panel||!r.panels||r.panels.includes(panel))
      && (!date||r.date.startsWith(date)) && (!number||number===r.number)
      && (!selected.length||selected.includes(r.number))
      && (!kind.value||r.category===kind.value)
      && (!exact||r.id===exact)
      && (exact&&!qualifier?true:exactPosition?r.number===exactPosition:
        r.id===preferred||isTitle(r)||terms.every(({value,abbreviation})=>abbreviation&&r.methods
        ? r.methods.includes(' '+value+' ')
        : r.search.includes(value)||r.methods?.includes(' '+value))))
    matches.sort((a,b)=>{
      // Bare numbers may also be years or parts of titles. Keep those hits.
      if(preferred && a.id!==b.id){
        if(a.id===preferred)return -1
        if(b.id===preferred)return 1
      }
      if(isTitle(a)!==isTitle(b))return isTitle(a)?-1:1
      if(order.selectedIndex===2)return a.id-b.id||b.date.localeCompare(a.date)
      return (order.selectedIndex===1?1:-1)*a.date.localeCompare(b.date)||a.number-b.number
    })
    const total=matches.length
    if(single){
      const seen=new Set()
      matches=matches.filter(r=>!seen.has(r.id)&&seen.add(r.id))
    }
    const count=Math.ceil(matches.length/limit)
    const parsed=[date,number&&position(number),exact&&'UVa '+exact,exact?qualifier:(date||number)&&text,
      window.PH_ARCHIVE_QUERY.format[panel]].filter(Boolean).join(' · ')
    $('#cp-search-help').textContent=parsed?ui('已選 ')+parsed:
      ui('輸入 #100 可只看 UVa 100。')+' '+ui('搜尋範例')+' '+dates[0]+' Q1 Python'
    const active=[session.value||year,selected.map(position).join(', '),categoryName(kind.value),
      single&&ui('不重複')].filter(Boolean)
    summary.hidden=!active.length
    summary.textContent=active.length?ui('已選 ')+active.join(' · '):''
    page=Math.max(0,Math.min(page,count-1))
    $('.cp-tools strong').textContent=single?
      ui('{n} 題',matches.length)+' · '+ui('{n} 筆',total):
      matches.length+' / '+ui('{n} 筆',records.length)
    $('.cp-results').replaceChildren(...matches.slice(page*limit,(page+1)*limit).map(r=>row(r,panel)))
    if (!matches.length){
      const unsupported=/(?:^|\s)(?:javascript|typescript|js|rust|kotlin|c#|golang|ruby)(?=\s|$)/i.test(text)
      const empty=make('div',ui(unsupported?'支援 C++、C、Java 和 Python。':panel?
        '沒有符合條件的程式碼，請換個語言或減少篩選條件。':'找不到符合的題目，試試其他關鍵字或清除篩選。'),'cp-empty')
      if(exact&&date.length===10&&number&&records.some(r=>r.date===date&&r.number===number&&r.id!==exact)){
        empty.textContent=date+' · '+position(number)+' · UVa '+exact+' — '+ui('這場考試的指定題序與題號不符。')
        const remove=make('button',ui('移除題號'),'cp-site-search')
        remove.type='button'
        remove.onclick=()=>{
          query.value=[date,'Q'+number,qualifier,window.PH_ARCHIVE_QUERY.format[panel]].filter(Boolean).join(' ')
          refresh()
          query.focus()
        }
        empty.append(remove)
      }else if(!unsupported&&(qualifier&&records.some(r=>r.id===exact)||
          !exact&&text&&number&&records.some(r=>r.date===date&&r.number===number))){
        const target=exact?'UVa '+exact:date+' · '+position(number)
        empty.textContent=target+' — '+ui('此題未符合其餘搜尋條件。')
        const only=make('button',ui('只看這一題'),'cp-site-search')
        only.type='button'
        only.onclick=()=>{
          clear()
          query.value=[exact?'UVa '+exact:date+' Q'+number,window.PH_ARCHIVE_QUERY.format[panel]].filter(Boolean).join(' ')
          refresh()
          query.focus()
        }
        empty.append(only)
      }else if(query.value.trim()){
        const search=make('button',ui('改搜全站文章'),'cp-site-search')
        search.type='button'
        // The archive can initialize from a shared URL before the deferred
        // site search has mounted. Avoid exposing a dead button on failure.
        const ready=()=>{search.hidden=!document.getElementById('ps-query')}
        ready()
        if(search.hidden)document.addEventListener('DOMContentLoaded',ready,{once:true})
        search.onclick=()=>window.dispatchEvent(new CustomEvent('ph:search',{detail:query.value.trim()}))
        empty.append(search)
      }
      $('.cp-results').append(empty)
    }
    pager.hidden=count<2
    pager.firstElementChild.disabled=page===0
    pager.lastElementChild.disabled=page>=count-1
    pages.replaceChildren()
    for(let i=0;i<count;i++) pages.add(new Option((i+1)+' / '+count,i))
    pages.selectedIndex=page
    const filtered=!!(query.value.trim()||year||session.value||selected.length||kind.value||single)
    $('#cp-share-help').hidden=!filtered&&!page&&!order.selectedIndex
    const conflict=!matches.length&&exact&&records.some(r=>r.id===exact)
    const result=!filtered?'all':conflict?'conflict':!matches.length?'zero':matches.length===1?'one':'many'
    return {result,code:panel||'article'}
  }
  function renderFilters(reason){
    const {result,code}=draw()
    if(reason)window.PH_CPE_METRICS?.results(result,code,reason)
  }
  function refresh(event){
    page=0
    renderFilters(event?.target===order?null:'edit')
    save()
  }
  function focusResults(){
    const list=$('.cp-results')
    const first=list.querySelector('.cp-name')||list
    list.scrollIntoView({block:'start'})
    first.focus({preventScroll:true})
  }
  function jump(i){
    page=i
    draw()
    save()
    focusResults()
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
  archive.append(make('summary',ui('展開原始歷屆考題清單（{n} 筆）',records.length)))
  archive.firstElementChild.lang=root.lang
  original[0].before(archive)
  archive.append(...original)
  // Keep the introduction and the static exam index intact until the
  // interactive archive is ready. Its shortcut should land on the search.
  root.parentElement.prepend(root)
  root.hidden=false
})()
