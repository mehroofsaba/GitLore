import pg from 'pg'
export const pool=new pg.Pool({connectionString:process.env.DATABASE_URL})
export const sql=async(q,p)=>(await pool.query(q,p)).rows
export const migrate=()=>pool.query(`
create table if not exists users(id bigint primary key,login text not null,avatar text);
create table if not exists sessions(id text primary key,user_id bigint not null references users on delete cascade,access text not null,refresh text,access_expires timestamptz,expires timestamptz not null);
create table if not exists saved_repos(user_id bigint references users on delete cascade,repo text,created timestamptz default now(),primary key(user_id,repo));
create table if not exists gh_cache(scope text,path text,etag text,body jsonb not null,fetched timestamptz not null default now(),primary key(scope,path));
create table if not exists repo_model(scope text,repo text,body jsonb not null,fetched timestamptz not null default now(),primary key(scope,repo));`)
