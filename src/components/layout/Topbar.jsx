import {useLocation} from 'react-router-dom'
import {Sun,Moon,PanelLeft} from 'lucide-react'
import {Button} from '../common/Button'
import {MobileNavigation} from './MobileNavigation'
import {useTheme} from '../../hooks/useTheme'
import {SearchBar} from '../common/SearchBar'
export function Topbar({open,setOpen,onCollapse}){const {current,toggle}=useTheme(),own=['/','/explore','/discover'].includes(useLocation().pathname)
 return <header className="topbar"><MobileNavigation open={open} setOpen={setOpen}/><Button className="hide-mobile" aria-label="Collapse sidebar" onClick={onCollapse}><PanelLeft size={18}/></Button>
 {own?<div/>:<SearchBar/>}<Button aria-label="Switch theme" onClick={toggle}>{current==='dark'?<Sun size={18}/>:<Moon size={18}/>}</Button></header>}
