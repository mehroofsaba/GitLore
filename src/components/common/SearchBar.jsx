import {useEffect,useId,useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {Search} from 'lucide-react'
import {useStore,useGH} from '../../core'
export function SearchBar({recentChips}){const [v,setV]=useState(''),[q,setQ]=useState(''),[err,setErr]=useState(''),go=useNavigate(),recent=useStore(s=>s.recent),id=useId()
 useEffect(()=>{const t=setTimeout(()=>setQ(v.trim()),600);return()=>clearTimeout(t)},[v])
 const r=useGH(q.length>2&&!q.includes('github.com')&&`/search/repositories?q=${encodeURIComponent(q)}&per_page=6`)
 const submit=e=>{e.preventDefault();const s=v.trim().replace(/^(https?:\/\/)?(www\.)?github\.com\//,'').replace(/(\.git|\/)$/,''),m=s.match(/^([\w.-]+)\/([\w.-]+)/)
  setErr(s?'':'Enter a repository name or URL.');if(s)go(m?`/r/${m[1]}/${m[2]}`:`/explore?q=${encodeURIComponent(s)}`)}
 return <div><form className="search" onSubmit={submit}><Search size={18}/><input list={id} value={v} onChange={e=>setV(e.target.value)} placeholder="Search a GitHub repository…" aria-label="Search a GitHub repository"/>
 <datalist id={id}>{(r.data?.items.map(x=>x.full_name)||recent).map(x=><option key={x} value={x}/>)}</datalist><button className="primary">Search</button></form>{err&&<p role="alert">{err}</p>}
 {recentChips&&recent.length>0&&<div className="row" style={{marginTop:8}}><span>Recently explored</span>{recent.map(x=><button key={x} onClick={()=>go('/r/'+x)}>{x}</button>)}</div>}</div>}
