import {useDraft} from './store.js'
const React=window.React,{useState,useMemo}=React
const splitLines=text=>text.replace(/\r\n?/g,'\n').split('\n')
function compare(oldText,newText){
 if(oldText===newText)return {plus:0,minus:0,hunks:[]}
 const a=splitLines(oldText),b=splitLines(newText)
 let offset=0,n=a.length,m=b.length
 while(offset<n&&offset<m&&a[offset]===b[offset])offset++
 while(n>offset&&m>offset&&a[n-1]===b[m-1]){n--;m--}
 const N=n-offset,M=m-offset
 if(N+M>11000||N*M>14000000)return {large:true}
 const size=M+1,table=new Uint16Array((N+1)*size)
 for(let i=N-1;i>=0;i--)for(let j=M-1;j>=0;j--){
  const p=i*size+j
  table[p]=a[offset+i]===b[offset+j]?1+table[p+size+1]:Math.max(table[p+1],table[p+size])
 }
 const z=[];let i=0,j=0,plus=0,minus=0
 for(let k=Math.max(offset-2,0);k<offset;k++)z.push([' ',k+1,k+1,a[k]])
 while(i<N||j<M){
  const u=offset+i,v=offset+j,p=i*size+j
  if(i<N&&j<M&&a[u]===b[v]){z.push([' ',u+1,v+1,a[u]]);i++;j++}
  else if(i<N&&(j===M||table[p+size]>=table[p+1])){z.push(['−',u+1,'',a[u]]);i++;minus++}
  else{z.push(['+','',v+1,b[v]]);j++;plus++}
 }
 for(let k=0;k<2&&n+k<a.length;k++)z.push([' ',n+k+1,m+k+1,a[n+k]])
 const hunks=[];let end=-1
 for(let k=0;k<z.length;k++){
  if(z[k][0]===' ')continue
  const start=Math.max(0,k-2),next=Math.min(k+3,z.length)
  if(start>end)hunks.push(z.slice(start,next))
  else hunks.at(-1).push(...z.slice(end,next))
  end=next
 }
 return {hunks,plus,minus}
}
export function Review8({file,repo,line,go,save}){
 const d=useDraft(repo,file),[message,alert]=useState(''),[review,show]=useState(false),[open,toggle]=useState(false)
 const source=d.text??file.data,edited=d.text!=null&&d.text!==file.data
 const diff=useMemo(()=>review&&edited?compare(file.data,source):null,[file.data,source,review,edited])
 const name=file.f.split('/').pop()
 function edit(t){d.write(t);alert('')}
 async function importFile(e){
  const f=e.target.files?.[0];if(!f)return
  e.target.value=''
  if(f.size>1000000){alert('请选取小于 1 MB 的文本源码文件。');return}
  try{
   const s=await f.text()
   if(s.includes('\0')||s.includes('\uFFFD')){alert('请使用 UTF-8 文本。');return}
   edit(s);show(true)
  }catch{alert('文件无法读取。')}
 }
 return <details className="e8-review" onToggle={e=>toggle(e.currentTarget.open)}>
 <summary>修改与对比　·　{ name }{edited?'　· 有本地修改':''}</summary>
 <p>直接在下方修改副本，或选择本机同一文件的另一版本。修改自动保存在当前浏览器，刷新后还在；备份在「工具 › 学习记录」导出。</p>
 {d.changed&&<p className="warn9">这份修改稿是对着旧内容写的，原件后来有更新。对比结果会包含两边的差异。</p>}
 {d.stale.map(x=><p className="warn9" key={x.id}>还有一份基于 {String(x.version).slice(0,8)||'旧版本'} 的修改稿。<button onClick={()=>save(name,x.text)}>下载它</button></p>)}
 <div className="e8-tools">
 <label className="e8-upload">选择本机文件<input aria-label="选择对比文件" type="file" onChange={importFile}/></label>
 <button aria-pressed={review} onClick={()=>show(!review)}>{review?'继续编辑':'对比原文件'}</button>
 {edited&&<button onClick={()=>save(name,source)}>下载修改版</button>}
 {edited&&<button onClick={()=>{d.reset();show(false)}}>恢复原版</button>}
 {d.undoable&&<button onClick={d.undo}>找回刚才的修改</button>}
 <small role="status">{message||d.msg}</small></div>
 {open&&!review&&<textarea className="e8-draft" aria-label="修改副本" spellCheck={false} wrap="off" value={source} onChange={e=>edit(e.target.value)} ref={el=>{if(el&&!el.dataset.init){el.scrollTop=Math.max(0,(line-3)*22);el.dataset.init=1}}}/>}
 {review&&!edited&&<p>内容相同。对比时统一换行格式。</p>}
 {diff&&(diff.large?<p>两个版本差异过大。请选取相同模块的文件。</p>:!diff.hunks.length?<p>内容相同。对比时统一换行格式。</p>:<><div className="e8-tools"><b>新增 {diff.plus} 行　删除 {diff.minus} 行</b><small>左列为原行号，右列为新行号。仅比较文本，未运行程序。</small></div>
 <div className="e8-diffcode">{diff.hunks.map((block,j)=><div key={j}>{block.map(([op,a,b,l],i)=><div className={op==='+'?'insert8':op==='−'?'remove8':''} key={i}><button disabled={!a} onClick={()=>go(a)}>{a}</button><span>{b}</span>{op}　{l}</div>)}</div>)}</div></>)}
 </details>
}
