import {useEffect,useState} from 'react'
import {useHistory} from '../hooks/useGitHubData'
import {HistoryTimeline,KINDS} from '../components/visualizations/HistoryTimeline'
import Drawer from '../components/common/Drawer'
import {LoadingState} from '../components/common/LoadingState'
import {EmptyState} from '../components/common/EmptyState'
import {day} from '../core'
const major=t=>t.match(/^v?\d+\.0(\.0)?$/)
function related(e,all){const refs=[...e.body.matchAll(/#(\d+)/g)].map(m=>+m[1]),t=+new Date(e.date)
 const linked=all.filter(x=>x.id!==e.id&&x.number&&refs.includes(x.number))
 return linked.length?['Referenced in this description',linked.slice(0,8)]:['Nearby in time (7 days either side; not necessarily linked)',all.filter(x=>x.id!==e.id&&Math.abs(new Date(x.date)-t)<6048e5).slice(0,8)]}
export default function Rewind({name}){const h=useHistory(name)
 const [types,setTypes]=useState(Object.keys(KINDS)),[years,setYears]=useState(1),[zoom,setZoom]=useState(1),[pos,setPos]=useState(null),[play,setPlay]=useState(false),[speed,setSpeed]=useState(200),[sel,setSel]=useState(),[limit,setLimit]=useState(30)
 const list=h.events.filter(e=>types.includes(e.type)&&(!years||Date.now()-new Date(e.date)<years*31536e6)),count=pos??list.length,shown=list.slice(0,count)
 const step=Math.max(1,Math.ceil(list.length/100))
 useEffect(()=>{if(!play)return;if(count>=list.length){setPlay(false);return}const t=setTimeout(()=>setPos(count+step),speed);return()=>clearTimeout(t)},[play,count,speed,list.length,step])
 const reset=()=>{setPos(null);setPlay(false)}
 const miles=shown.filter(e=>e.type==='release'&&/^v?\d+\./.test(e.title)&&major(e.title.split(' ')[0]))
 const rel=sel&&related(sel,h.events)
 return <><h1>Rewind</h1><p>{name}: {list.length} events{list.length>0&&`, ${day(list[0].date)} to ${day(list.at(-1).date)}`}. This is the history loaded so far.</p>
 <div className="row">{Object.keys(KINDS).map(k=><button key={k} aria-pressed={types.includes(k)} className={types.includes(k)?'on':''} onClick={()=>{reset();setTypes(types.includes(k)?types.filter(t=>t!==k):[...types,k])}}>{k}</button>)}
 {[1,3,5,0].map(y=><button key={y} className={y===years?'on':''} onClick={()=>{reset();setYears(y)}}>{y?y+'y':'All loaded'}</button>)}</div>
 <div className="row" style={{margin:'12px 0'}}><button className="primary" disabled={!list.length} onClick={()=>{if(!play&&count>=list.length)setPos(0);setPlay(!play)}}>{play?'Pause':'Play history'}</button>
 <input aria-label="Playback position" type="range" min="0" max={list.length} value={count} onChange={e=>{setPlay(false);setPos(+e.target.value)}}/>
 <select aria-label="Speed" value={speed} onChange={e=>setSpeed(+e.target.value)}><option value="400">Slow</option><option value="200">Normal</option><option value="60">Fast</option></select>
 <button aria-label="Zoom out" onClick={()=>setZoom(Math.max(1,zoom/2))}>−</button><span>{zoom}×</span><button aria-label="Zoom in" onClick={()=>setZoom(Math.min(16,zoom*2))}>+</button>
 <button disabled={!h.hasMore||h.loading} onClick={()=>{reset();h.loadMore()}}>Load older history</button></div>
 {h.error&&<EmptyState role="alert" title={h.error.message}/>}{h.loading&&<LoadingState/>}
 {shown.length?<HistoryTimeline events={shown} zoom={zoom} selected={sel?.id} onSelect={setSel}/>:!h.loading&&<EmptyState title="No events to show at this point or with these filters."/>}
 {miles.length>0&&<><h2>Milestones</h2><p className="mono">Releases tagged as a new major version.</p><div className="row">{miles.map(m=><button key={m.id} onClick={()=>setSel(m)}>{m.title}, {day(m.date)}</button>)}</div></>}
 <h2>Events</h2>{[...shown].reverse().slice(0,limit).map(e=><button className="item" key={e.id} onClick={()=>setSel(e)}><span className="mono">{day(e.date)} {e.type} {e.number&&'#'+e.number}</span><br/>{e.title}</button>)}
 {shown.length>limit&&<button onClick={()=>setLimit(limit+30)}>Show more</button>}
 <Drawer item={sel} close={()=>setSel()}>{rel&&<><h2>Related events</h2><p className="mono">{rel[0]}</p>{rel[1].map(x=><button className="item" key={x.id} onClick={()=>setSel(x)}>{x.type}: {x.title}</button>)}</>}</Drawer></>}
