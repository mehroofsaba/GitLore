import {day} from '../../core'
export const ActivityFeed=({commits})=>commits.slice(0,6).map(x=><a className="item" key={x.sha} href={x.html_url} target="_blank" rel="noreferrer"><span className="mono">{x.sha.slice(0,7)} {day(x.commit.author.date)}</span><br/>{x.commit.message.split('\n')[0]}</a>)
