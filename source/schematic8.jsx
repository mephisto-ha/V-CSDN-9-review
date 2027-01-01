import {db} from './data.js'
const React=window.React,{useState}=React
const {symbols,wires,labels,joints,nc,cache}=db.schematic
const view={
 '整张电路图':'220 820 11220 5650','旋转编码器':'7720 3810 2550 2190','STM32':'4000 2650 4350 2910','供电':'780 1170 3450 2010','USB-C':'295 2700 3560 2500','LED':'4560 940 2200 1610','APA102':'8100 2330 3380 2030'
}
function Symbol8({s}){
 const {x,y,ref,name,fields,matrix:[a,b,c,d]}=s,lib=cache[name]
 const pt=(u,v)=>[x+a*u+b*v,y+c*u+d*v]
 const color='#93363d'
 return <g><title>{ref+'　'+name}</title>
 {lib.lines.map(([type,...r],index)=>{
 const [u,v,w,h]=r.map(Number),fill=r.at(-1)==='f'?'#fff4c2':r.at(-1)==='F'?color:'none'
 let p=pt(u,v),q=pt(w,h)
 if(type==='S')return <rect key={index} x={Math.min(p[0],q[0])} y={Math.min(p[1],q[1])} width={Math.abs(q[0]-p[0])} height={Math.abs(q[1]-p[1])} fill={fill} strokeWidth={+r[6]||6}/>
 if(type==='C')return <circle key={index} cx={p[0]} cy={p[1]} r={w} fill={fill} strokeWidth={+r[5]||6}/>
 if(type==='P')return <polyline key={index} points={Array.from({length:u},(_,i)=>pt(+r[4+i*2],+r[5+i*2]).join(',')).join(' ')} strokeWidth={h||6} fill={fill}/>
 if(type==='A'){
 const [sx,sy,ex,ey]=r.slice(-4).map(Number),start=pt(sx,sy),end=pt(ex,ey)
 return <path key={index} d={'M'+start.join(' ')+' A'+w+' '+w+' 0 0 '+(+r[4]>h?0:1)+' '+end.join(' ')} strokeWidth={+r[7]||6} fill={r[8]==='F'?color:'none'}/>
 }
 if(type==='X'){
 if(r[11]==='N'||+r[4]===0)return null
 const [pn,num,px,py,len,dir]=r,[dx,dy]=({L:[-1,0],R:[1,0],U:[0,1],D:[0,-1]})[dir]
 const [x0,y0]=pt(+px,+py),[x1,y1]=pt(+px+len*dx,+py+len*dy)
 const hor=x1!==x0,sign=hor?Math.sign(x1-x0):Math.sign(y1-y0)
 const rotate=hor?undefined:'rotate(-90 '+x1+' '+y1+')',place=hor?sign:-sign
 return <g key={index}><line x1={x0} y1={y0} x2={x1} y2={y1}/><g transform={rotate} stroke="none" fontSize="43">
 {lib.numbers&&<text x={x1-place*len/2} y={y1-10} textAnchor="middle" fill={color}>{num}</text>}
 {lib.names&&pn!=='~'&&<text x={x1+place*18} y={y1+14} textAnchor={place>0?'start':'end'} fill="#155d69">{pn}</text>}</g></g>
 }
 return null
 })}
 {fields.map(([t,fx,fy,n,orient,align],i)=>{const [px,py]=pt(fx-x,fy-y), vertical=a===0?!orient:orient;let u=px,v=py;if(ref==='S1'){u=8615;v=i?4585:4470;align='C'}return <text key={i} x={u} y={v} textAnchor={({C:'middle',R:'end',L:'start'})[align]} dominantBaseline="middle" stroke="none" fill={i?'#1b695e':'#982d36'} fontSize={n} transform={vertical&&ref!=='S1'?'rotate(-90 '+u+' '+v+')':undefined}>{t}</text>})}</g>
}
export function Sketch({box,mark=[]}){
 return <svg className="sk9" viewBox={box} aria-label="电路图局部"><g stroke="#24765d" strokeWidth="6">{wires.map(([x,y,u,v],i)=><line key={i} x1={x} y1={y} x2={u} y2={v}/>)}{joints.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="17" fill="#24765d"/>)}</g>
 <g fill="none" stroke="#93363d" strokeWidth="6" fontFamily="Consolas,monospace">{symbols.map((s,i)=><Symbol8 key={i} s={s}/>)}</g>
 {labels.map(([x,y,a,t],i)=><g key={i}>{mark.includes(t)&&<circle cx={x} cy={y} r="150" fill="#ffd84d" fillOpacity=".35" stroke="#d43d1a" strokeWidth="12"/>}<text x={x} y={y-10} transform={a%2?'rotate(-90 '+x+' '+y+')':undefined} textAnchor={a>1?'end':'start'} fontFamily="Consolas,monospace" fontSize="58" fontWeight={mark.includes(t)?700:400} fill={mark.includes(t)?'#d43d1a':'#233c90'}>{t}</text></g>)}</svg>
}
export function Schematic(){
 const [region,select]=useState('旋转编码器')
 return <div><div className="e8-pins">{Object.keys(view).map(t=><button key={t} aria-pressed={region===t} onClick={()=>select(t)}>{t}</button>)}</div>
 <div className="e8-schema"><svg width="100%" viewBox={view[region]} aria-label="KiCad 电路图" style={{display:'block',background:'#fffef9'}}>
 <defs><clipPath id="scope-eight"><rect x="7700" y="3810" width="2530" height="2220"/></clipPath></defs><g clipPath={region==="旋转编码器"?"url(#scope-eight)":undefined}><g stroke="#24765d" strokeWidth="6">{wires.map(([x,y,u,v],i)=><line key={i} x1={x} y1={y} x2={u} y2={v}/>)}{joints.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="17" fill="#24765d"/>)}</g>
 <g fill="none" stroke="#93363d" strokeWidth="6" fontFamily="Consolas,monospace" strokeLinecap="round" strokeLinejoin="round">{symbols.filter(s=>region!=='旋转编码器'||s.y>=4090&&s.x>=7950).map(s=><Symbol8 key={s.ref} s={s}/>)}</g>
 {labels.map(([x,y,a,t],i)=><text key={i} x={x} y={y-10} transform={a%2?'rotate(-90 '+x+' '+y+')':undefined} textAnchor={a>1?'end':'start'} fontFamily="Consolas,monospace" fontSize="53" fill="#233c90">{t}</text>)}
 {nc.map(([x,y],i)=><path key={i} d={'M'+(x-19)+' '+(y-19)+'l38 38m-38 0l38 -38'} stroke="#5161ab" strokeWidth="6"/>)}
 </g></svg></div><small>micropad.sch · micropad-cache.lib　按原文件重绘 53 个符号和 93 段连线。小屏可横向查看，完整尺寸及符号以 KiCad 文件为准。</small></div>
}
