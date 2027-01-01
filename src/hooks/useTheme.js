import {useLocation} from 'react-router-dom'
import {useStore} from '../core'
export function useTheme(){const {pathname}=useLocation(),{theme,set}=useStore()
 const auto=pathname==='/'||pathname.endsWith('/ghosts')?'light':'dark'
 const current=theme==='auto'?auto:theme
 return {current,theme,toggle:()=>set({theme:current==='dark'?'light':'dark'})}}
