import {useEffect} from 'react'
import {useTheme} from '../../hooks/useTheme'
export function ThemeProvider({children}){const {current}=useTheme()
 useEffect(()=>{document.documentElement.className=current},[current])
 return children}
