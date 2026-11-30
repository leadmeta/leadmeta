import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import BlogNetwork from './pages/BlogNetwork'
import ScrollToTop from './components/ScrollToTop'
import SeoHead from './components/SeoHead'

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <SeoHead />
            <ScrollToTop />
            <Navbar />
            <main className="flex-1">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/services" element={<Services />} />
                    {/* 광고 & 마케팅 대행 서비스 종료 — 기존 유입 링크는 서비스 목록으로 이동 */}
                    <Route path="/services/marketing-agency" element={<Navigate to="/services" replace />} />
                    <Route path="/services/blog-network" element={<BlogNetwork />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/terms" element={<Terms />} />
                    <Route path="/privacy" element={<Privacy />} />
                </Routes>
            </main>
            <Footer />
        </div>
    )
}

export default App
