import crypto from 'node:crypto'
import {sql} from './db.js'
export async function webhook(req,res){const secret=process.env.GITHUB_WEBHOOK_SECRET
 if(!secret)return res.sendStatus(503)
 if(!Buffer.isBuffer(req.body))return res.sendStatus(400)
 const want=Buffer.from('sha256='+crypto.createHmac('sha256',secret).update(req.body).digest('hex')),got=Buffer.from(req.get('x-hub-signature-256')||'')
 if(want.length!==got.length||!crypto.timingSafeEqual(want,got))return res.sendStatus(401)
 const repo=JSON.parse(req.body).repository?.full_name?.toLowerCase()
 if(repo){const p='/repos/'+repo
  await sql("delete from gh_cache where lower(path)=$1 or starts_with(lower(path),$1||'/') or starts_with(lower(path),$1||'?') or path like '/search/%'",[p])
  await sql('delete from repo_model where repo=$1',[repo])}
 res.sendStatus(204)}
