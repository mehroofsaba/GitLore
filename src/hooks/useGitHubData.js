import {useInfiniteQuery} from '@tanstack/react-query'
import {gh} from '../core'
export function toEvent(type,x,repo){const pr=x.pull_request
 return {id:`${type}-${x.id||x.sha}`,type,repo,number:x.number,title:x.name||x.title||x.commit?.message.split('\n')[0]||x.tag_name,date:x.published_at||x.created_at||x.commit?.author?.date,
 body:x.body||x.commit?.message||'',url:x.html_url,user:x.author?.login||x.user?.login,status:type==='pull request'?(x.merged_at||pr?.merged_at?'merged':x.state):x.state}}
export function usePages(path){const q=useInfiniteQuery({queryKey:['pages',path],initialPageParam:1,retry:false,staleTime:6e5,
 queryFn:({pageParam})=>gh(`${path}${path.includes('?')?'&':'?'}per_page=100&page=${pageParam}`),getNextPageParam:(last,all)=>last.length===100?all.length+1:undefined})
 return {...q,items:q.data?.pages.flat()||[]}}
export function useHistory(name){const rel=usePages(`/repos/${name}/releases`),com=usePages(`/repos/${name}/commits`),iss=usePages(`/repos/${name}/issues?state=all`),all=[rel,com,iss]
 const events=[...rel.items.filter(r=>r.published_at).map(x=>toEvent('release',x,name)),...com.items.map(x=>toEvent('commit',x,name)),...iss.items.map(x=>toEvent(x.pull_request?'pull request':'issue',x,name))].sort((a,b)=>new Date(a.date)-new Date(b.date))
 return {events,loading:all.some(q=>q.isLoading||q.isFetchingNextPage),error:all.find(q=>q.error)?.error,hasMore:all.some(q=>q.hasNextPage),loadMore:()=>all.forEach(q=>q.hasNextPage&&q.fetchNextPage())}}
