import {useState} from 'react'
import {Link} from 'react-router-dom'
import {SearchBar} from '../components/common/SearchBar'
import {Tree} from '../components/visualizations/Art'
import {PillarNavigation} from '../components/repository/PillarNavigation'
import {useStore} from '../core'
const STORY=[['A release','Rewind places a release on the timeline.','rewind'],['An unfinished idea','Ghosts shows a pull request that was never merged.','ghosts'],['A person','Connections shows who contributed, and where else they work.','connections']]
export default function Landing(){const [n,setN]=useState(0),repo=useStore(s=>s.repo)||'facebook/react'
 return <><section className="hero dark"><div><h1>Every repository has a story.</h1><p>Explore the histories, forgotten ideas, development patterns and people that shape open-source software.</p><SearchBar recentChips/></div><Tree/></section>
 <h2>Featured repositories</h2><div className="grid2">{[['facebook/react','A library for building user interfaces.'],['torvalds/linux','The Linux kernel source tree.'],['vercel/next.js','The React framework for the web.']].map(([x,d])=><Link className="panel" key={x} to={'/r/'+x}><b>{x}</b><p>{d}</p></Link>)}</div>
 <h2>Explore through four lenses</h2><PillarNavigation repo={repo}/>
 <h2>How one story connects</h2><p>An illustration of the journey, using {repo}.</p><div className="row">{STORY.map((s,i)=><button key={i} className={i===n?'on':''} onClick={()=>setN(i)}>{s[0]}</button>)}</div><p>{STORY[n][1]} <Link to={`/r/${repo}/${STORY[n][2]}`}><u>Try it</u></Link></p>
 <h2>How GitLore works</h2><ol className="steps"><li>Search for a public repository.</li><li>GitLore reads its history from GitHub.</li><li>Move between events, people and related projects.</li></ol>
 <footer className="row"><span className="brand">gitlore.</span><span>Uncover. Explore. Understand.</span><a href="https://github.com">GitHub</a><a href="https://docs.github.com/rest">Docs</a><a href="https://support.github.com">Support</a></footer></>}
