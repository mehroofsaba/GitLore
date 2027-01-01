import {useEffect} from 'react'
import {motion} from 'motion/react'
import {Button} from './Button'
const date=d=>d?new Date(d).toISOString().slice(0,10):'date unknown'
export default function Drawer({item,close,children}){
 const open=!!item
 useEffect(()=>{if(!open)return;const from=document.activeElement;return()=>from?.focus?.()},[open])
 useEffect(()=>{const k=e=>e.key==='Escape'&&close();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[close])
 if(!item)return null
 return <motion.div className="drawer dark" role="dialog" aria-label={item.title} initial={{x:60,opacity:0}} animate={{x:0,opacity:1}}>
 <Button autoFocus onClick={close}>Close</Button><h2>{item.title}</h2><p className="mono">{item.type}{item.type!=='branch'&&', '+date(item.date)}</p>{item.evidence&&<p>{item.evidence}</p>}<p style={{whiteSpace:'pre-wrap',margin:'12px 0'}}>{item.body?.slice(0,900)}</p>
 <div className="row">{item.url&&<a className="btn" href={item.url} target="_blank" rel="noreferrer">Open on GitHub</a>}{item.user&&<a className="btn" href={`#/r/${item.repo}/connections?user=${item.user}`}>See {item.user}’s network</a>}</div>{children}</motion.div>}
