import {sql} from './db.js'
import {normalise} from './normalise.js'
const QUERY=`query($owner:String!,$name:String!){repository(owner:$owner,name:$name){
 pullRequests(first:100,orderBy:{field:UPDATED_AT,direction:DESC}){nodes{number title url state createdAt mergedAt closedAt author{login} reviews(first:10){nodes{url submittedAt author{login}}}}}}}`
export async function model(req,res){const token=req.user?.token||process.env.GITHUB_TOKEN
 if(!token)return res.status(401).json({message:'GraphQL needs a GitHub sign-in'})
 const {owner,name}=req.params,repo=`${owner}/${name}`.toLowerCase(),scope=req.user?'u:'+req.user.id:'public'
 const [hit]=await sql("select body from repo_model where scope=$1 and repo=$2 and fetched>now()-interval '10 minutes'",[scope,repo])
 if(hit)return res.json(hit.body)
 const r=await fetch('https://api.github.com/graphql',{method:'POST',signal:AbortSignal.timeout(20000),headers:{Authorization:'Bearer '+token,'User-Agent':'gitlore'},body:JSON.stringify({query:QUERY,variables:{owner,name}})})
 const j=await r.json()
 if(!r.ok||!j.data?.repository)return res.status(r.ok?404:r.status).json({message:'Repository model unavailable'})
 const body=normalise(j.data.repository)
 await sql('insert into repo_model(scope,repo,body) values($1,$2,$3) on conflict(scope,repo) do update set body=$3,fetched=now()',[scope,repo,JSON.stringify(body)])
 res.json(body)}
