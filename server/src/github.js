import {sql} from './db.js'
const N='[A-Za-z0-9_.-]+'
const ALLOWED=new RegExp(`^/(repos/${N}/${N}(/(releases|commits(/[a-f0-9]+)?|pulls(/comments)?|issues|contributors|branches|languages))?|users/${N}/(repos|events/public)|search/(repositories|issues))$`)
export async function proxy(req,res){
 const u=new URL(req.url,'http://x')
 if(req.method!=='GET'||!ALLOWED.test(u.pathname)||u.pathname.split('/').some(s=>s==='.'||s==='..'))return res.status(404).json({message:'Unsupported path'})
 const path=u.pathname+u.search,scope=req.user?'u:'+req.user.id:'public',token=req.user?.token||process.env.GITHUB_TOKEN
 const [hit]=await sql('select etag,body,fetched from gh_cache where scope=$1 and path=$2',[scope,path])
 if(hit&&Date.now()-hit.fetched<3e5)return res.json(hit.body)
 const r=await fetch('https://api.github.com'+path,{signal:AbortSignal.timeout(15000),headers:{Accept:'application/vnd.github+json','User-Agent':'gitlore',...(token&&{Authorization:'Bearer '+token}),...(hit?.etag&&{'If-None-Match':hit.etag})}})
 if(r.status===304){await sql('update gh_cache set fetched=now() where scope=$1 and path=$2',[scope,path]);return res.json(hit.body)}
 if(!r.ok)return res.status(r.status).json({message:'GitHub error '+r.status})
 const body=await r.json()
 await sql('insert into gh_cache(scope,path,etag,body) values($1,$2,$3,$4) on conflict(scope,path) do update set etag=$3,body=$4,fetched=now()',[scope,path,r.headers.get('etag'),JSON.stringify(body)])
 res.json(body)}
