import {db,loadPage,pageReady} from './data.js'
import {tabKey,findTab} from './extra.js'
import {routes} from './route8.js'
const React=window.React,{useState,useRef,useLayoutEffect}=React
export function Read8({file,loc}){
 const root=useRef(null),[q,find]=useState(loc?.find||''),[num,set]=useState(-1),[total,count]=useState(0),[position,move]=useState('')
 const heads=file.headings||[]
 function jump(i){
  let el=root.current?.querySelectorAll('h1,h2,h3,h4,h5')[i]
  if(el){move(String(i));el.scrollIntoView({block:'start'});el.classList.add('target8');setTimeout(()=>el.classList.remove('target8'),2400)}
 }

 useLayoutEffect(()=>{
  const box=root.current
  box.innerHTML=file.data
  const s=q.trim();if(!s){count(0);set(-1);return}
  const nodes=[],walker=document.createTreeWalker(box,NodeFilter.SHOW_TEXT)
  while(walker.nextNode())nodes.push(walker.currentNode)
  let n=0
  for(const node of nodes){
   const text=node.nodeValue,fragment=document.createDocumentFragment()
   let i=0,j;const low=text.toLowerCase()
   if(!low.includes(s.toLowerCase()))continue
   while((j=low.indexOf(s.toLowerCase(),i))>=0&&n<1200){
    fragment.append(text.slice(i,j));let m=document.createElement('mark');m.textContent=text.slice(j,j+s.length);fragment.append(m);i=j+s.length;n++
   }
   fragment.append(text.slice(i));node.replaceWith(fragment)
  }
  set(-1);count(n)
 },[q,file.data])
 useLayoutEffect(()=>{if(typeof loc==='string')jump(heads.indexOf(loc));if(loc?.find){const m=root.current.querySelectorAll('mark')[0];if(m){set(0);m.scrollIntoView({block:'center'})}}},[file,loc])
 function next(){if(total){let idx=(num+1)%total;set(idx);root.current.querySelectorAll('mark')[idx]?.scrollIntoView({block:'center'})}}
 return <><div className="e8-tools toc8">
 {heads.length>1&&<select aria-label="原文章节" value={position} onChange={e=>jump(+e.target.value)}><option value="" disabled>原文目录 · {heads.length} 节</option>{heads.map((s,i)=><option key={i} value={i}>{s}</option>)}</select>}
 <input type="search" placeholder="在原文中查找" aria-label="搜索原文" value={q} onChange={e=>find(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')next()}}/>
 {!!q&&<><small>{num>=0?num+1+' / ':''}{total}{total===1200?'+':''} 处</small><button onClick={next} disabled={!total}>下一处</button></>}
 <button onClick={()=>root.current.closest(".e8").scrollIntoView({block:"start"})}>回到课首 ↑</button></div><div className="e8-md" ref={root}/></>
}
const filesOf={
 research:['研究记录','文献或数据版本','复现条件与结果','当前证据还不足以支持哪些结论'],
 hw:['硬件改版说明','手头已有的板卡与器件','需修改的位号、接口和机械尺寸','上电前检查及实测结果'],
 eng:['变更说明','受影响的业务和订单状态','需要同步修改的代码与文档','回归结果与回滚条件'],
 biz:['项目报价底稿','客户交付范围与不包含的内容','单价依据、工时与成本','验收方式与结算条件'],
 sec:['维护记录','授权范围与资产版本','需要审批的变更及负责人','验证结果与恢复措施'],
 llm:['训练记录','数据集、模型版本与硬件','本次修改的参数','基线与本次评测结果'],
 aiapp:['知识库与智能体设计','用户可以查阅的数据范围','每个组件的输入、输出和审批点','答错、越权或未命中时的处理'],
 mlsys:['推理评测报告','硬件配置、服务版本与并发数','首字延迟、吞吐与失败请求','单位成本和扩容依据'],
 game:['版本更新记录','玩家能观察到的变化','涉及的场景、脚本和素材','试玩反馈和已知问题'],
 art:['作品说明','受众与展现媒介','引用的作品、段落或构图细节','与初稿相比保留或删改了什么']
}
export function Project8({at,n,save,go,keep}){
 const key=at==='art.10'?'hw':at.split('.')[0],model=filesOf[key],id='vcsdn8:project:'+key
 const [data,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(id))||{}}catch{return {}}}),[msg,note]=useState('')
 const u=db.units[at],tab=u.tabs[n],file={...db.pages[tab[1].id],...tab[1]},repo=db.meta[file.k]
 function change(name,val){const d={...data,[name]:val};set(d);try{localStorage.setItem(id,JSON.stringify(d));note('已保存到当前浏览器')}catch{note('当前浏览器不能保存。请直接导出。')}}
 function record(){
 const row=document.querySelector('.e8-code .now8'),label=row?.getAttribute('data-row')
 const sec=document.querySelector('.e8 .toc8 select')?.selectedOptions[0]?.text
 const extra=sec&&!sec.startsWith('原文目录')?' · '+sec:''
 const item=[u.title,tab[0],repo?.repo,file.f,label?'L'+label:'',repo?.commit?.slice(0,8)||repo?.ref].filter(Boolean).join(' / ')+extra
 const url=repo&&repo.commit&&file.f?'https://github.com/'+repo.repo+'/blob/'+repo.commit+'/'+file.f+(label?'#L'+label:''):repo?.url
 const line=item+(url?'  '+url:'')+'  #l-'+at
 if((data.refs||[]).some(v=>(v.line||v)===line)){note('已在本项目的引用记录中');return}
 // 记页签标识、版本和这一行的原文，不再依赖页签顺序
 change('refs',[...(data.refs||[]),{at,tab:tabKey(tab),version:repo?.commit||repo?.ref||'',text:row?(db.pages[tab[1].id]?.data||'').split('\n')[label-1]?.trim():'',loc:label?+label:extra?sec:0,line,item}])
 }
 async function back(x){
 if(!x.at||!db.units[x.at]){note('引用的课程已不存在，原始链接仍在导出的文件里');return}
 const n=findTab(db.units[x.at],x);if(n<0){note('这处引用的页签已经移除，可用导出文件里的原始链接查看');return}
 let msg='';const t=db.units[x.at].tabs[n][1],p=db.pages[t.id],now=db.meta[p?.k]?.commit||db.meta[p?.k]?.ref||'';let loc=x.loc
 if(typeof loc==='number'&&loc&&x.text&&t.id){
  try{await loadPage(t.id)}catch{}
  if(pageReady(t.id)){
   const L=p.data.split('\n')
   const matches=l=>l?.trim()===x.text||(x.text.length===200&&l?.trim().startsWith(x.text))
   if(!matches(L[loc-1])){let best=0;L.forEach((l,i)=>{if(matches(l)&&(!best||Math.abs(i+1-loc)<Math.abs(best-loc)))best=i+1})
    msg=(best?'原件有更新：这行原来在第 '+loc+' 行，现在在第 '+best+' 行':'原件有更新，没有找到当时引用的内容，已打开原行号附近');if(best)loc=best}
   else if(x.version&&now&&x.version!==now)msg=('原件版本由 '+x.version.slice(0,8)+' 变为 '+now.slice(0,8)+'，这一行内容没有变')
  }
 }
 if(at===x.at){note(msg);go(n,loc);return}
 try{sessionStorage.setItem('vc8jump',JSON.stringify({at:x.at,n,loc,msg}))}catch{}
 location.hash='l-'+x.at
 }
 const exp=()=>save((data.name||model[0]).replace(/[^\w\u4e00-\u9fff-]/g,'_')+'.md','# '+(data.name||model[0])+'\n\n'+model.slice(1).map((s,i)=>'## '+s+'\n\n'+(data[i]||'')+'\n\n').join('')+'## 参考位置\n\n'+(data.refs||[]).map(s=>'- '+(s.line||s)).join('\n'))
 return <details className="e8-notes"><summary>我的项目 · {model[0]}</summary><div className="e8-tools"><input aria-label="项目名" value={data.name||''} placeholder="项目名称" onChange={e=>change('name',e.target.value)}/><button onClick={record}>引用当前文件或位置</button><button onClick={exp}>导出 Markdown</button>{keep&&<button onClick={()=>keep('# '+(data.name||model[0])+'\n\n'+model.slice(1).map((s,i)=>'## '+s+'\n\n'+(data[i]||'')+'\n\n').join('')+'## 参考位置\n\n'+(data.refs||[]).map(s=>'- '+(s.line||s)).join('\n'),data.name||model[0]).then(()=>note('已存入本机私人知识库'),()=>note('没有保存成功'))}>存入私人知识库</button>}<small role="status">{msg||'同一方向各课共用这份记录，保存在当前浏览器。'}</small></div>
 {model.slice(1).map((s,i)=><label key={s}>{s}<textarea rows={3} value={data[i]||''} onChange={e=>change(i,e.target.value)}/></label>)}
 {(data.refs||[]).map((x,i)=><p key={i}>{x.item?<button onClick={()=>back(x)}>{x.item} ›</button>:x}<button onClick={()=>change('refs',data.refs.filter((_,j)=>i!==j))}>移除引用</button></p>)}</details>
}
export function Trail8({at,go,extra=[]}){
 const path=routes[at];if(!path)return null
 return <div className="e8-trail"><b>{path[0]}</b><div>{extra.map(([title,n])=><button key={'x'+n} className="try9" onClick={()=>go(n)}>{title}</button>)}{path.slice(1).map(([title,n,loc],i)=><button key={i} onClick={()=>go(n,loc)}>{title}</button>)}</div></div>
}
