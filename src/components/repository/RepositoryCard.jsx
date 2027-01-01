import {Link} from 'react-router-dom'
import {num,day} from '../../core'
export const RepositoryCard=({r})=><Link className="result" to={`/r/${r.full_name}`}><img src={r.owner.avatar_url} alt="" width="36" height="36"/><div><b>{r.full_name}</b><p>{r.description}</p></div>
 <span className="mono">{r.language||'–'}</span><span className="mono">★ {num(r.stargazers_count)}<br/>Forks {num(r.forks_count)}</span><span className="mono">{day(r.pushed_at)}<br/>{r.private?'Private':'Public'}</span></Link>
