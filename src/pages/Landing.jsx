import {Link} from 'react-router-dom'
import {SearchBar} from '../components/common/SearchBar'
import {Tree} from '../components/visualizations/Art'
import {PillarNavigation} from '../components/repository/PillarNavigation'
import {useStore} from '../core'

export default function Landing(){
 const repo=useStore(s=>s.repo)||'facebook/react'

 return <>
  <section className="hero dark">
   <div>
    <h1>Every repository has a story.</h1>
    <p>Explore the histories, forgotten ideas, development patterns and people that shape open-source software.</p>
    <SearchBar recentChips/>
   </div>
   <Tree/>
  </section>
  <h2>Featured repositories</h2>
  <div className="grid2">
   {[
    ['facebook/react','A library for building user interfaces.'],
    ['torvalds/linux','The Linux kernel source tree.'],
    ['vercel/next.js','The React framework for the web.']
   ].map(([x,d])=><Link className="panel" key={x} to={'/r/'+x}><b>{x}</b><p>{d}</p></Link>)}
  </div>
  <h2>Explore through four lenses</h2>
  <PillarNavigation repo={repo}/>
 </>
}
