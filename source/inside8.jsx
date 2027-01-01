import {Estimate} from './estimate.jsx'
import {Review8} from './review8'
import {Read8,Project8,Trail8} from './notes8.jsx'
import {Schematic} from './schematic8.jsx'
import {db,loadPage,pageReady,loadExtra,extraReady,loadCode,codeReady,notice,url as webUrl,Wait,useReady} from './data.js'
import {labs,tabKey} from './extra.js'
import {saveNote} from './store.js'
import {Finder,ObjectMap} from './trace.jsx'
import {Refund} from './refund.jsx'
import {Encoder,Connector} from './hardware.jsx'
import {Evidence} from './evidence.jsx'
import {Layout} from './layout.jsx'
import catalog from './sources7.json'
import {works} from './readings.js'
const React=window.React,{useState:state,useRef,useEffect,useLayoutEffect,useMemo}=React
const {units,meta,pcb,pages}=db
const {cards,chapters}=catalog
const fmt=x=>x.toLocaleString('en-US'),gbp=x=>'£'+(x/10000).toLocaleString('en-GB',{minimumFractionDigits:2,maximumFractionDigits:4})
function save(name,data,type='text/plain;charset=utf-8'){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([data],{type}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function download(k){let m=meta[k];if(m.zip){const a=document.createElement('a');a.href=webUrl(m.zip);a.download='';a.click();return}save(m.repo.split('/').pop().trim()+'-selection.zip',Uint8Array.from(atob(m.bytes),c=>c.charCodeAt(0)),'application/zip')}
function Ref({id,children,url}){return <a className="e8-ref" href={url||cards[id].url} target="_blank" rel="noopener noreferrer">{children||cards[id].name} ↗</a>}
function Table({labels,rows}){return <div className="e8-table"><table><thead><tr>{labels.map((a,i)=><th key={i}>{a}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{v||v===0?v:'—'}</td>)}</tr>)}</tbody></table></div>}
export function Trace({box='27 19 52 84',selected='S1',active='14',choose,layer=''}){
 return <svg className="e8-svg" viewBox={box} aria-label="Micropad PCB 焊盘与铜线">
 <rect x="30.5" y="22.6" width="45" height="76.6" fill="#0a433c" rx="2.3"/>
 {pcb.routes.map(([x,y,u,v,l,w,n],i)=>layer&&l!==layer&&n?null:<line key={i} x1={x} y1={y} x2={u} y2={v} stroke={!n?'#91b5a4':n===active?'#ffef7a':l==='F.Cu'?'#eea86b':'#4dbbc8'} strokeWidth={n===active?w+.2:Math.max(w,.12)} strokeLinecap="round" opacity={n&&active&&n!==active?.64:1}/>)}
 {pcb.components.map(c=><g key={c.ref} style={{cursor:choose?'pointer':'default'}} onClick={()=>choose?.(c.ref)}>
 <title>{c.ref+' · '+c.value}</title>
 <circle cx={c.x} cy={c.y} r="1.6" fill="transparent"/>
 {c.pads.map(([x,y,w,h,a,shape,n,d,pin],i)=><g key={i} transform={'translate('+x+' '+y+') rotate('+a+')'}><title>{c.ref+' · '+pin+' '+(pcb.nets[n]||'')}</title>
 <rect x={-w/2} y={-h/2} width={w} height={h} rx={['circle','oval'].includes(shape)?Math.min(w,h)/2:0.06} fill={n&&active===n?'#ffec51':c.ref===selected?'#ffb66b':'#dac99c'} stroke={n&&active===n?'#fffca9':'#ab8848'} strokeWidth=".07"/>
 {d>0&&<circle r={d/2} fill="#081924"/>}</g>)}
 {c.ref===selected&&<circle cx={c.x} cy={c.y} r="4.6" fill="none" stroke="#fcf898" strokeWidth=".23" strokeDasharray=".85 .45"/>}
 {(/^(U|SW|S|J)/.test(c.ref)||c.ref===selected)&&<text x={c.x} y={c.y+.5} fill="white" fontSize="1.7" fontWeight="700" textAnchor="middle" stroke="#092f2a" strokeWidth=".42" paintOrder="stroke">{c.ref}</text>}</g>)}
 </svg>
}
const {components,parts,nets}=pcb
function Board({tabs,go,seed}){
 const [ref,pick]=state(seed||'S1'),[active,set]=state(()=>seed&&seed!=='S1'?(components.find(t=>t.ref===seed)?.pads.find(a=>+a[6]>2)?.[6]||''):'14'),[layer,show]=state('')
 const c=components.find(x=>x.ref===ref),part=parts[c.row]
 function choose(x){pick(x);const pads=components.find(t=>t.ref===x).pads;set((pads.find(a=>+a[6]>2)||pads.find(a=>a[6]))?.[6]||'')}
 const iomap=tabs.findIndex(([a,t])=>page8(t).f==='firmware/src/main.rs'),sc=tabs.findIndex(([a,t])=>t.mode==='sch')
 const peers=components.flatMap(v=>v.pads.filter(p=>active&&p[6]===active).map(p=>[v.ref,p[8],v.value]))
 return <div className="e8-board"><div className="e8-stage"><Trace {...{choose,active,selected:ref,layer}}/><div>{[['','双面'],['F.Cu','顶层'],['B.Cu','底层']].map(([v,t])=><button key={t} aria-pressed={v===layer} onClick={()=>show(v)}>{t}</button>)}</div></div>
 <div className="e8-ctrl"><div className="e8-tools"><b>位号</b><select value={ref} aria-label="位号" onChange={e=>choose(e.target.value)}>{components.map(v=><option key={v.ref} value={v.ref}>{v.ref}　{v.value}</option>)}</select></div>
 <p>{c.foot}　·　{c.x} × {c.y} mm</p>
 {part?<div className="e8-panel"><b>{part[0]}</b><div>{part[2]||'未列料号'}　{part[3]||'未列价格'}　原表数量 {part[1]}</div></div>:<p>作者用料表中没有可对应的条目。</p>}
 <small>用料表按器件值匹配。原表未列位号。</small>
 <h3>引脚与网络</h3><div className="e8-pins">{c.pads.filter(p=>p[6]).map((p,i)=><button key={i} aria-pressed={active===p[6]} onClick={()=>set(p[6])}>{p[8]}　{nets[p[6]]?.replaceAll('"','')}</button>)}</div>
 {active&&<><h3>{nets[active]?.replaceAll('"','')} 的连接点</h3><div className="e8-pins">{peers.map(([v,p,t],i)=><button key={i} onClick={()=>pick(v)} title={t}>{v} · {p}</button>)}</div></>}
 {(sc>=0||iomap>=0)&&<div className="e8-wire"><h3>旋钮与 STM32</h3>{[['A','1','R4','18','PA8',203,'3'],['B','3','R7','19','PA9',204,'4'],['按下','5','','9','PA3',202,'16']].map(([t,a,r,b,p,num,net])=><div key={a}><button onClick={()=>{pick('S1');set(a==='1'?'14':a==='3'?'15':'16')}}>{t} · S1.{a}</button> → {r&&<><button onClick={()=>{pick(r);set(net)}}>{r}</button> → </>}<button onClick={()=>{pick('U2');set(net)}}>U2.{b} · {p}</button> {iomap>=0&&<button onClick={()=>go(iomap,num)}>main.rs L{num} ›</button>}</div>)}{sc>=0&&<button onClick={()=>go(sc)}>打开编码器电路图 ›</button>}</div>}
 <small>视图省略了铺铜、过孔和丝印。</small></div></div>
}
function Bom(){
 const [n,set]=state(1)
 return <><div className="e8-tools"><b>Micropad · bom.org</b><label>制作数量　<input type="number" min="1" max="10000" value={n} onChange={e=>set(e.target.value)} onBlur={()=>set(Math.min(10000,Math.max(1,Math.floor(+n||1))))}/></label></div>
 <Table labels={['物料名称','每板用量','原表料号','原表标价','需求量']} rows={parts.map(p=>[...p,+p[1]*Math.min(10000,Math.max(1,Math.floor(+n||1)))])}/>
 <p>作者同时列出了 Micro B 和 USB-C 两种连接器。PCB 中 J2 为 USB-C。开关和部分支柱缺价，表内价格仅供核对原设计。</p></>
}
let cachedSales
function Retail(){
 const r=db.retail,rows=cachedSales??=JSON.parse(db.rows??r.rows),[q,search]=state(''),[mode,filter]=state('all'),[index,jump]=state(0),[month,select]=state('')
 const months=[...new Set(Object.keys(r.tab).map(d=>d.slice(0,7)))].sort()
 const sum=m=>Object.entries(r.tab).filter(([d])=>d.startsWith(m)).reduce((a,[,b])=>b.map((x,i)=>x+a[i]),[0,0,0,0,0,0])
 const totals=sum(month),values=months.map(m=>sum(m)).map(a=>a[1]+a[2])
 const hits=useMemo(()=>rows.filter(a=>(mode==='C'?a[1].startsWith('C'):mode==='minus'?a[8]<0:true)&&(!q||[a[0],a[1],a[2],a[3],a[5],a[7]].join(' ').toLowerCase().includes(q.toLowerCase().trim()))),[q,mode])
 const amount=hits.reduce((s,a)=>s+a[8],0)
 return <><div className="e8-tools"><b>UCI · Online Retail</b><select aria-label="统计月份" value={month} onChange={e=>select(e.target.value)}><option value="">2010.12.01 — 2011.12.09</option>{months.map(m=><option key={m}>{m}</option>)}</select></div>
 <div className="e8-sums">{[['交易明细',fmt(totals[0])+' 行'],['正金额',gbp(totals[1])],['负金额',gbp(totals[2])],['净额',gbp(totals[1]+totals[2])]].map(([l,v])=><div key={l}><small>{l}</small><b>{v}</b></div>)}</div>
 <div className="e8-bars">{months.map((m,i)=><button key={m} onClick={()=>select(month===m?'':m)} aria-pressed={month===m} title={m+' · '+gbp(values[i])}><i style={{height:values[i]/Math.max(...values)*91+'px'}}/><small>{m.slice(5)}</small></button>)}</div>
 <small>月净额按数量 × 单价求和。末月截至 9 日。C 开头的 {fmt(totals[3])} 行已计入净额，原表没有成本。</small>
 <h3>首周发票明细　2010.12.01 — 12.07</h3>
 <div className="e8-tools"><input type="search" aria-label="查发票" placeholder="发票号、货号、商品或国家" value={q} onChange={e=>{search(e.target.value);jump(0)}}/><select aria-label="交易类型" value={mode} onChange={e=>{filter(e.target.value);jump(0)}}><option value="all">全部记录</option><option value="C">C 开头的取消单</option><option value="minus">全部负金额</option></select><button onClick={()=>save('retail-selection.json',JSON.stringify({source:meta.retail.copy,fields:r.head,records:hits},null,1))}>导出筛选结果</button></div>
 <div className="e8-tools"><b>{fmt(hits.length)} 行　{gbp(amount)}</b><button disabled={!index} onClick={()=>jump(index-1)}>上一页</button>{index+1} / {Math.max(1,Math.ceil(hits.length/10))}<button disabled={(index+1)*10>=hits.length} onClick={()=>jump(index+1)}>下一页</button></div>
 <Table labels={['原表行','发票号','货号','商品','数量','单价 £','行金额','开票时间','国家']} rows={hits.slice(index*10,index*10+10).map(([i,inv,sku,title,num,time,price,country,amount])=>[i,<button onClick={()=>{search(inv);jump(0)}}>{inv}</button>,sku,title,num,price,gbp(amount),time,country])}/>
 <small>点发票号查同一张发票。已移除客户编号。下载包内含首周明细和全期按日汇总。</small></>
}

