import {useEffect,useMemo,useState} from 'react'
import {Link,useSearchParams} from 'react-router-dom'
import {useGH,day} from '../core'
import {useRepoModel} from '../hooks/useRepoModel'
import {ForceGraph} from '../components/visualizations/ForceGraph'
import {LoadingState} from '../components/common/LoadingState'
import {EmptyState} from '../components/common/EmptyState'
export default function Connections({name}){const base=`/repos/${name}`,[sp]=useSearchParams()
 const con=useGH(base+'/contributors?per_page=20'),rev=useRepoModel(name)
 const [sel,setSel]=useState(sp.get('user')),[s,setS]=useState(''),[days,setDays]=useState(0),[show,setShow]=useState({review:true,activity:true}),[seen,setSeen]=useState({})
 const isRepo=sel?.includes('/'),ev=useGH(sel&&!isRepo&&`/users/${sel}/events/public?per_page=100`)
 useEffect(()=>{if(ev.data&&sel)setSeen(o=>({...o,[sel]:ev.data}))},[ev.data])
 const {nodes,links,facts}=useMemo(()=>{const N=new Map([[name,{id:name,repo:true}]]),L=new Map(),facts=[]
  const fresh=d=>!days||Date.now()-new Date(d)<days*864e5,person=id=>N.set(id,{id}),add=(source,target,kind,text,url,date)=>{L.set(kind+source+target,{source,target,kind});facts.push({source,target,text,url,date})}
  ;(con.data||[]).forEach(p=>{person(p.login);add(p.login,name,'contribution',`${p.contributions} recorded commits (all time)`,`https://github.com/${name}/commits?author=${p.login}`)})
  if(show.review)(rev.data?.reviews||[]).forEach(r=>{if(fresh(r.date)&&!/\[bot\]/.test(r.from+r.to)){person(r.from);person(r.to);add(r.from,r.to,'review',`${r.from} reviewed ${r.to}’s pull request #${r.number}`,r.url,r.date)}})
  if(show.activity)Object.entries(seen).forEach(([u,list])=>list.filter(e=>/Push|PullRequest|Issues/.test(e.type)&&e.repo.name!==name&&fresh(e.created_at)).forEach(e=>{if(!N.has(e.repo.name)&&[...N.values()].filter(n=>n.repo).length>30)return;person(u);N.set(e.repo.name,{id:e.repo.name,repo:true});add(u,e.repo.name,'activity',`${u}: ${e.type.replace('Event','')} activity in ${e.repo.name}`,`https://github.com/${e.repo.name}`,e.created_at)}))
  return {nodes:[...N.values()],links:[...L.values()],facts}},[con.data,rev.data,seen,days,show,name])
 const mine=facts.filter(f=>f.source===sel||f.target===sel),shared=nodes.filter(n=>n.repo&&n.id!==name&&new Set(links.filter(l=>l.target===n.id).map(l=>l.source)).size>1)
 const error=[con,rev,ev].find(q=>q.error)?.error
 return <><h1>Connections</h1><div className="row"><input aria-label="Find a contributor or repository" placeholder="Find a person or repository" value={s} onChange={e=>setS(e.target.value)}/>
 <select aria-label="Time period" value={days} onChange={e=>setDays(+e.target.value)}><option value="0">All loaded</option><option value="30">30 days</option><option value="90">90 days</option><option value="365">1 year</option></select>
 {Object.keys(show).map(k=><button key={k} aria-pressed={show[k]} className={show[k]?'on':''} onClick={()=>setShow({...show,[k]:!show[k]})}>{k==='review'?'Review links':'Other repositories'}</button>)}<button onClick={()=>setSel(null)}>Clear selection</button></div>
 <p className="mono">Legend: circle = person, square = repository. Solid green = commits, amber = pull request reviews, dashed = recent public activity.</p>
 {error&&<EmptyState role="alert" title={error.message}/>}{(con.isLoading||rev.isLoading||ev.isLoading)&&<LoadingState label="Mapping connections…"/>}
 <div className="overview"><ForceGraph nodes={nodes} links={links} selected={sel} search={s} onSelect={setSel}/>
 <div className="panel" style={{maxHeight:600,overflow:'auto'}}>{sel?<><h2>{sel}</h2>{isRepo&&<Link to={`/r/${sel}`}><u>Open this repository in GitLore</u></Link>}{!isRepo&&<a href={'https://github.com/'+sel}><u>GitHub profile</u></a>}
 <h2>Evidence</h2>{mine.length?mine.slice(0,40).map((f,i)=><a className="item" key={i} href={f.url} target="_blank" rel="noreferrer">{f.text} <span className="mono">{f.date&&day(f.date)}</span></a>):<p>No evidence in this time period.</p>}</>:
 <><h2>Shared repositories</h2>{shared.length?shared.map(n=><button className="item" key={n.id} onClick={()=>setSel(n.id)}>{n.id}</button>):<p>Select two or more people to look for overlap.</p>}<h2>People and repositories</h2>{nodes.filter(n=>n.id.toLowerCase().includes(s.toLowerCase())).map(n=><button className="item" key={n.id} onClick={()=>setSel(n.id)}>{n.id}</button>)}</>}</div></div></>}
