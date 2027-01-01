import {motion} from 'motion/react'
export function Tree(){const b=[]
 const grow=(x,y,a,l,d)=>{if(!d)return;const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;b.push([x,y,X,Y,d]);grow(X,Y,a-.45-d*.02,l*.77,d-1);grow(X,Y,a+.38,l*.74,d-1)}
 grow(200,330,-1.57,85,7)
 return <svg className="tree" viewBox="0 0 400 340" aria-hidden="true">{b.map(([x,y,X,Y,d],i)=><motion.line key={i} x1={x} y1={y} x2={X} y2={Y} stroke="#B3BF8B" strokeWidth={d*.7} opacity={.3+d/10} initial={{pathLength:0}} animate={{pathLength:1}} transition={{delay:(7-d)*.15}}/>)}{b.filter((s,i)=>s[4]===1&&i%3===0).map((s,i)=><circle key={i} cx={s[2]} cy={s[3]} r="3" fill="#EAE6D9"/>)}</svg>}
export function LensArt({kind}){return <svg viewBox="0 0 120 60" className="art" aria-hidden="true" fill="none" stroke="var(--soft)">
 {kind==='rewind'&&<><path d="M5 45L40 36L70 30L115 12"/>{[[5,45],[40,36],[70,30],[115,12]].map(p=><circle key={p[0]} cx={p[0]} cy={p[1]} r="4"/>)}</>}
 {kind==='ghosts'&&<path d="M42 55V28a18 20 0 0 1 36 0v27l-9-7-9 7-9-7zM52 28h3M66 28h3"/>}
 {kind==='dna'&&[5,10,15,20,25].map(r=><ellipse key={r} cx="60" cy="30" rx={r} ry={r*1.1} strokeDasharray={`${r*5} 6`}/>)}
 {kind==='connections'&&<><path d="M60 30L20 12M60 30L100 10M60 30L28 52M60 30L95 48M20 12L28 52"/>{[[60,30],[20,12],[100,10],[28,52],[95,48]].map(p=><circle key={p[0]} cx={p[0]} cy={p[1]} r="5" fill="var(--surface)"/>)}</>}</svg>}
