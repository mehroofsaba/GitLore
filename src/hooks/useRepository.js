import {useLocation} from 'react-router-dom'
import {useStore} from '../core'
export function useRepository(){const {pathname}=useLocation(),repo=useStore(s=>s.repo)
 return pathname.startsWith('/r/')?pathname.split('/').slice(2,4).join('/'):repo}
