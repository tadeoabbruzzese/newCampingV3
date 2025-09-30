import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { PricingProvider } from './contexts/PricingContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import ValetParkingPopup from './components/home/ValetParkingPopup';
import ScrollToTop from './components/ui/ScrollToTop';

// Lazy load pages
const HomePage = lazy(() => import('./pages/HomePage'));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const AdminReviewsPage = lazy(() => import('./pages/AdminReviewsPage'));
const AdminPricingPage = lazy(() => import('./pages/AdminPricingPage'));
const AdminGalleryPage = lazy(() => import('./pages/AdminGalleryPage'));
const TermsAndConditionsPage = lazy(() => import('./pages/TermsAndConditionsPage'));
const ParkingInfoPage = lazy(() => import('./pages/ParkingInfoPage'));
const HikingTrailsPage = lazy(() => import('./pages/HikingTrailsPage'));
const LocalAttractionsPage = lazy(() => import('./pages/LocalAttractionsPage'));
const TouristEventsPage = lazy(() => import('./pages/TouristEventsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function App() {
  const [showValetPopup, setShowValetPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowValetPopup(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <AuthProvider>
        <PricingProvider>
          <Suspense fallback={<div>Loading...</div>}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
              <Route path="/parking-info" element={<ParkingInfoPage />} />
              <Route path="/hiking-trails" element={<HikingTrailsPage />} />
              <Route path="/local-attractions" element={<LocalAttractionsPage />} />
              <Route path="/tourist-events" element={<TouristEventsPage />} />

              {/* Protected Admin Routes */}
              <Route path="/admin" element={<ProtectedRoute><AdminDashboardPage /></ProtectedRoute>} />
              <Route path="/admin/reviews" element={<ProtectedRoute><AdminReviewsPage /></ProtectedRoute>} />
              <Route path="/admin/pricing" element={<ProtectedRoute><AdminPricingPage /></ProtectedRoute>} />
              <Route path="/admin/gallery" element={<ProtectedRoute><AdminGalleryPage /></ProtectedRoute>} />

              {/* Redirect /admin to /admin/dashboard if logged in */}
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

              {/* 404 Page */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>

          {showValetPopup && <ValetParkingPopup onClose={() => setShowValetPopup(false)} />}
        </PricingProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;