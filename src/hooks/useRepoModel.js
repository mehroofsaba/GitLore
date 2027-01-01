import {useQuery} from '@tanstack/react-query'
export const useRepoModel=name=>useQuery({queryKey:['model',name],retry:false,staleTime:6e5,queryFn:async()=>{const r=await fetch(`/api/repos/${name}/model`);if(!r.ok)throw new Error(r.status===401?'Connect GitHub to load review data.':'Review data is unavailable.');return r.json()}})
