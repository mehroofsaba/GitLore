import {useState} from 'react'
import {Link} from 'react-router-dom'
import {day} from '../../core'
export function Timeline({releases,repo}){const [y,setY]=useState(0),[sel,setSel]=useState()
 const list=releases.filter(r=>!y||Date.now()-new Date(r.published_at)<y*31536e6).slice(0,8).reverse(),s=list.find(r=>r.id===sel)||list.at(-1)
 return <><div className="row">{[1,3,5,0].map(n=><button key={n} className={n===y?'on':''} onClick={()=>setY(n)}>{n?n+'y':'All'}</button>)}</div>
 {s?<><div className="track">{list.map(r=><button key={r.id} aria-pressed={r===s} onClick={()=>setSel(r.id)}><span>{r.tag_name}</span><i/></button>)}</div>
 <p><b>{s.name||s.tag_name}</b> <span className="mono">{day(s.published_at)}</span><br/>{s.body?.slice(0,140)}</p><Link to={`/r/${repo}/rewind`}>Open in Rewind</Link></>:<p>No releases in this range.</p>}</>}
