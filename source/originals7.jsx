import {Course8,Start8,Menu8} from './inside8'
import catalog from './sources7.json';
const React=window.React,{useState,useEffect}=React;
const {chapters,units,bridge,rels,cards}=catalog;
const series=Object.values(chapters), order=Object.values(units), refs=Object.values(cards);
const destinations={};
order.forEach(unit=>unit.refs.forEach(k=>(destinations[k]??=[]).push(unit.at)));
const cardTags=x=>[...(x.anchors||[]).map(a=>a[1]),...(x.episodes||[]).map(a=>a[1]),x.by,x.type,x.basis,x.host,x.name,x.price,x.url].filter(Boolean).join(' ');
const coverNames={research:'lab_double_descent',hw:'pcb3d',game:'gd_editor',art:'metwave'};
const idList=Object.keys(cards);
const memoKey='vckb:sources7';
function readSaved(){
  try{let v=JSON.parse(localStorage.getItem(memoKey));if(Array.isArray(v))return v.filter(i=>idList.includes(i))}catch{}
  return [];
}
function useShelf(){
 const [saved,set]=useState(readSaved),[warn,note]=useState('');
 useEffect(()=>{const on=e=>{if(e.key===memoKey)set(readSaved())};window.addEventListener('storage',on);return ()=>window.removeEventListener('storage',on)},[]);
 function toggle(k){
  const next=saved.includes(k)?saved.filter(x=>x!==k):[...saved,k];set(next);
  try{localStorage.setItem(memoKey,JSON.stringify(next));note('')}catch{note('浏览器无法持久保存。可导出书签。')}
 }
 return {saved,toggle,warn}
}
function saveList(keys){
 const rows=keys.map(k=>{const x=cards[k];return [x.name,x.by||x.host,x.basis,x.price,x.notice,x.url].filter(Boolean).join('　')});
 const blob=new Blob(['\ufeff'+rows.join('\r\n\r\n')],{type:'text/plain;charset=utf-8'}),a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download='V-CSDN-原版资料.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
export function sourceRows7(){
 return refs.map(x=>[x.name,cardTags(x)+' '+units[destinations[x.id][0]].title,x.by?'视频索引':'补充来源','/l/'+destinations[x.id][0]])
}
export function Preview7({D}){return <Start8 D={D}/>}
export function Track7({D,id}){
 const c=chapters[id];if(!c)return null;
 return <div className="rv7 rv7-track"><D to={'/l/'+c.units[0]}><b>项目与原著</b>　{c.title}</D><D to={'/sources/'+id}>查看 {c.units.length} 课 ›</D></div>
}
export function Related7({D,at}){
 let related=bridge[at];if(!related)return null;
 return <div className="rv7 rv7-next" onClickCapture={e=>{const a=e.target.closest('a'),v=a?.querySelector('[data-link81]')?.dataset.link81,link=catalog.focus81?.[at]?.[v];if(link)try{sessionStorage.setItem("vc8jump",JSON.stringify({at:v,n:link[0],loc:link[1]}))}catch{}}}><b>相关项目与原著</b>{related.map(i=><D key={i} to={'/l/'+i}><span data-link81={i}>{catalog.focus81?.[at]?.[i]?.[2]||units[i].title} ›</span></D>)}</div>
}
function Item({D,x,shelf,idx,back=false}){
 const saved=shelf.saved.includes(x.id);
 return <div className="rv7-item" data-source={x.id}>
  <span className="rv7-num">{String(idx+1).padStart(2,'0')}</span>
  <div className="rv7-info">
  <a className="rv7-title" target="_blank" rel="noreferrer noopener" href={x.url}>{x.name} <span aria-hidden="true">↗</span></a>
  <div className="rv7-meta"><span>{x.by||x.host}</span><span>{x.by?'B 站 · '+x.type:x.type}</span>{x.pdf&&<span>PDF</span>}{x.notice&&<span className={x.by?'':'rv7-notice'}>{x.notice}</span>}</div>
  {(x.anchors||x.episodes)&&<div className="rv7-jumps">
   {x.anchors?.map(([hash,label])=><a key={hash} href={x.url+'#'+encodeURIComponent(hash)} target="_blank" rel="noreferrer noopener">{label}</a>)}
   {x.episodes?.map(([n,label])=><a key={n} href={x.url+'?p='+n} target="_blank" rel="noreferrer noopener">P{n}　{label}</a>)}
  </div>}
  {x.price&&<div className="rv7-cost"><strong>{x.price}</strong><span>{x.basis}</span></div>}
  {back&&<div className="rv7-back">{destinations[x.id].map(i=><D key={i} to={'/l/'+i}>{units[i].title} ›</D>)}</div>}
  </div><button type="button" className="rv7-pin" onClick={()=>shelf.toggle(x.id)} aria-label={(saved?'取消收藏':'收藏')+x.name} aria-pressed={saved}>{saved?'已收藏':'收藏'}</button>
 </div>
}
function ShelfBar({D,shelf,ids}){
 return <div className="rv7-actions"><D to="/sources/saved">我的收藏（{shelf.saved.length}）</D><button type="button" onClick={()=>saveList(ids)} disabled={!ids.length}>导出外部链接</button>{shelf.warn&&<span role="alert">{shelf.warn}</span>}</div>
}
function PriceNote(){return <p className="rv7-foot">2026 年 12 月 30 日检索。标价、订单金额与采购预算的口径不同。公告中的项目总额不代表个人收入，实际范围与价格以原件为准。</p>}
const nativeWorks={
 'research.7':['/lib','站内书库'],
 'research.8':['/l/biz.7','零售发票与取消单'],
 'research.9':['/lab/peeking','重复查看数据与误报率'],
 'research.10':['/paper','学生论文'],
 'hw.28':['/x/stm32-bare','STM32 裸机串口'],
 'hw.29':['/l/hw.28','Micropad 电路与引脚'],
 'hw.30':['/sim','硬件仿真台'],
 'hw.32':['/x/esp32-station','ESP32 温度站'],
 'eng.17':['/x/react-todo','React 待办清单'],
 'eng.18':['/x/fastapi-shop','FastAPI 商店后端'],
 'eng.19':['/x/net-http','Socket HTTP 服务器'],
 'biz.7':['/lab/bandit','推荐策略的探索成本'],
 'biz.8':['/design','商业设计案例'],
 'biz.10':['/oss','开源项目'],
 'sec.45':['/x/agent-cli','命令行智能体'],
 'llm.37':['/lab/ngram','语言模型的条件概率'],
 'llm.38':['/lab/label_noise','随机标签与网络记忆'],
 'aiapp.14':['/x/agent-cli','命令行智能体'],
 'aiapp.16':['/lab/retrieval','检索方法对照'],
 'mlsys.32':['/lab/matmul','矩阵乘法与访问顺序'],
 'game.21':['/x/canvas-game','Canvas 平台跳跃'],
 'game.22':['/oss/godot','Godot'],
 'game.23':['/oss/audacity','Audacity'],
 'art.8':['/a/writing-gap','《孔乙己》里的消息是怎样传到读者耳中的'],
 'art.9':['/art/wave','葛饰北斋《神奈川冲浪里》'],
 'art.10':['/l/hw.31','外壳与 PCB 板框'],
 'art.11':['/design/the-public-theater','The Public Theater · Pentagram']
};
export function Reading7({D,at}){
 const u=units[at],c=chapters[u.key],shelf=useShelf();
 return <article className="rv7 rv7-reading">
 <div className="rv7-crumb"><D to="/learn">课程</D> / <D to={'/learn/'+u.key}>{c.track}</D> / <D to={'/sources/'+c.key}>项目与原著</D></div>
 <h1>{u.title}</h1>
 <div className="rv7-sub"><span>{c.title}　·　{c.units.indexOf(at)+1} / {c.units.length}</span></div>
 <Course8 at={at} D={D}/><details className="e8-fold e81-credit"><summary>课内出处与延伸阅读</summary>
 <h3>原始材料</h3><div className="e8-more">{u.origins.map(([k,l,url])=><a href={url} target="_blank" rel="noreferrer noopener" key={k}>{l} ↗</a>)}</div>
 {!!u.same.length&&<div className="rv7-list">{u.same.map((id,i)=><Item key={id} x={cards[id]} idx={i} D={D} shelf={shelf}/>)}</div>}
 {u.refs.some(k=>!u.same.includes(k))&&<h3>延伸阅读　·　{u.contrast}</h3>}<ShelfBar D={D} shelf={shelf} ids={u.refs}/>
 <div className="rv7-list">{u.refs.filter(k=>!u.same.includes(k)).map((id,i)=><Item key={id} x={cards[id]} idx={i} D={D} shelf={shelf}/>)}</div>
 {u.refs.some(k=>cards[k].price)&&<PriceNote/>}
 </details>{nativeWorks[at]&&<div className="rv7-work"><span>站内对照</span><D to={nativeWorks[at][0]}>{nativeWorks[at][1]} ›</D></div>}
 <div className="rv7-prev"><h3>对应课程</h3>{u.old.map(t=><D key={t} to={'/l/'+t}><span>{rels[t][0]} · 第 {t.split('.')[1]} 课</span>{rels[t][1]} ›</D>)}</div>
 
 </article>
}
export function Directory7({D,id}){
 const [outside,extend]=useState(false),[q,find]=useState(''),[type,pick]=useState('全部'),shelf=useShelf();
 const group=chapters[id],prices=id==='cost',mine=id==='saved';
 const allowed=group?group.units.map(k=>units[k]):order;
 const all=[...new Set(allowed.flatMap(u=>u.refs))].filter(k=>(!prices||cards[k].price)&&(!mine||shelf.saved.includes(k)));
 const arr=all.filter(k=>(type==='全部'||cards[k].type===type)&&[cardTags(cards[k]),...destinations[k].map(i=>units[i].title)].join(' ').toLowerCase().includes(q.toLowerCase().trim()));
 const positions=Object.fromEntries(arr.map((k,i)=>[k,i]));
 const heading=prices?'报价与经营数据':mine?'我的收藏':group?group.track:'补充来源与视频';
 const simple=prices||mine||q.trim()||type!=='全部';
 return <div className="rv7 rv7-dir">
  <div className="rv7-crumb"><D to="/learn">全部课程</D> / <D to="/sources">项目与原著</D>{group&&<> / <D to={'/learn/'+id}>{group.track}</D></>}</div>
  <div className="rv7-layout"><aside><D to="/sources" className={!id?'rv7-active':''}>课程目录</D>
  {series.map(c=><D key={c.key} to={'/sources/'+c.key} className={id===c.key?'rv7-active':''}>{c.track}</D>)}
  <D to="/sources/cost" className={prices?'rv7-active':''}>报价与经营数据</D><D to="/sources/saved" className={mine?'rv7-active':''}>我的收藏</D></aside>
  <div className="rv7-content">
   {!prices&&!mine&&<><div className="e8-switch"><button onClick={()=>extend(false)} aria-pressed={!outside}>课内研读</button><button onClick={()=>extend(true)} aria-pressed={outside}>补充来源与视频</button></div>{!outside&&<Menu8 D={D} id={id}/>}</>}
   {(prices||mine||outside)&&<>
   <div className="rv7-head"><h1>{heading} <small>{arr.length} 项</small></h1><ShelfBar D={D} shelf={shelf} ids={arr}/></div>
   <div className="rv7-search"><input type="search" aria-label="搜索资料" placeholder="搜作者、课程、项目或站点" value={q} onChange={e=>find(e.target.value)}/><select value={type} onChange={e=>pick(e.target.value)} aria-label="按类型筛选"><option value="全部">全部类型</option>{[...new Set(all.map(k=>cards[k].type))].map(t=><option key={t}>{t}</option>)}</select></div>
   {prices&&<PriceNote/>}
   {!arr.length?<p className="rv7-empty">{!all.length&&mine?'收藏的原件会保存在当前浏览器。':'没有匹配的资料。'}</p>:
    simple?<div className="rv7-list">{arr.map((k,i)=><Item key={k} D={D} shelf={shelf} x={cards[k]} idx={i} back/>)}</div>:
    allowed.map(u=><section key={u.at} className="rv7-group">
    <div className="rv7-head"><h2><D to={'/l/'+u.at}>{u.title} ›</D></h2><small>{chapters[u.key].track} · 第 {u.at.split('.')[1]} 课</small></div>
    <div className="e8-more">{u.origins.map(([k,l,url])=><a key={k} href={url} target="_blank" rel="noreferrer noopener">{l} ↗</a>)}</div>
    <small>延伸资料　·　{u.contrast}</small>{u.refs.filter(k=>group||destinations[k][0]===u.at).map(k=><Item key={k} D={D} x={cards[k]} idx={positions[k]} shelf={shelf}/>)}
    </section>)}
  </>}
  </div></div></div>
}