function Listing({ids}){
 const [inN,inp]=state(10000),[outN,out]=state(2000)
 return <><Table labels={['公开记录','金额','统计口径']} rows={ids.map(id=>[<Ref id={id}/>,<b>{cards[id].price}</b>,cards[id].basis])}/>
 {ids.includes('eg0')&&<div className="e8-panel"><b>北京中医药大学 · 资源预约系统</b><p>2025 年 9 月 17 日公布成交结果。供应商为北京智麟科技有限公司。合同签订后 30 日内要部署系统并上线试运行。</p></div>}
 {ids.includes('eh0')&&<Procure/>}
 {ids.includes('sg0')&&<p>广州大学公布的是采购预算。四川水利职业技术学院的结果公告列出了网络安全运维与等保测评的总中标额。两笔记录的采购单位、服务范围和时间均不同。</p>}
 {ids.includes('ee0')&&<p>小程序订单页同时列出服务价与订单金额。PCB 一项为服务列表标价。CRMEB 的商品页当前未复核。以上均不代表项目净收入。</p>}
 {ids.includes('g20')&&<><h3>单次请求费用估算</h3><div className="e8-tools"><label>输入 token　<input type="number" min="0" max="128000" value={inN} onChange={e=>inp(e.target.value)}/></label><label>输出 token　<input type="number" min="0" value={outN} onChange={e=>out(e.target.value)}/></label><b>{+inN>128000||+inN<0||+outN<0?'超出计算范围':'￥'+((.8*inN+2*outN)/1e6).toFixed(6)}</b></div><p>仅以表中单价计算。实际计费受模型版本、地区、缓存和调用方式影响。</p></>}
 <small>按公告或页面记录收录。标价、预算、合同总价和个人所得各有不同口径。</small></>
}
function Procure({go}){
 return <div className="e8-market"><h3>对外经济贸易大学应用经济学教研大模型知识库项目</h3>
 <div className="e8-sums">{[['预算上限','29 万元'],['成交金额','28.60 万元'],['签约后上线期限','70 个工作日'],['采购方式','竞争性磋商']].map(([l,v])=><div key={l}><small>{l}</small><b>{v}</b></div>)}</div>
 <div className="e8-tools"><Ref url="https://www.ccgp.gov.cn/cggg/zygg/jzxcs/202601/t20260107_26047152.htm">1 月 7 日 · 采购要求</Ref><Ref id="eh0">1 月 20 日 · 成交记录</Ref><small>2026 年 · 中国政府采购网</small></div>
 <Table labels={['公告要求','RAGFlow v0.15.1 对照文件','文件能说明的范围']} rows={[
 ['多模态解析与摘要',go?<button onClick={()=>go(2)}>paper.py　L136</button>:'paper.py','论文切分入口。摘要质量需单独评测'],
 ['向量化与语义检索',go?<button onClick={()=>go(4)}>search.py　L293</button>:'search.py','按知识库检索及排序'],
 ['知识仓库与权限',go?<button onClick={()=>go(4,55)}>search.py　L55</button>:'search.py','查询过滤条件。完整权限校验还需要服务端实现'],
 ['外部系统集成','—','本次节选没有覆盖对外 API 验收']
 ]}/>
 <p>采购公告没有披露使用 RAGFlow。这里用公开实现对照技术需求。该项目不接受联合体投标，具体资格以当期采购文件为准。</p></div>
}
function Reports(){return <><h3>上市公司年度报告摘要　·　单位为人民币元</h3>
 <Table labels={['公司','项目','2025 年','2024 年','同比变化额']} rows={db.reports.flatMap(r=>[0,2].map(i=>[r.name,i?'归母净利润':'营业收入',...r.vals.slice(i,i+2),((+r.vals[i].replaceAll(',',''))-(+r.vals[i+1].replaceAll(',',''))).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})]))}/>
 {db.reports.map(r=><div className="e8-tools" key={r.id}><Ref id={r.id}/><small>第 {r.page} 页</small></div>)}<p>前两列金额来自原表。同比变化额按本期减上期计算。公司整体经营数据不能推算单个合同的毛利。</p></>}
