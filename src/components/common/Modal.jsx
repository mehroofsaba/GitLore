import {useEffect,useRef} from 'react'
import {Button} from './Button'
export function Modal({open,title,onClose,children}){const r=useRef()
 useEffect(()=>{const d=r.current;if(open&&!d.open)d.showModal();if(!open&&d.open)d.close()},[open])
 return <dialog ref={r} onClose={onClose}><h2>{title}</h2>{children}<Button onClick={onClose}>Close</Button></dialog>}
