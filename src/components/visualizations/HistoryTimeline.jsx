import * as d3 from 'd3'
import {motion} from 'motion/react'
import {day} from '../../core'
export const KINDS={release:['var(--warn)',60],'pull request':['var(--ok)',125],issue:['var(--info)',180],commit:['var(--soft)',235]}
export function HistoryTimeline({events,zoom,selected,onSelect}){
 const W=1000*zoom,x=d3.scaleTime(d3.extent(events,e=>new Date(e.date)),[110,W-40])
 return <div className="panel dark canvas"><svg viewBox={`0 0 ${W} 300`} style={{width:zoom*100+'%',height:'auto',maxWidth:'none',touchAction:'pan-x pan-y'}} aria-label="Repository timeline; the same events are listed below">
 {Object.entries(KINDS).map(([k,[c,y]])=><g key={k}><line x1="100" x2={W} y1={y} y2={y} stroke="var(--raised)"/><text x="4" y={y+4}>{k}</text></g>)}
 {x.ticks(8*zoom).map(t=><text key={+t} x={x(t)} y="290" textAnchor="middle">{day(t)}</text>)}
 {events.map(e=>{const [c,y]=KINDS[e.type],on=e.id===selected
  return <motion.circle key={e.id} initial={{r:0}} animate={{r:on?11:e.type==='release'?8:5}} cx={x(new Date(e.date))} cy={y} fill={c} stroke={on?'var(--text)':'none'} strokeWidth="2" tabIndex={e.type==='release'?0:-1} style={{cursor:'pointer'}} onClick={()=>onSelect(e)} onKeyDown={k=>k.key==='Enter'&&onSelect(e)}><title>{`${day(e.date)} ${e.title}`}</title></motion.circle>})}</svg></div>}
