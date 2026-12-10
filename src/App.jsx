import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home'
import ProjectDetails from './pages/ProjectDetails'

function ScrollManager() {
    const { pathname, hash } = useLocation()
    useEffect(() => {
        if (hash) {
            requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }))
        }
        else {
            window.scrollTo({ top: 0, behavior: 'instant' })
        }
    }, [pathname, hash])
    return null
}

export default function App() {
    return (
        <BrowserRouter>
            <ScrollManager />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects/:slug" element={<ProjectDetails />} />
            </Routes>
        </BrowserRouter>
    )
}
