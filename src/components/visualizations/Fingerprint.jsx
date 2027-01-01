import * as d3 from 'd3'
import {motion} from 'motion/react'
export const VERSION='v1'
const RULES={Features:/^(feat|add|implement|support|introduce)/i,Fixes:/^(fix|bug|revert|patch)|\bfix(es|ed)?\b/i,Docs:/^docs?\b|readme|documentation|typo/i,Tests:/^tests?\b|\btests?\b/i,Refactoring:/^(refactor|cleanup|clean up|rename|move|remove|simplify)/i,Maintenance:/^(chore|build|ci|bump|release|upgrade|update)|merge/i}
export const category=c=>Object.keys(RULES).find(k=>RULES[k].test(c.commit.message.split('\n')[0]))||'Other'
export function analyse(commits){const who=c=>c.author?.login||c.commit.author.name
 return {categories:[...Object.keys(RULES),'Other'].map(k=>{const l=commits.filter(c=>category(c)===k);return {k,n:l.length,people:d3.rollups(l,v=>v.length,who).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,6)}}),
 months:d3.rollups(commits,v=>v.length,c=>c.commit.author.date.slice(0,7)).sort()}}
export function Fingerprint({commits,size=420}){const {categories,months}=analyse(commits),max=Math.max(1,...categories.map(c=>c.n)),mm=Math.max(1,...months.map(m=>m[1]))
 return <svg viewBox="-270 -230 540 460" style={{width:size}} role="img" aria-label={'Fingerprint: '+categories.map(c=>`${c.k} ${c.n}`).join(', ')}>
 {months.slice(-24).map(([m,n],i)=><circle key={m} r={22+i*5} fill="none" stroke="var(--accent)" opacity={.1+n/mm*.6}><title>{`${m}: ${n} commits`}</title></circle>)}
 {categories.map((c,i)=>{const a=i/categories.length*2*Math.PI-Math.PI/2,L=50+c.n/max*110,X=Math.cos(a)*L,Y=Math.sin(a)*L
  return <g key={c.k}><motion.path initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:1.4,delay:i*.1}} d={`M0 0Q${Math.cos(a+.4)*L*.5} ${Math.sin(a+.4)*L*.5} ${X} ${Y}`} fill="none" stroke="var(--soft)" strokeWidth={1+c.n/max*9} strokeLinecap="round"/>
  {c.people.map(([p,n],j)=>{const b=a+(j-(c.people.length-1)/2)*.13,r=L+14+j%2*9;return <motion.circle initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.4}} key={p} cx={Math.cos(b)*r} cy={Math.sin(b)*r} r={2+Math.sqrt(n/Math.max(1,c.n))*5} fill="var(--warn)"><title>{`${p}: ${n}`}</title></motion.circle>})}
  <text x={Math.cos(a)*195} y={Math.sin(a)*195} textAnchor="middle">{c.k}</text></g>})}</svg>}
