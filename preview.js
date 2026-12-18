const live=location.origin==='https://www.pinghenotes.com'
async function initWaline(){
  if(!live&&!['http://localhost:4000','http://127.0.0.1:4000'].includes(location.origin))return
  const box=document.querySelector('#comments')
  const recent=document.querySelector('.rpost')
  if(!box&&!recent)return
  const serverURL=live?'https://pinghe-waline.pinghe-waline-preview.workers.dev':'http://127.0.0.1:8360'
  const lang='zh-TW'
  const note=document.createElement('p')
  note.className='waline-preview'
  note.textContent=live?'留言將公開顯示，請勿填寫私人資料。':'正在連接測試留言服務…'
  if(box)box.prepend(note)
  try{
    let cloud=false
    if(!live){
    const status=await fetch(serverURL+'/preview-status',{cache:'no-store',signal:AbortSignal.timeout(5000)})
    if(!status.ok)throw Error('Preview proxy unavailable')
    cloud=(await status.json()).mode==='cloud'
    note.textContent=cloud?'雲端留言測試 · 暱稱及留言會儲存在測試用 Cloudflare D1，不會發布到正式網站。':'本機留言測試 · 留言只儲存在這台電腦，不會發布到正式網站。'
    }
    const {init,getRecentComment}=await import('/vendor/waline.js')
    const latest=await getRecentComment({serverURL,lang,count:5,signal:AbortSignal.timeout(10000)})
    if(recent&&latest.length){
      const section=document.createElement('div')
      section.className='rpost'
      section.innerHTML=live?'<h2>最新留言</h2><ul></ul>':cloud?'<h2>最新留言（雲端測試）</h2><ul></ul>':'<h2>最新留言（本機）</h2><ul></ul>'
      for(const item of latest){
        const url=new URL(item.url,location.origin)
        if(url.origin!==location.origin)continue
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
    if(!box)return
    const el=document.createElement('div')
    box.append(el)
    init({el,serverURL,lang,path:location.pathname.replace(/index\.html$/,''),
      login:'disable',meta:['nick'],requiredMeta:['nick'],emoji:false,
      imageUploader:false,search:false,pageview:false,comment:false,reaction:false,like:false,noRss:true,
      wordLimit:1500,pageSize:10,dark:'html[data-theme="dark"]',
      locale:{placeholder:'寫下想法或提問…',submit:live?'送出留言':cloud?'送出測試留言':'送出本機留言',nick:'暱稱'}})
  }catch(e){
    note.textContent=live?'留言服務暫時無法連線，請稍後再試。':'測試留言服務尚未就緒。請啟動 preview.cmd，稍後重新整理。'
    console.warn('Waline unavailable',e.message)
  }
}
initWaline()
const trigger=document.querySelector('#rightNav .search')
if(trigger){
  trigger.setAttribute('role','button')
  trigger.setAttribute('aria-label','搜尋文章')
  trigger.tabIndex=0
  trigger.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();trigger.click()}})
  trigger.addEventListener('click',()=>requestAnimationFrame(()=>document.querySelector('#pagefind input')?.focus()))
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&document.querySelector('.pagefind')?.offsetHeight){trigger.click();trigger.focus()}
  })
}
