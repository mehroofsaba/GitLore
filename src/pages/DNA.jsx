import * as d3 from 'd3'
import {useGH,State} from '../core'
import {usePages} from '../hooks/useGitHubData'
import {Fingerprint,analyse,VERSION} from '../components/visualizations/Fingerprint'
import {LoadingState} from '../components/common/LoadingState'
import {EmptyState} from '../components/common/EmptyState'
const Bar=({k,v,m,t=v})=><div style={{margin:'6px 0'}}><span className="mono">{k}: {t}</span><div className="bar" style={{width:(v/(m||1)*100)+'%'}}/></div>
const pct=(a,b)=>b?Math.round(a/b*100):0
export default function DNA({name}){const com=usePages(`/repos/${name}/commits`),con=useGH(`/repos/${name}/contributors?per_page=100`),lang=useGH(`/repos/${name}/languages`),items=com.items
 if(com.isLoading)return <LoadingState label="Reading commits…"/>
 if(com.error&&!items.length)return <EmptyState title={com.error.message}/>
 if(!items.length)return <EmptyState title="No commits to analyse."/>
 const a=analyse(items),sorted=d3.sort(items,c=>c.commit.author.date),half=Math.floor(sorted.length/2),parts=[sorted.slice(0,half),sorted.slice(half)]
 const stats=l=>{if(!l.length)return ['–','–','–','–'];const days=Math.max(1,(new Date(l.at(-1).commit.author.date)-new Date(l[0].commit.author.date))/864e5),an=analyse(l),n=k=>an.categories.find(c=>c.k===k).n
  return [(l.length/days*7).toFixed(1),new Set(l.map(c=>c.author?.login||c.commit.author.name)).size,pct(n('Fixes'),l.length)+'%',pct(n('Features'),l.length)+'%']}
 const [o,n]=parts.map(stats),people=con.data||[],total=d3.sum(people,p=>p.contributions);let run=0,core=0;for(const p of people){if(run>=total/2)break;run+=p.contributions;core++}
 return <><h1>DNA</h1><p>{name}: {items.length} most recent commits loaded, analysis {VERSION}.</p>
 <button disabled={!com.hasNextPage||com.isFetchingNextPage} onClick={()=>com.fetchNextPage()}>Include older commits</button>
 <div className="panel dark canvas" style={{textAlign:'center',margin:'16px 0'}}><Fingerprint commits={items} size="min(100%,560px)"/></div>
 <div className="grid2"><div className="panel"><h2>How this shape is made</h2><p>Branches are commit categories, guessed from the first line of each message. Length and thickness show commit counts. Dots are each category’s top six authors. Rings are months (latest 24), brighter when busier. The same data and version always give the same shape.</p>{a.categories.map(c=><Bar key={c.k} k={c.k} v={c.n} m={items.length}/>)}</div>
 <div className="panel"><h2>Historical comparison</h2><table><thead><tr><th>Measure</th><th>Older half</th><th>Newer half</th></tr></thead><tbody>{['Commits per week','Distinct authors','Fix share','Feature share'].map((k,i)=><tr key={k}><td>{k}</td><td>{o[i]}</td><td>{n[i]}</td></tr>)}</tbody></table>
 <h2>Collaboration concentration</h2><State q={con}>{d=><><p>{core} of the {d.length} listed contributors account for half their commits. The top one holds {pct(d[0].contributions,total)}%, the top five {pct(d3.sum(d.slice(0,5),p=>p.contributions),total)}%.</p></>}</State></div>
 <div className="panel"><h2>Contribution distribution</h2><State q={con}>{d=>d.slice(0,10).map(p=><Bar key={p.id} k={p.login} v={p.contributions} m={d[0].contributions}/>)}</State></div>
 <div className="panel"><h2>Change activity</h2>{a.months.slice(-18).map(([m,v])=><Bar key={m} k={m} v={v} m={d3.max(a.months,x=>x[1])}/>)}</div>
 <div className="panel"><h2>Languages</h2><State q={lang}>{l=>Object.entries(l).slice(0,8).map(([k,v])=><Bar key={k} k={k} v={v} m={d3.sum(Object.values(l))} t={pct(v,d3.sum(Object.values(l)))+'%'}/>)}</State></div></div></>}
