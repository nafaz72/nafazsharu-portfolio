import { BrowserRouter, Routes, Route } from 'react-router'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { Home } from './components/pages/Home'
import { Work } from './components/pages/Work'
import { ProjectDetail } from './components/pages/ProjectDetail'
import { About } from './components/pages/About'
import { Services } from './components/pages/Services'
import { Contact } from './components/pages/Contact'

export default function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif',
          background: '#F5F0E8',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Nav />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:id" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
