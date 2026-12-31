import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { ErrorBoundary } from './components/shared/ErrorBoundary'
import './index.css'
import { publishMetricsSummary } from './services/metricsSummary'

const savedTheme = localStorage.getItem('anansi_theme')
if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light')
}

publishMetricsSummary()
setInterval(publishMetricsSummary, 60000)
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <ErrorBoundary>
            <HashRouter>
                <App />
            </HashRouter>
        </ErrorBoundary>
    </StrictMode>,
)
