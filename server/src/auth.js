import {Router} from 'express'
import crypto from 'node:crypto'
import {sql} from './db.js'
const {TOKEN_KEY='',APP_URL,GITHUB_CLIENT_ID:id,GITHUB_CLIENT_SECRET:secret}=process.env
const key=/^[0-9a-f]{64}$/i.test(TOKEN_KEY)?Buffer.from(TOKEN_KEY,'hex'):Buffer.from(TOKEN_KEY,'base64')
if(key.length!==32)throw new Error('TOKEN_KEY must be a 32-byte secret (64 hex characters or base64)')
const hash=v=>crypto.createHash('sha256').update(v).digest('hex')
const seal=t=>{if(!t)return null;const iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',key,iv),d=Buffer.concat([c.update(t,'utf8'),c.final()]);return Buffer.concat([iv,c.getAuthTag(),d]).toString('base64')}
const open=s=>{const b=Buffer.from(s,'base64'),d=crypto.createDecipheriv('aes-256-gcm',key,b.subarray(0,12));d.setAuthTag(b.subarray(12,28));return Buffer.concat([d.update(b.subarray(28)),d.final()]).toString('utf8')}
const cookie=(req,n)=>req.headers.cookie?.split('; ').find(c=>c.startsWith(n+'='))?.slice(n.length+1)
const opts={httpOnly:true,sameSite:'lax',secure:APP_URL.startsWith('https'),path:'/'}
const exchange=async body=>{const r=await fetch('https://github.com/login/oauth/access_token',{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({client_id:id,client_secret:secret,...body})});const j=await r.json();if(!j.access_token)throw new Error(j.error_description||'GitHub sign-in failed');return j}
const expiry=s=>s?new Date(Date.now()+s*1000):null
export async function session(req,res,next){const sid=cookie(req,'sid');if(!sid)return next()
 const [s]=await sql('select s.*,u.login,u.avatar from sessions s join users u on u.id=s.user_id where s.id=$1 and expires>now()',[hash(sid)])
 if(!s)return next()
 let token=open(s.access)
 if(s.access_expires&&s.access_expires<new Date(Date.now()+60000)){
  try{const t=await exchange({grant_type:'refresh_token',refresh_token:open(s.refresh)});token=t.access_token
   await sql('update sessions set access=$2,refresh=$3,access_expires=$4 where id=$1',[s.id,seal(token),seal(t.refresh_token),expiry(t.expires_in)])}
  catch{await sql('delete from sessions where id=$1',[s.id]);return next()}}
 req.user={id:s.user_id,login:s.login,avatar:s.avatar,token,sid:s.id};next()}
export const auth=Router()
auth.get('/login',(req,res)=>{if(!id||!secret)return res.status(503).send('GitHub App is not configured. See README.')
 const state=crypto.randomBytes(24).toString('hex');res.cookie('state',state,{...opts,maxAge:6e5})
 res.redirect('https://github.com/login/oauth/authorize?'+new URLSearchParams({client_id:id,state,redirect_uri:APP_URL+'/api/auth/callback'}))})
auth.get('/callback',async(req,res)=>{const {code,state}=req.query
 if(!code||!state||state!==cookie(req,'state'))return res.status(400).send('Invalid sign-in state. Start again.')
 const t=await exchange({code,redirect_uri:APP_URL+'/api/auth/callback'})
 const me=await (await fetch('https://api.github.com/user',{headers:{Authorization:'Bearer '+t.access_token,'User-Agent':'gitlore'}})).json()
 await sql('insert into users(id,login,avatar) values($1,$2,$3) on conflict(id) do update set login=$2,avatar=$3',[me.id,me.login,me.avatar_url])
 const sid=crypto.randomBytes(32).toString('hex')
 await sql("insert into sessions values($1,$2,$3,$4,$5,now()+interval '7 days')",[hash(sid),me.id,seal(t.access_token),seal(t.refresh_token),expiry(t.expires_in)])
 res.clearCookie('state',opts);res.cookie('sid',sid,{...opts,maxAge:6048e5});res.redirect(APP_URL)})
auth.get('/me',(req,res)=>res.json(req.user?{login:req.user.login,avatar:req.user.avatar}:null))
auth.post('/logout',async(req,res)=>{if(req.user){await sql('delete from sessions where id=$1',[req.user.sid]);await sql('delete from gh_cache where scope=$1',['u:'+req.user.id])}res.clearCookie('sid',opts);res.sendStatus(204)})
