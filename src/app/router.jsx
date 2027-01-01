import {Routes,Route,Link} from 'react-router-dom'
import Landing from '../pages/Landing'
import Explore from '../pages/Explore'
import Repo from '../pages/RepositoryOverview'
import {Saved,Settings,About} from '../pages/Account'
export function Router(){return <Routes><Route path="/" element={<Landing/>}/><Route path="/explore" element={<Explore key="e"/>}/><Route path="/discover" element={<Explore key="d" discover/>}/><Route path="/saved" element={<Saved/>}/><Route path="/about" element={<About/>}/><Route path="/settings" element={<Settings/>}/><Route path="/r/:owner/:repo/:tab?" element={<Repo/>}/><Route path="*" element={<p>Page not found. <Link to="/">Go home</Link></p>}/></Routes>}
