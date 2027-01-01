import {useEffect} from 'react'
import {useStore} from '../core'
export function useSession(){const set=useStore(s=>s.set)
 useEffect(()=>{(async()=>{try{const r=await fetch('/api/auth/me');if(!r.ok)return;const user=await r.json();if(!user)return set({user:null})
  const s=await fetch('/api/saved');if(!s.ok)return;const remote=await s.json(),local=useStore.getState().saved
  await Promise.all(local.filter(n=>!remote.includes(n)).map(n=>fetch('/api/saved/'+n,{method:'PUT'})))
  set({user,saved:[...new Set([...remote,...local])]})}catch{/* server offline: data requests show the error */}})()},[set])}
