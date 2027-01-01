import {useEffect,useState} from 'react'
import {useLocation} from 'react-router-dom'
import {motion} from 'motion/react'
import {Sidebar} from './Sidebar'
import {Topbar} from './Topbar'
import {ErrorBoundary} from '../common/ErrorBoundary'
import {useSession} from '../../hooks/useSession'
export function AppShell({children}){useSession()
 const {pathname}=useLocation(),[open,setOpen]=useState(false),[mini,setMini]=useState(()=>innerWidth<1280&&innerWidth>=768)
 useEffect(()=>{setOpen(false);scrollTo(0,0)},[pathname])
 return <div className="shell"><button className="skip" onClick={()=>document.getElementById('main').focus()}>Skip to content</button><Sidebar open={open} mini={mini&&!open}/><div className="column"><Topbar open={open} setOpen={setOpen} onCollapse={()=>setMini(!mini)}/>
 <motion.main id="main" tabIndex={-1} key={pathname} className="page" initial={{opacity:0,x:8}} animate={{opacity:1,x:0}}><div className="container"><ErrorBoundary>{children}</ErrorBoundary></div></motion.main></div></div>}
