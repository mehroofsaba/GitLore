import {useState} from 'react'
import {useSearchParams} from 'react-router-dom'
import {useGH,State} from '../core'
import {SearchBar} from '../components/common/SearchBar'
import {RepositoryCard} from '../components/repository/RepositoryCard'
export default function Explore({discover}){const [sp,setSp]=useSearchParams(),q=sp.get('q')||'',[f,setF]=useState({lang:'',stars:discover?100:1000,days:discover?30:365,sort:'stars'}),[pg,setPg]=useState({q,n:1})
 const page=pg.q===q?pg.n:1,set=(k,v)=>{setF({...f,[k]:v});setPg({q,n:1})},since=new Date(Date.now()-f.days*864e5).toISOString().slice(0,10)
 const query=q?`${q} stars:>=0${f.lang&&' language:'+f.lang}`:`stars:>${f.stars} ${discover?'created':'pushed'}:>${since}${f.lang&&' language:'+f.lang}`
 const r=useGH(`/search/repositories?q=${encodeURIComponent(query)}&sort=${f.sort}&per_page=15&page=${page}`)
 const sel=(k,label,o)=><select aria-label={label} value={f[k]} onChange={e=>set(k,e.target.value)}>{o.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select>
 return <div className="explore"><h1>{discover?'Discover what is emerging':'Explore repositories'}</h1><SearchBar recentChips/>
 <div className="row" style={{margin:'16px 0'}}>{sel('lang','Language',['','JavaScript','TypeScript','Python','Java','Go','Rust','C'].map(l=>[l,l||'Any language']))}
 {!q&&sel('stars','Minimum stars',[[100,'100+ stars'],[1000,'1000+ stars'],[10000,'10,000+ stars']])}{!q&&sel('days','Activity',[[30,'Last 30 days'],[365,'Last year'],[3650,'Last 10 years']])}{sel('sort','Sort',[['stars','Most stars'],['forks','Most forks'],['updated','Recently updated']])}{q&&<button onClick={()=>setSp({})}>Clear “{q}”</button>}</div>
 <h2>{q?'Search results':discover?'Trending new repositories':'Popular and active'}</h2>
 <State q={r}>{d=><>{d.items.length?d.items.map(x=><RepositoryCard key={x.id} r={x}/>):<p>No matches. Loosen a filter.</p>}<div className="row" style={{marginTop:16}}><button disabled={page===1} onClick={()=>setPg({q,n:page-1})}>Previous</button><span>Page {page}</span><button disabled={page*15>=Math.min(d.total_count,1000)} onClick={()=>setPg({q,n:page+1})}>Next</button></div></>}</State></div>}
