import {useEffect,useRef} from 'react'
import * as d3 from 'd3'
export function ForceGraph({nodes,links,selected,search,onSelect}){const ref=useRef(),pos=useRef(new Map()),pick=useRef(onSelect),zoom=useRef();pick.current=onSelect
 useEffect(()=>{const svg=d3.select(ref.current),g=svg.select('g'),N=nodes.map(n=>({...n,...pos.current.get(n.id)})),L=links.map(l=>({...l}))
  zoom.current=d3.zoom().scaleExtent([.3,5]).on('zoom',e=>g.attr('transform',e.transform));svg.call(zoom.current)
  g.selectAll('*').remove()
  const line=g.selectAll('line').data(L).join('line').attr('stroke',l=>l.kind==='review'?'var(--warn)':'var(--accent)').attr('stroke-dasharray',l=>l.kind==='activity'?'4 3':null)
  const node=g.selectAll('g').data(N,d=>d.id).join('g').style('cursor','pointer').on('click',(e,d)=>pick.current(d.id))
  node.append('path').attr('d',d3.symbol().size(220).type(d=>d.repo?d3.symbolSquare:d3.symbolCircle)).attr('fill',d=>d.repo?'var(--warn)':'var(--soft)')
  node.append('text').attr('y',22).attr('text-anchor','middle').text(d=>d.id)
  const draw=()=>{line.attr('x1',d=>d.source.x).attr('y1',d=>d.source.y).attr('x2',d=>d.target.x).attr('y2',d=>d.target.y);node.attr('transform',d=>`translate(${d.x},${d.y})`);N.forEach(n=>pos.current.set(n.id,{x:n.x,y:n.y}))}
  const sim=d3.forceSimulation(N).force('link',d3.forceLink(L).id(d=>d.id).distance(110)).force('charge',d3.forceManyBody().strength(-220)).force('x',d3.forceX()).force('y',d3.forceY()).on('tick',draw)
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){sim.stop().tick(300);draw()}
  return()=>sim.stop()},[nodes,links])
 useEffect(()=>{const g=d3.select(ref.current).select('g'),near=new Set([selected]);links.forEach(l=>{if(l.source===selected)near.add(l.target);if(l.target===selected)near.add(l.source)})
  g.selectAll('g').attr('opacity',d=>(!selected||near.has(d.id))&&d.id.toLowerCase().includes(search.toLowerCase())?1:.18)
  g.selectAll('line').attr('opacity',d=>!selected||d.source.id===selected||d.target.id===selected?.8:.1)},[selected,search,nodes,links])
 const scale=k=>d3.select(ref.current).call(zoom.current.scaleBy,k)
 return <div><div className="row"><button onClick={()=>scale(1.4)}>Zoom in</button><button onClick={()=>scale(1/1.4)}>Zoom out</button><button onClick={()=>d3.select(ref.current).call(zoom.current.transform,d3.zoomIdentity)}>Reset view</button></div><svg ref={ref} viewBox="-400 -300 800 600" className="panel dark graph" aria-label="Contributor graph; the same connections are listed beside it"><g/></svg></div>}
