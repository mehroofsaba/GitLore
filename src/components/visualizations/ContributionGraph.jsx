import * as d3 from 'd3'
export function ContributionGraph({items}){
 const m=d3.rollups(items,v=>[v.filter(i=>!i.pull_request).length,v.filter(i=>i.pull_request).length],i=>i.created_at.slice(0,7)).sort()
 if(m.length<2)return <p>The sample covers under two months, too little for a trend. {items.filter(i=>i.pull_request).length} pull requests and {items.filter(i=>!i.pull_request).length} issues sampled.</p>
 const x=d3.scalePoint(m.map(d=>d[0]),[30,490]),y=d3.scaleLinear([0,d3.max(m,d=>Math.max(...d[1]))],[140,10]),c=['var(--bad)','var(--ok)']
 return <><svg viewBox="0 0 500 170" role="img" aria-label={m.map(([k,[i,p]])=>`${k}: ${i} issues, ${p} pull requests`).join('; ')}>
 {c.map((col,n)=><path key={col} fill="none" stroke={col} strokeWidth="2" d={d3.line(d=>x(d[0]),d=>y(d[1][n])).curve(d3.curveMonotoneX)(m)}/>)}
 <text x="0" y="14">{y.domain()[1]}</text><text x="30" y="165">{m[0][0]}</text><text x="440" y="165">{m.at(-1)[0]}</text></svg><p className="mono">Red: issues. Green: pull requests. From the 100 newest.</p></>}
