import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import DashboardLayout from './layouts/DashboardLayout'
import ProtectedRoute from './components/auth/ProtectedRoute'
import Toast from './components/ui/Toast'
import ErrorBoundary from './components/ui/ErrorBoundary'
import { ThemeProvider } from './components/providers/ThemeProvider'
import { I18nProvider } from './components/providers/I18nProvider'

// Lazy load pages for better performance
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Projects = lazy(() => import('./pages/Projects'))
const Team = lazy(() => import('./pages/Team'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const BillingPage = lazy(() => import('./pages/BillingPage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))
const Login = lazy(() => import('./pages/Login'))

// Loading component
function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-primary">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-accent-primary border-t-transparent" />
        <p className="text-sm text-text-secondary">Loading...</p>
      </div>
    </div>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <I18nProvider>
        <ThemeProvider>
          <BrowserRouter>
            <Routes>
              {/* Public routes */}
              <Route
                path="/login"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <Login />
                  </Suspense>
                }
              />

              {/* Protected routes */}
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route
                  index
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <Dashboard />
                    </Suspense>
                  }
                />
                <Route
                  path="analytics"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <Analytics />
                    </Suspense>
                  }
                />
                <Route
                  path="projects"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <Projects />
                    </Suspense>
                  }
                />
                <Route
                  path="team"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <Team />
                    </Suspense>
                  }
                />
                <Route
                  path="projects/:id"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <ProjectDetail />
                    </Suspense>
                  }
                />
                <Route
                  path="billing"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <BillingPage />
                    </Suspense>
                  }
                />
                <Route
                  path="settings"
                  element={
                    <Suspense fallback={<PageLoader />}>
                      <SettingsPage />
                    </Suspense>
                  }
                />
              </Route>
            </Routes>
            <Toast />
          </BrowserRouter>
        </ThemeProvider>
      </I18nProvider>
    </ErrorBoundary>
  )
}

export default App
