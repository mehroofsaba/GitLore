import {useEffect} from 'react'
import {Link,useParams} from 'react-router-dom'
import {useStore,useGH,State,num,day} from '../core'
import {useRepoModel} from '../hooks/useRepoModel'
import {Fingerprint} from '../components/visualizations/Fingerprint'
import {P,PillarNavigation} from '../components/repository/PillarNavigation'
import {RepositoryStats} from '../components/repository/RepositoryStats'
import {ActivityFeed} from '../components/repository/ActivityFeed'
import {Timeline} from '../components/visualizations/Timeline'
import {ContributionGraph} from '../components/visualizations/ContributionGraph'
import {NetworkGraph} from '../components/visualizations/NetworkGraph'
function Overview({r,name,at}){const st=useStore(),base=`/repos/${name}`,m=useRepoModel(name)
 const c=useGH(base+'/contributors?per_page=10'),rel=useGH(base+'/releases?per_page=30'),act=useGH(base+'/commits?per_page=100'),iss=useGH(base+'/issues?state=all&per_page=100'),pr=useGH(`/search/issues?q=repo:${name}+is:pr+is:open&per_page=1`)
 const box=(title,q,fn)=><div className="panel"><h2>{title}</h2><State q={q}>{fn}</State></div>
 return <><section className="panel repocard"><header className="repohead"><img src={r.owner.avatar_url} alt="" width="72" height="72"/><div><h1>{name}</h1><p>{r.description||'No description provided.'}</p><div className="chips">{[r.language,...(r.topics||[]).filter(x=>x!==r.language?.toLowerCase()).slice(0,4)].filter(Boolean).map(x=><span className="badge" key={x}>{x}</span>)}</div></div>
 <div className="actions"><button className="primary" onClick={()=>st.toggle(name)}>{st.saved.includes(name)?'Saved':'Save repository'}</button><a className="btn" href={r.html_url} target="_blank" rel="noreferrer">View on GitHub</a><span className="mono">Analysed {new Date(at).toLocaleTimeString()}</span></div></header>
 <RepositoryStats items={[['Stars',num(r.stargazers_count)],['Forks',num(r.forks_count)],...(pr.data?[['Open issues',num(r.open_issues_count-pr.data.total_count)],['Open PRs',num(pr.data.total_count)]]:[['Open issues + PRs',num(r.open_issues_count)]]),['Language',r.language],['Last push',day(r.pushed_at)]]}/></section>
 <PillarNavigation repo={name}/>
 <div className="bento">{box('Repository evolution',rel,d=><Timeline releases={d} repo={name}/>)}
 <div className="panel"><h2>Repository fingerprint</h2><State q={act}>{d=><Fingerprint commits={d} size="100%"/>}</State><Link to={`/r/${name}/dna`}>Explore DNA</Link></div>
 {box('Development insights',iss,d=><ContributionGraph items={d}/>)}
 {box('Latest releases',rel,d=>d.slice(0,5).map(x=><a className="item" key={x.id} href={x.html_url}>{x.tag_name} <span className="mono">{day(x.published_at)}</span></a>))}
 {box('Contributor network',c,d=><NetworkGraph people={d} repo={name}/>)}
 <div className="panel"><h2>Important contributors</h2><State q={c}>{d=>d.slice(0,5).map(x=><Link className="item" key={x.id} to={`/r/${name}/connections?user=${x.login}`}>{x.login} <span className="mono">{x.contributions} commits</span></Link>)}</State>
 <h2 style={{marginTop:28}}>Health</h2><p>{r.archived?'Archived.':'Not archived.'} {r.license?.name||'No license detected'}.</p>{m.data?<p>{m.data.summary.merged} of {m.data.summary.sampled} recent pull requests merged. Median days to merge: {m.data.summary.medianDaysToMerge??'–'}.</p>:<p className="mono">{m.error?.message}</p>}</div>
 <div className="panel wide"><h2>Recent activity</h2><State q={act}>{d=><div className="feed"><ActivityFeed commits={d}/></div>}</State></div></div></>}
export default function RepositoryOverview(){const {owner,repo,tab}=useParams(),name=`${owner}/${repo}`,q=useGH(`/repos/${name}`),visit=useStore(s=>s.visit),View=P[tab]?.[3]
 useEffect(()=>{visit(name)},[name])
 return <State q={q}>{r=><><p className="mono"><Link to="/explore">Explore</Link> / <a href={r.html_url}>{name}</a></p>{View?<View key={name} name={name}/>:<Overview key={name} r={r} name={name} at={q.dataUpdatedAt}/>}</>}</State>}
