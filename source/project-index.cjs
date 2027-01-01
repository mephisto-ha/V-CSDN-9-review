// Only ship references to material already available to every reader.
const { routes } = require('./route8.js')
const { cards } = require('./sources7.json')
module.exports = function projectIndex(inside, site, at, hash) {
  const unit = inside.units[at], [question,...steps] = routes[at]
  const lines = ['# '+unit.title,'',question,'','[打开课程]('+site+'#l-'+at+')','', '## 查阅顺序','']
  for (const [name,n,loc] of steps) {
    const [label,tab]=unit.tabs[n], page=inside.pages[tab.id], line=Number.isInteger(loc)?loc:0
    let where = label+(loc ? ' · '+(line?'L'+line:loc) : '')
    if (page && line && page.mode==='code') {
      const row=page.data.split('\n')[line-1]
      if (row===undefined) throw Error(at+' / '+name+' line '+line)
      if (row.trim()) where += ' — <code>'+row.trim().slice(0,180).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</code>'
    }
    lines.push('- **'+name+'**　'+where)
  }
  lines.push('','## 课内文件和对照材料','','同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。','')
  for (const [label,t] of unit.tabs) {
    const page=inside.pages[t.id], repo=inside.meta[page?.k||t.k]
    let item='- '+label
    if(t.mode==='art') for (const n of [t.i,t.j]) {
      const w=require('./readings.js').works[n]
      item+='\n  - '+w.maker+'《'+w.name+'》 · '+w.year+' · [馆藏记录](https://www.metmuseum.org/art/collection/search/'+w.id+') · [课内图像]('+site+'assets/art/'+w.id+'.jpg)\n    '+w.alt
    }
    if(t.mode==='lit'){
      const w=inside.lit[t.i], [src,link]=w.src.split('|')
      item+=' · '+w.by+' · ['+src+']('+link+')'
    }
    if(t.mode==='reports') for (const r of inside.reports) item+='\n  - ['+r.name+']('+cards[r.id].url+') · 第 '+r.page+' 页'
    if(page){
      const href=repo?.commit ? 'https://github.com/'+repo.repo+'/blob/'+repo.commit+'/'+page.f.split('/').map(encodeURIComponent).join('/')+(t.focus&&page.mode==='code'?'#L'+t.focus:'') : repo?.url
      item+=' · '+(href?'['+page.f+']('+href+')':page.f)+' · [站内文件数据]('+site+'web/data/p/'+hash(t.id)+'.json)'
    }
    if(repo) item+=' · ['+repo.repo+']('+repo.url+') '+(repo.commit||repo.ref||'').slice(0,10)+' · '+repo.lic
    for (const id of t.ids||[]) {
      const c=cards[id]
      if(c) item+='\n  - ['+c.name+']('+c.url+')'+(c.basis?' · '+c.basis:'')+(c.notice?' · '+c.notice:'')
    }
    lines.push(item)
  }
  return {text:lines.join('\n')+'\n',question}
}