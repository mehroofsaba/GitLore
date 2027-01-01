import {Link,NavLink,useLocation} from 'react-router-dom'
import {Compass,Sparkles,Bookmark,Info,Settings,Github,Waypoints} from 'lucide-react'
import {useStore} from '../../core'
import {useRepository} from '../../hooks/useRepository'
import {P} from '../repository/PillarNavigation'
export function Sidebar({open,mini}){const user=useStore(s=>s.user),repo=useRepository(),inRepo=useLocation().pathname.startsWith('/r/')
 const item=(to,label,I)=><NavLink key={to} to={to} end title={label}><I size={16}/><span className="label">{label}</span></NavLink>
 return <aside className={`sidebar ${open?'open':''} ${mini?'mini':''}`}><Link to="/" className="brand"><Waypoints/><span>gitlore.</span></Link>
 <nav aria-label="Main"><p className="mono">Workspace</p>{item('/explore','Explore',Compass)}{item('/discover','Discover',Sparkles)}
 {user?item('/saved','Saved repositories',Bookmark):item('/about','About GitLore',Info)}
 {repo&&(user||inRepo)&&<><p className="mono">Your archive: {repo}</p>{Object.entries(P).map(([k,[label,,I]])=>item(`/r/${repo}/${k}`,label,I))}</>}
 <hr style={{margin:'16px 0',opacity:.2}}/>{user?item('/settings','Settings',Settings):item('/settings','Connect GitHub',Github)}</nav></aside>}
