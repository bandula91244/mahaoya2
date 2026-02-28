import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

// Main Website Components
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import About from './sections/About'
import Attractions from './sections/Attractions'
import Services from './sections/Services'
import Gallery from './sections/Gallery'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Events from './sections/Events'
import Footer from './sections/Footer'

// Admin Components
import { AdminProvider, useAdmin } from './admin/AdminContext'
import AdminLogin from './admin/AdminLogin'
import AdminLayout from './admin/AdminLayout'
import Dashboard from './admin/Dashboard'
import AttractionsManager from './admin/AttractionsManager'
import ServicesManager from './admin/ServicesManager'
import EventsManager from './admin/EventsManager'
import GalleryManager from './admin/GalleryManager'
import MessagesManager from './admin/MessagesManager'
import Settings from './admin/Settings'

// Main Website Page
function MainWebsite() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-jungle flex items-center justify-center z-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-golden border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-warm-white font-serif">මහඔය සංචාරක කලාපය</h2>
          <p className="text-warm-white/70 mt-2">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-warm-white">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Attractions />
        <Services />
        <Gallery />
        <Testimonials />
        <Events />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

// Protected Admin Route
function ProtectedAdminRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAdmin()
  return isAuthenticated ? <>{children}</> : <Navigate to="/admin/login" replace />
}

// Admin Routes
function AdminRoutes() {
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route
        path="*"
        element={
          <ProtectedAdminRoute>
            <AdminLayout />
          </ProtectedAdminRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="attractions" element={<AttractionsManager />} />
        <Route path="services" element={<ServicesManager />} />
        <Route path="events" element={<EventsManager />} />
        <Route path="gallery" element={<GalleryManager />} />
        <Route path="messages" element={<MessagesManager />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}

// Main App
function App() {
  return (
    <AdminProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/*" element={<MainWebsite />} />
          <Route path="/admin/*" element={<AdminRoutes />} />
        </Routes>
      </BrowserRouter>
    </AdminProvider>
  )
}

export default App
