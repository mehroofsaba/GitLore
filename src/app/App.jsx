import {HashRouter} from 'react-router-dom'
import {MotionConfig} from 'motion/react'
import {GitHubProvider} from './providers/GitHubProvider'
import {ThemeProvider} from './providers/ThemeProvider'
import {AppShell} from '../components/layout/AppShell'
import {Router} from './router'
export default function App(){return <GitHubProvider><MotionConfig reducedMotion="user"><HashRouter><ThemeProvider><AppShell><Router/></AppShell></ThemeProvider></HashRouter></MotionConfig></GitHubProvider>}
