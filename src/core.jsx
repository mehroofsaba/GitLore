import {LoadingState} from './components/common/LoadingState'
import {EmptyState} from './components/common/EmptyState'
export {default as Drawer} from './components/common/Drawer'
import {useQuery} from '@tanstack/react-query'
import {create} from 'zustand'
import {persist} from 'zustand/middleware'
import {motion} from 'motion/react'
export const useStore=create(persist((set,get)=>({saved:[],recent:[],repo:'',theme:'auto',user:null,set,
 toggle:n=>{const on=get().saved.includes(n);set({saved:on?get().saved.filter(x=>x!==n):[...get().saved,n]});if(get().user)fetch('/api/saved/'+n,{method:on?'DELETE':'PUT'})},
 visit:n=>set(s=>({repo:n,recent:[n,...s.recent.filter(x=>x!==n)].slice(0,6)}))}),
 {name:'gitlore',partialize:({user,...s})=>s}))
export async function gh(path){
 const r=await fetch('/api/gh'+path)
 if(!r.ok)throw new Error(r.status===403||r.status===429?'Rate limit or permission error. Connect GitHub or try later.':r.status===404?'Not found. Check the owner/repository name.':r.status>=500?'The GitLore server is unavailable. Is it running?':'GitHub error '+r.status)
 return r.json()}
export const useGH=(path)=>useQuery({queryKey:[path],queryFn:()=>gh(path),enabled:!!path,staleTime:6e5,retry:false})
export const State=({q,children,empty='Nothing found in the fetched data.'})=>q.isLoading?<LoadingState/>:q.error?<EmptyState role="alert" title={q.error.message}/>:q.data&&(q.data.length===0?<EmptyState title={empty}/>:children(q.data))
export const day=d=>d?new Date(d).toISOString().slice(0,10):'date unknown'
export const num=n=>Intl.NumberFormat('en',{notation:'compact'}).format(n||0)
