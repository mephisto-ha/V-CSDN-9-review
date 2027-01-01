const React=window.React
const storageKey='vcsdn9:estimate:biz.8'
const initial={title:'',scope:'',accept:'',exclude:'',rate:'',cost:'',quote:'',hours:['','','',''],days:''}
const phases=['需求核对','设计与实现','联调与验收','部署与售后']
const yuan=n=>'¥'+(n/100).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2})
function read(){
 try{const x=JSON.parse(localStorage.getItem(storageKey));if(Array.isArray(x?.hours)&&x.hours.length===4&&x.hours.every(t=>typeof t==='string')&&Object.keys(initial).every(k=>k==='hours'||x[k]===undefined||typeof x[k]==='string'))return {...initial,...x}}catch{}
 return initial
}
function amount(v){
 return /^\d{1,7}(\.\d{1,2})?$/.test(v)?Math.round(Number(v)*100):null
}
export function Estimate({go,save,keep}){
 const [d,set]=React.useState(read),[msg,status]=React.useState('')
 function edit(k,v){const next={...d,[k]:v};set(next)
  try{localStorage.setItem(storageKey,JSON.stringify(next));status('底稿已存到本机')}catch{status('浏览器未能保存，请下载底稿。')}
 }
 const q=amount(d.quote),c=amount(d.cost),rate=amount(d.rate),hours=d.hours.map(amount)
 const ok=hours.every(h=>h!==null&&h<=1000000)&&rate>0&&c!==null
 const time=hours.reduce((s,h)=>s+(h||0),0),labor=Math.round(time*rate/100),total=labor+c
 const margin=q-total,available=q===null||q<c?0:Math.floor((q-c)*100/rate)/100
 const warn=!ok?'请填写小时单价、四项工时和其他成本。无费用填 0，金额和工时最多两位小数，单项工时不超过 10000 小时。':time===0?'请至少计入一项工时。':d.quote&&q===null?'请检查预算金额。':''
 const field=(k,t,hint,num=false)=><label>{t}<input value={d[k]} inputMode={num?'decimal':'text'} placeholder={hint} onChange={e=>edit(k,e.target.value)}/></label>
 function draft(){return ['# '+(d.title.trim()||'项目报价底稿'),'交付范围　'+(d.scope||'待确认'),'验收依据　'+(d.accept||'待确认'),'不包含　'+(d.exclude||'待确认'),'工期与售后　'+(d.days||'待确认'),'## 工时与成本（人民币）',...phases.map((p,i)=>'- '+p+'　'+hours[i]/100+' 小时'),'合计 '+time/100+' 小时 × '+yuan(rate)+'/小时 = '+yuan(labor),'其他直接成本　'+yuan(c),'预计总成本　'+yuan(total),q===null?'客户预算待确认':'客户预算 '+yuan(q)+'，预算减预计成本 '+yuan(margin),'数字来自个人填写。差额未扣除未计入的税费、平台费用及返工成本。','核对材料　V-CSDN 课程 biz.8 · 公开价格、原始用料表、商城功能范围'].join('\n\n')}
 return <section className="quote9">
  <div className="e8-tools"><b>项目报价底稿</b><button onClick={()=>go(0)}>对照公开价格</button><button onClick={()=>go(1)}>核对用料</button><button onClick={()=>go(2)}>核对商城范围</button></div>
  <p>公开报价的范围各不相同。请用自己的工时和成本估算，客户预算可以暂时留空。</p>
  <div className="q9grid">{field('title','项目名称','项目或版本')}{field('scope','交付范围','具体页面、接口或制造文件')}{field('accept','验收依据','客户如何确认结果')}{field('exclude','不包含','第三方服务、额外修改等')}{field('days','工期与售后','交付时间和维护期限')}{field('rate','人工单价（元/小时）','按实际成本填写',true)}</div>
  <div className="q9grid">{phases.map((p,i)=><label key={p}>{p}（小时）<input inputMode="decimal" placeholder="未计入请填 0" value={d.hours[i]} onChange={e=>edit('hours',d.hours.map((s,j)=>j===i?e.target.value:s))}/></label>)}
  {field('cost','其他直接成本（元）','物料、云资源、外包等',true)}{field('quote','客户预算（元）','选填',true)}</div>
  <div className="e8-panel" aria-live="polite">{warn||<><b>预计总成本 {yuan(total)}</b><p>{time/100} 小时 × {yuan(rate)} / 小时，另计直接成本 {yuan(c)}。</p>
   {q!==null&&<p>{margin<0?'预算缺口 '+yuan(-margin):'预算余额 '+yuan(margin)}。{q<c?'预算还不足以支付直接成本。':'按现有单价和直接成本，预算最多能覆盖 '+available+' 小时。'} 未计入的税费、平台费用和返工还需另核。</p>}</>}</div>
  <div className="e8-tools"><button disabled={!!warn} className="go9" onClick={()=>save('项目报价底稿.md',draft())}>下载报价底稿</button><button disabled={!!warn} onClick={()=>keep(draft(),d.title.trim()||'项目报价底稿').then(()=>status('已存入本机私人知识库'),()=>status('保存失败，请下载底稿。'))}>存入私人知识库</button><small role="status">{msg}</small></div>
 </section>
}