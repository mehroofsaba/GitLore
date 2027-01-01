import {Menu} from 'lucide-react'
import {Button} from '../common/Button'
export function MobileNavigation({open,setOpen}){return <><Button className="only-mobile" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}><Menu size={18}/></Button>{open&&<button className="scrim" aria-label="Close menu" onClick={()=>setOpen(false)}/>}</>}
