import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { AuthProvider } from './admin/AuthContext';

// The admin area is loaded only when someone visits it
const Login = lazy(() => import('./admin/Login'));
const Dashboard = lazy(() => import('./admin/Dashboard'));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/admin/*"
            element={
              <AuthProvider>
                <Suspense fallback={<div className="min-h-screen bg-stone" />}>
                  <Routes>
                    <Route path="login" element={<Login />} />
                    <Route path="*" element={<Dashboard />} />
                  </Routes>
                </Suspense>
              </AuthProvider>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
