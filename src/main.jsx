import {createRoot} from 'react-dom/client'
import App from './app/App'
import 'tailwindcss/index.css'
import './styles/tokens.css'
import './styles/typography.css'
import './styles/global.css'
import './styles/animations.css'
import './styles/layout.css'
createRoot(document.getElementById('root')).render(<App/>)