function Art({i,j}){
 const [z,zoom]=state(1),[x,moveX]=state(50),[y,moveY]=state(50),[gray,toggle]=state(false),[grid,lines]=state(false),[other,change]=state(j)
 return <><div className="e8-tools"><label>同步放大　<input aria-label="同步放大" type="range" value={z} min={1} max={4} step={.1} onChange={e=>zoom(+e.target.value)}/>　{z.toFixed(1)}×</label><button aria-pressed={gray} onClick={()=>toggle(!gray)}>灰度</button><button aria-pressed={grid} onClick={()=>lines(!grid)}>构图网格</button><select aria-label="更换对照作品" value={other} onChange={e=>change(+e.target.value)}>{works.map((w,a)=>a!==i?<option value={a} key={a}>{w.name}</option>:null)}</select></div>
 <div className="e8-pair">{[i,other].map(n=>{let w=works[n];return <div key={n}><div className={'e8-work '+(grid?'grid8':'')} onClick={e=>{let b=e.currentTarget.getBoundingClientRect();moveX(100*(e.clientX-b.left)/b.width);moveY(100*(e.clientY-b.top)/b.height);if(z===1)zoom(2)}}>
 <img alt={w.name} src={window.__ART[w.id]} style={{transform:'scale('+z+')',transformOrigin:x+'% '+y+'%',filter:gray?'grayscale(1)':''}}/></div><h3>{w.name}</h3><p>{w.maker}　{w.year}</p><Ref url={'https://www.metmuseum.org/art/collection/search/'+w.id}>大都会艺术博物馆 · {w.id}</Ref></div>})}</div>
 <small>点击一幅作品的局部，两幅图同步定位。灰度和网格只用于对照。</small></>
}
function Lit({i}){
 const w=db.lit[i],[s,set]=state(''),[src,url]=w.src.split('|'),lines=w.lines.filter(l=>l.trim())
 return <div className="e8-lit"><div className="e8-tools"><b>{w.by}　《{w.t}》　{w.y}</b><input type="search" aria-label="在全文中查找" placeholder="在原文中查找" value={s} onChange={e=>set(e.target.value)}/>{i===0&&<button onClick={()=>set(s?'':'十九个钱')}>{s?'回到全文':'查找“十九个钱”'}</button>}<small>{s?'共 '+(lines.join('\n').split(s).length-1)+' 处':''}</small></div>
 <div className="e8-md">{lines.map((l,j)=>!s?<p key={j}>{l}</p>:l.includes(s)?<p key={j}><small>第 {j+1} 段　</small>{l.split(s).map((x,k)=><React.Fragment key={k}>{k>0&&<mark>{s}</mark>}{x}</React.Fragment>)}</p>:null)}</div><Ref url={url}>{src}</Ref>{i>=3&&<small>　按通行本录入，未逐字校勘。</small>}</div>
}
function Compare({go}){
 return <div className="e8-diff"><h3>退款由谁执行？</h3>
 <div className="e8-pair"><div className="e8-panel"><b>作者文档　·　database.md</b><p>{db.compare[0].join('').replaceAll(String.fromCharCode(96),'')}</p><button onClick={()=>go(1)}>完整订单状态图与说明 ›</button></div>
 <div className="e8-panel e8-dark"><b>后台实现　·　AdminOrderService.java</b><pre>{db.compare[1].slice(0,7).map((l,i)=><div key={i} className={i===2?'bright8':''}>{126+i}　{l.slice(8)}</div>)}</pre><button onClick={()=>go(5,128)}>查看第 128 行 ›</button></div></div>
 <p>文档第 295–297 行描述的是手动退款。同一提交的后台方法已调用 wxPayService.refund。下表按实际调用顺序列出相关文件。</p>
 <Table labels={['环节','文件','代码位置']} rows={[[2,116,'小程序申请','orderDetail.js'],[3,835,'校验订单状态','WxOrderService.java'],[4,533,'管理端确认','order.vue'],[5,108,'核对实付金额','AdminOrderService.java'],[5,128,'请求退款','AdminOrderService.java'],[5,144,'更新状态','AdminOrderService.java'],[5,160,'恢复库存','AdminOrderService.java'],[10,4,'商品数量写入','GoodsProductMapper.xml'],[11,27,'单独测试加库存方法','StockTest.java']].map(([n,l,a,f])=>[a,f,<button onClick={()=>go(n,l)}>L{l}　查看 ›</button>])}/>
 <small>微信支付的三个标签来自官方 Go SDK，可与商城的 Java 客户端对照。StockTest 调用了库存方法，未断言库存结果，也未覆盖整笔退款。</small></div>
}
function Code({file,focus=1,loc}){
 const data=file.data,all=useMemo(()=>data.split('\n'),[data]),[q,find]=state(''),[line,at]=state(+loc||focus),[num,set]=state(+loc||focus),box=useRef(null)
 const hits=useMemo(()=>q?all.reduce((o,l,i)=>{if(l.toLowerCase().includes(q.toLowerCase()))o.push(i+1);return o},[]):[],[q,all])
 function go(i){const a=Math.min(all.length,Math.max(1,Math.floor(+i)||1));at(a);set(a);if(box.current){box.current.scrollTop=(a-4)*24;box.current.scrollLeft=0}}
 useLayoutEffect(()=>{go(+loc||focus)},[file.id,loc,focus])
 return <div><div className="e8-tools"><input aria-label="搜索代码" type="search" placeholder="在文件中查找" value={q} onChange={e=>find(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&hits.length)go(hits.find(i=>i>line)||hits[0])}}/>{q&&<><small>{hits.length} 处</small><button disabled={!hits.length} onClick={()=>go(hits.find(i=>i>line)||hits[0])}>下一处</button></>}<form onSubmit={e=>{e.preventDefault();go(num)}}><input type="number" aria-label="代码行号" value={num} onChange={e=>set(e.target.value)}/><button>跳至行</button></form><button onClick={()=>go(focus)}>原定位</button></div>
 <Review8 key={file.id} repo={meta[file.k]} {...{file,line,go,save}}/><div className="e8-code" ref={box} tabIndex={0}><div>{all.map((l,i)=><div key={i} data-row={i+1} className={line===i+1?'now8':q&&l.toLowerCase().includes(q.toLowerCase())?'hit8':''} onClick={()=>{at(i+1);set(i+1)}}><span>{i+1}</span>{l}</div>)}</div></div></div>
}
const keep=(body,title,source)=>saveNote({title,body,source:source||{name:'V-CSDN 课程'}})
function Reader({file,go,loc,tabs}){
 let {mode,k,i,j,ids,focus}=file
 switch(mode){
 case 'code':return <Wait tall key={file.id} deps={[file.id]} ready={()=>pageReady(file.id)} load={()=>loadPage(file.id)}>{()=><Code {...{file:page8(file),focus,loc}}/>}</Wait>
 case 'md':return <Wait tall key={file.id} deps={[file.id]} ready={()=>pageReady(file.id)} load={()=>loadPage(file.id)}>{()=><Read8 file={page8(file)} loc={loc}/>}</Wait>
 case 'sch':return <Schematic/>
 case 'retail':return <Wait tall deps={[]} ready={()=>extraReady('rows')} load={()=>loadExtra('rows')}>{()=><Retail/>}</Wait>
 case 'diff':return <Compare go={go}/>
 case 'pcb':return <Board {...{tabs,go}} seed={loc?.ref}/>
 case 'objects':return <ObjectMap {...{tabs,go,Trace}}/>
 case 'refund':return <Refund {...{go,save,keep}}/>
 case 'encoder':return <Encoder {...{go,tabs}}/>
 case 'connector':return <Connector {...{go,tabs,save,keep}}/>
 case 'evidence':return <Evidence {...{go,save,keep}}/>
 case 'layout':return <Layout {...{save,keep}}/>
 case 'bom':return <Bom/>
 case 'market':return <Procure go={go}/>
 case 'components':let b=db.boms[i];return <><p>CycloneDX {b.version}　·　{b.path}</p><Table labels={['名称','版本','类型','组','包标识符']} rows={b.rows}/></>
 case 'estimate':return <Estimate {...{save,go,keep}}/>
 case 'cost':return <Listing ids={ids}/>
 case 'reports':return <Reports/>
 case 'art':return <Art i={i} j={j}/>
 case 'lit':return <Wait tall deps={[]} ready={()=>extraReady('lit')} load={()=>loadExtra('lit')}>{()=><Lit i={i}/>}</Wait>
 case 'law':return <div className="e8-md"><h3>《中华人民共和国专利法》节选　·　2020 年修正</h3>{db.articles.map(([title,...r],n)=><section key={n}><h4>{title}</h4>{r.map((v,t)=><p key={t}>{v}</p>)}</section>)}<Ref id="hg0"/></div>
 case 'events':return <><h3>芯片供应相关公开记录</h3><Table labels={['日期','对象','公告事项']} rows={[[<Ref id="li0">2025.07.31</Ref>,'NVIDIA H20','中国国家网信办就安全风险约谈英伟达。'],[<Ref id="gd0">2026.01.13</Ref>,'NVIDIA H200、AMD MI325X 等','美国商务部工业与安全局公布对华出口许可申请附条件逐案审查的政策调整。']]}/><p>这里记录公告发布时的事项。具体采购还需核实适用日期、供货渠道和当期规定。</p></>
 }
}

