import express from 'express'
import rateLimit from 'express-rate-limit'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {migrate,sql} from './db.js'
import {auth,session} from './auth.js'
import {proxy} from './github.js'
import {webhook} from './webhooks.js'
import {model} from './model.js'
const app=express(),{APP_URL,PORT=4000}=process.env
app.set('trust proxy',1)
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../')
app.get('/healthz',(req,res)=>res.status(200).json({status:'ok'}))
app.post('/api/webhooks/github',express.raw({type:'*/*',limit:'5mb'}),webhook)
app.use('/api',rateLimit({windowMs:6e4,limit:200}),session)
app.use('/api',(req,res,next)=>req.method==='GET'||req.headers.origin===APP_URL?next():res.sendStatus(403))
app.use('/api/auth',auth)
app.use('/api/gh',proxy)
app.get('/api/repos/:owner/:name/model',model)
const signedIn=(req,res,next)=>req.user?next():res.sendStatus(401)
app.get('/api/saved',signedIn,async(req,res)=>res.json((await sql('select repo from saved_repos where user_id=$1 order by created',[req.user.id])).map(r=>r.repo)))
app.put('/api/saved/:owner/:repo',signedIn,async(req,res)=>{await sql('insert into saved_repos(user_id,repo) values($1,$2) on conflict do nothing',[req.user.id,`${req.params.owner}/${req.params.repo}`]);res.sendStatus(204)})
app.delete('/api/saved/:owner/:repo',signedIn,async(req,res)=>{await sql('delete from saved_repos where user_id=$1 and repo=$2',[req.user.id,`${req.params.owner}/${req.params.repo}`]);res.sendStatus(204)})
app.use('/api',(req,res)=>res.status(404).json({message:'API route not found'}))
app.use(express.static(path.join(root,'dist')))
app.get(/.*/, (req,res)=>res.sendFile(path.join(root,'dist','index.html')))
app.use((err,req,res,next)=>{console.error(err.message);res.status(500).json({message:'Server error'})})
await migrate()
app.listen(PORT,'0.0.0.0',()=>console.log('GitLore listening on '+PORT))
