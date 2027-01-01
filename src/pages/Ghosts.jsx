import {useState} from 'react'
import {motion} from 'motion/react'
import {useGH,day} from '../core'
import {usePages,toEvent} from '../hooks/useGitHubData'
import Drawer from '../components/common/Drawer'
import {Badge} from '../components/common/Badge'
import {LoadingState} from '../components/common/LoadingState'
import {EmptyState} from '../components/common/EmptyState'
const CATS=['Unmerged pull request','Stale open issue','Closed without resolution','Inactive branch candidate','Discussed, not yet implemented']
const age=d=>{if(!d)return 'age unknown';const n=Math.floor((Date.now()-new Date(d))/864e5);return n>730?Math.floor(n/365)+' years old':n+' days old'}
const TONE={High:'ok',Medium:'warn',Low:'muted'}
function BranchActivity({repo,sha}){const q=useGH(`/repos/${repo}/commits/${sha}`),d=q.data?.commit.committer.date
 if(q.isLoading)return <LoadingState label="Checking branch activity…"/>
 if(q.error)return <p>{q.error.message}</p>
 return <p>Latest commit {day(d)} ({age(d)}). {Date.now()-new Date(d)>15552e6?'Quiet for over six months. That alone does not mean it was abandoned.':'Recently active, so probably not abandoned.'}</p>}
export default function Ghosts({name}){const base=`/repos/${name}`
 const qs=[usePages(base+'/pulls?state=closed'),usePages(base+'/issues?state=open&sort=updated&direction=asc'),usePages(base+'/issues?state=closed'),usePages(base+'/branches')],[prs,open,closed,br]=qs
 const [cat,setCat]=useState(''),[s,setS]=useState(''),[sort,setSort]=useState('old'),[conf,setConf]=useState(''),[sel,setSel]=useState(),[limit,setLimit]=useState(30)
 const ghost=(type,x,cat,confidence,why)=>({...toEvent(type,x,name),cat,confidence,why,evidence:`${confidence} confidence. Status: ${x.state}, ${age(x.created_at)}. ${why}`})
 const issues=open.items.filter(i=>!i.pull_request)
 const list=[...prs.items.filter(p=>!p.merged_at).map(p=>ghost('pull request',p,CATS[0],'High',`Closed ${day(p.closed_at)} without merging. The change may have landed another way.`)),
 ...issues.filter(i=>Date.now()-new Date(i.updated_at)>15552e6).map(i=>ghost('issue',i,CATS[1],'Medium',`No update since ${day(i.updated_at)}.`)),
 ...closed.items.filter(i=>!i.pull_request&&i.state_reason==='not_planned').map(i=>ghost('issue',i,CATS[2],'High','Closed as not planned.')),
 ...br.items.filter(b=>!/^(main|master)$/.test(b.name)&&!b.protected).map(b=>({id:'b-'+b.name,type:'branch',repo:name,title:b.name,sha:b.commit.sha,cat:CATS[3],confidence:'Low',evidence:'Low confidence. An unprotected, non-default branch.',url:`https://github.com/${name}/tree/${b.name}`})),
 ...issues.filter(i=>i.comments>=5&&i.labels.some(l=>/feature|enhancement|proposal/i.test(l.name))).map(i=>({...ghost('issue',i,CATS[4],'Low',`${i.comments} comments on an open proposal. It may still be planned.`),id:'d-'+i.id}))]
 const shown=list.filter(x=>(!cat||x.cat===cat)&&(!conf||x.confidence===conf)&&x.title.toLowerCase().includes(s.toLowerCase())).sort((a,b)=>sort==='title'?a.title.localeCompare(b.title):(new Date(a.date||Date.now())-new Date(b.date||Date.now()))*(sort==='old'?1:-1))
 const loading=qs.some(q=>q.isLoading||q.isFetchingNextPage),error=qs.find(q=>q.error)?.error
 return <><h1>Some stories were never finished.</h1><p>{list.length} signals in the records loaded so far. These are signals, not proof of anyone’s intentions.</p>
 <div className="lenses">{CATS.map(c=><button key={c} aria-pressed={c===cat} className={'panel '+(c===cat?'on':'')} onClick={()=>setCat(c===cat?'':c)}><b style={{fontSize:28}}>{list.filter(x=>x.cat===c).length}</b><br/>{c}</button>)}</div>
 <div className="row"><input placeholder="Search the archive" aria-label="Search the archive" value={s} onChange={e=>setS(e.target.value)}/>
 <select aria-label="Confidence" value={conf} onChange={e=>setConf(e.target.value)}><option value="">Any confidence</option>{Object.keys(TONE).map(k=><option key={k}>{k}</option>)}</select>
 <select aria-label="Sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="old">Oldest first</option><option value="new">Newest first</option><option value="title">Title</option></select>
 <button disabled={loading||!qs.some(q=>q.hasNextPage)} onClick={()=>qs.forEach(q=>q.hasNextPage&&q.fetchNextPage())}>Load more records</button></div>
 {error&&<EmptyState role="alert" title={error.message}/>}{loading&&<LoadingState label="Searching the archive…"/>}
 {!loading&&!shown.length&&<EmptyState title="No matching records."/>}
 {shown.slice(0,limit).map(x=><motion.button initial={{opacity:0,y:6}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="item record" key={x.id} onClick={()=>setSel(x)}><span className="mono">{x.cat} {x.number&&'#'+x.number}, {age(x.date)}{x.status&&', '+x.status}</span><br/><b>{x.title}</b> <Badge tone={TONE[x.confidence]}>{x.confidence} confidence</Badge><br/><span>{x.why||'Open to check its last activity.'}</span></motion.button>)}
 {shown.length>limit&&<button onClick={()=>setLimit(limit+30)}>Show more</button>}
 <Drawer item={sel} close={()=>setSel()}>{sel?.sha&&<BranchActivity repo={name} sha={sel.sha}/>}</Drawer></>}