const paths8={
 'hw.28':['hw.29','hw.30','hw.31','biz.8'],'hw.29':['hw.28','hw.30','hw.32'],'hw.30':['hw.28','hw.31','biz.8'],'hw.31':['hw.28','hw.33'],
 'eng.18':['eng.19','eng.17','biz.7'],'biz.7':['research.8','eng.18','biz.9'],'research.8':['research.9','biz.7'],'research.10':['research.9','research.11'],
 'aiapp.16':['mlsys.32','mlsys.33','biz.9'],'aiapp.14':['aiapp.15','aiapp.16'],'llm.37':['llm.38','mlsys.32'],'mlsys.32':['mlsys.33','aiapp.16'],
 'sec.46':['sec.47','sec.48'],'sec.45':['sec.46','aiapp.14'],'art.9':['art.11','art.8'],'art.10':['hw.31','hw.30'],'art.11':['art.9','biz.8']
}
const takeaways={
 hw:'打开资料包中的 KiCad 原理图和 PCB，可以从 S1 的两路信号追到 U2。main.rs 第 202 行配置引脚，第 283 行开始采样。OpenSCAD 中有个未启用的轮廓模块引用了仓库未附带的 micropad-brd.svg。',
 eng:'商城代码按原仓库版本收录。文档里涉及的部署配置需要按自己的环境核对。原仓库资料包只含本组引用的文件。',
 biz:'发票数据来自英国零售商。国内的采购记录、商城代码和键盘用料表分别来自独立项目。',
 research:'样稿与评审表来自 JOSS。开源之夏的资格和时间按收录版本展示。',
 sec:'DSH 审批、CycloneDX 清单与运维采购来自不同项目。清单是公开样本。',
 aiapp:'AgentScope 会话与辩论示例分别带有依赖文件。模型服务的凭证和调用费用由实际使用环境决定。',
 mlsys:'vLLM 按 0.8.5 版收录。计费和供应记录保留当时口径。',
 game:'脚本来自 Godot 官方示例，文档为 4.3 版。包内未收录游戏美术和音频。',
 art:'作品可在站内对读。纸本年代与馆藏号随原件标出。',
 llm:'模型结构和开销来自 MiniMind 作者说明。另附 micrograd 的实现和梯度测试。'
}
function page8(t){return {...pages[t.id],...t}}
function Copy({k}){const r=useReady(()=>notice(k)!=null,()=>loadExtra('notices'),[k]);return <pre>{r.ok?notice(k):r.error||'正在读取许可原文……'}</pre>}
function Origin({file}){
 const m=meta[file.k],[open,see]=state(false);if(!m)return null
 const ver=m.commit?.slice(0,8)||m.ref
 return <div className="e8-origin"><div><b>{m.repo}</b>　<small>{ver}</small>{file.f&&<div className="e8-path">{file.f}{file.end?'　L'+file.focus+'–'+file.end:''}</div>}</div>
 <div className="e8-transfer"><button onClick={()=>download(file.k)}>下载项目资料 · {m.count} 项</button><details onToggle={e=>see(e.currentTarget.open)}><summary>{m.lic} · 出处</summary>{open&&<div><Ref url={m.url}>{m.repo}</Ref><p>按章节节选并重排，部分链接和图片省略。资料包仅含选取的文件，SOURCE.txt 内列出出处和校验值。</p><Copy k={file.k}/></div>}</details></div></div>
}
export function Course8({D,at}){
 const u=units[at],key=at.split('.')[0],chapter=chapters[key],tabs=u.tabs,
 [[n,loc],choose]=state([0,0]),top=useRef(null),file=page8(tabs[n][1])
 const [told,tell]=state('')
 const all=[...new Set(tabs.map(([l,t])=>page8(t).k).filter(Boolean))]
 const extra=labs(at),order=tabs.map((_,i)=>i),pos=n
 const go=(i,l=0)=>{choose([i,l]);if(typeof l!=='string'&&top.current?.getBoundingClientRect().top<30)top.current.scrollIntoView({block:'start'})}
 useEffect(()=>{try{let jump=JSON.parse(sessionStorage.getItem('vc8jump'));if(jump?.at===at&&tabs[jump.n]){sessionStorage.removeItem('vc8jump');tell(jump.msg||'');go(jump.n,jump.loc)}}catch{}},[at])
 const next=(paths8[at]||chapter.units.filter(t=>t!==at)).slice(0,4)
 return <section className="e8" ref={top}>
 <Trail8 at={at} go={go} extra={extra}/><div className="e8-tabs">{order.map(i=><button key={i} className={tabs[i][1].lab?'lab9':''} aria-pressed={i===n} onClick={()=>go(i)}>{tabs[i][0]}</button>)}</div>
 <Finder at={at} go={go} tabs={tabs} here={n}/>
 {told&&<p className="warn9" role="status">{told}<button onClick={()=>tell('')}>知道了</button></p>}
 <Origin file={file} key={'o'+n}/>
 <div className="e8-core" key={n+'-'+(typeof loc==='object'?JSON.stringify(loc):loc)}><Reader {...{file,go,loc,tabs}}/></div>
 <div className="e8-nav"><button disabled={pos<=0} onClick={()=>go(order[pos-1])}>‹ {tabs[order[pos-1]]?.[0]||'上一项'}</button><small>{pos+1} / {tabs.length}</small><button disabled={pos===tabs.length-1} onClick={()=>go(order[pos+1])}>{tabs[order[pos+1]]?.[0]||'下一项'} ›</button></div>
 <div className="e8-tools guide9"><small>本课查阅顺序、文件位置与来源</small>{db.projectGuides?.[at]?<button onClick={()=>save(at+'.md',db.projectGuides[at])}>下载课内索引</button>:<a className="e8-ref" download={at+'.md'} href={webUrl('ai/projects/'+at+'.md')}>下载课内索引</a>}</div>
 <Project8 key={at} at={at} n={n} save={save} go={go} keep={keep}/>
 {!!all.length&&<details className="e8-packs"><summary>本课文件与使用说明　·　{all.length} 个来源</summary><p>{at==='art.10'?takeaways.hw:takeaways[key]}</p>{all.map(k=><div className="e8-tools" key={k}><b>{meta[k].repo}</b><small>{meta[k].lic}</small><button onClick={()=>download(k)}>下载 {meta[k].count} 项</button></div>)}</details>}
 <div className="e8-more">{next.map(t=><D key={t} to={'/l/'+t}>{units[t].title} ›</D>)}</div>
 </section>
}
function thumb(k){
 if(k==='hw.28')return <div className="e8-cover pcb8"><Trace/></div>
 if(k==='art.11')return <div className="e8-cover"><img alt="" src={window.__ART[works[2].id]}/></div>
 if(k==='biz.7'){
 const sums=Object.values(db.retail.tab).map(x=>x[1]+x[2]),m=Math.max(...sums)
 return <div className="e8-cover cash8"><span>Online Retail　·　GBP</span><svg viewBox="0 0 310 90" preserveAspectRatio="none">{sums.map((v,j)=><line key={j} x1={j} y1={80} x2={j} y2={80-v*90/m} stroke={v<0?'#fa8863':'#52e4c8'} strokeWidth="1.1"/>)}</svg></div>
 }
 return <div className="e8-cover diagram8"><img src={db.covers[k==='eng.18'?'eng.18':'llm.37']} alt="" loading="lazy"/></div>
}
export function Start8({D}){
 const [filter,set]=state(''),[q,find]=state('')
 const query=q.toLowerCase().trim(), hits={},deep=query.length>1,text=useReady(()=>!deep||codeReady(),loadCode,[deep])
 const list=Object.entries(units).filter(([i,u])=>{
  if(filter&&i.split('.')[0]!==filter)return false
  if(!query||u.title.toLowerCase().includes(query))return true
  for(let n=0;n<u.tabs.length;n++){
   const [label,tab]=u.tabs[n],f=page8(tab)
   const title=f.headings?.find(h=>h.toLowerCase().includes(query))
   const pos=query.length>1&&f.mode==='code'&&f.data?f.data.toLowerCase().indexOf(query):-1
   if(!title&&pos<0&&![label,f.f,meta[f.k]?.repo].join(' ').toLowerCase().includes(query))continue
   const loc=title||(pos>=0?f.data.slice(0,pos).split('\n').length:0)
   hits[i]={at:i,n,loc,caption:[label,f.f?.split('/').pop(),title||(loc?'L'+loc:'')].filter(Boolean).join(' · ')}
   return true
  }return false
 })
 function traceHit(e){const key=e.target.closest('a')?.querySelector('[data-course81]')?.dataset.course81
 if(key&&hits[key])try{sessionStorage.setItem('vc8jump',JSON.stringify(hits[key]))}catch{}}

 return <section className="rv7 rv7-home e8-start">
 <div className="rv7-head"><h2>项目与原著</h2><input type="search" placeholder="查课程、文件、函数名或术语" aria-label="查课内文件" value={q} onChange={e=>find(e.target.value)}/></div>
 <div className="e8-filter"><button aria-pressed={!filter} onClick={()=>set('')}>精选</button>{Object.values(chapters).map(c=><button key={c.key} aria-pressed={c.key===filter} onClick={()=>set(c.key)}>{({hw:'硬件',research:'科研',eng:'软件工程',biz:'商业',sec:'安全',llm:'大模型',aiapp:'智能体与 RAG',mlsys:'AI Infra',game:'游戏',art:'文学艺术'})[c.key]}</button>)}</div>
 {filter||q?<div className="e8-results" onClickCapture={traceHit}>{list.length?list.map(([i,u])=><D key={i} to={'/l/'+i}><b data-course81={i}>{u.title}</b><small>{hits[i]?.caption||u.tabs.map(t=>t[0]).join('　/　')}</small></D>):<p>{text.ok?'没有对应课程。':text.error?'文件内容没有读取到，只查了课程和文件名。':'正在读取文件内容……'}</p>}</div>:<div className="e8-grid">
 {[['hw.28','Micropad','STM32 键盘电路'],['eng.18','litemall','商城的退款流程'],['biz.7','UCI · 541,909 行','英国网店销售账本'],['llm.37','MiniMind','大模型架构与实现'],['art.11','大都会艺术博物馆','商业海报原作对照']].map(([i,src,t])=><D to={'/l/'+i} key={i}>{thumb(i)}<small>{src}</small><b>{t}</b></D>)}
 </div>}
 <div className="e8-foot"><D to="/l/aiapp.16">知识库采购与实现</D><D to="/l/research.10">JOSS 软件论文与评审表</D><D to="/l/biz.10">开源之夏申请材料</D><D to="/sources">全部 38 课 ›</D></div></section>
}
export function Menu8({D,id}){
 const arr=id&&chapters[id]?[chapters[id]]:Object.values(chapters)
 return <div className="e8-menu">{arr.map(g=><div key={g.key}><h3>{g.track}</h3>{g.units.map(at=><D key={at} to={'/l/'+at}><b>{units[at].title}</b><small>{units[at].tabs.filter(t=>!t[1].lab).map(t=>t[0]).slice(0,5).join('　·　')}</small></D>)}</div>)}</div>
}
