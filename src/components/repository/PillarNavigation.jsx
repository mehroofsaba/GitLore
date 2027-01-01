import {Link} from 'react-router-dom'
import {History,Ghost,Dna,Share2} from 'lucide-react'
import DNA from '../../pages/DNA'
import Connections from '../../pages/Connections'
import Rewind from '../../pages/Rewind'
import Ghosts from '../../pages/Ghosts'
import {LensArt} from '../visualizations/Art'
export const P={rewind:['Rewind','Trace the evolution.',History,Rewind],ghosts:['Ghosts','Explore unfinished work.',Ghost,Ghosts],dna:['DNA','Find its fingerprint.',Dna,DNA],connections:['Connections','Meet its ecosystem.',Share2,Connections]}
export const PillarNavigation=({repo})=><div className="lenses">{Object.entries(P).map(([k,[t,d]],i)=><Link className="panel" key={k} to={`/r/${repo}/${k}`}><LensArt kind={k}/><h2>0{i+1} / {t}</h2><p>{d}</p></Link>)}</div>
