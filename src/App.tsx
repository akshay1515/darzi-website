import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CmsProvider } from './context/CmsContext';
import { WebsiteShellPage } from './pages/website/WebsiteShellPage';
import { HomePage } from './pages/website/HomePage';

// Lazy-loaded secondary public pages
const AboutPage = lazy(() =>
  import('./pages/website/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ProductPage = lazy(() =>
  import('./pages/website/ProductPage').then((m) => ({ default: m.ProductPage }))
);
const ContactPage = lazy(() =>
  import('./pages/website/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const TermsPage = lazy(() =>
  import('./pages/website/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/website/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const RefundPolicyPage = lazy(() =>
  import('./pages/website/RefundPolicyPage').then((m) => ({ default: m.RefundPolicyPage }))
);

// Lazy-loaded admin portal routes (never downloaded by public visitors)
const AdminLoginPage = lazy(() =>
  import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);
const AdminShellPage = lazy(() =>
  import('./pages/admin/AdminShellPage').then((m) => ({ default: m.AdminShellPage }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const AdminInquiriesPage = lazy(() =>
  import('./pages/admin/AdminInquiriesPage').then((m) => ({ default: m.AdminInquiriesPage }))
);
const AdminHeroPage = lazy(() =>
  import('./pages/admin/AdminHeroPage').then((m) => ({ default: m.AdminHeroPage }))
);
const AdminAboutPage = lazy(() =>
  import('./pages/admin/AdminAboutPage').then((m) => ({ default: m.AdminAboutPage }))
);
const AdminProductPage = lazy(() =>
  import('./pages/admin/AdminProductPage').then((m) => ({ default: m.AdminProductPage }))
);
const AdminContactPage = lazy(() =>
  import('./pages/admin/AdminContactPage').then((m) => ({ default: m.AdminContactPage }))
);
const AdminLegalPage = lazy(() =>
  import('./pages/admin/AdminLegalPage').then((m) => ({ default: m.AdminLegalPage }))
);
const AdminSettingsPage = lazy(() =>
  import('./pages/admin/AdminSettingsPage').then((m) => ({ default: m.AdminSettingsPage }))
);
const AdminNavigationPage = lazy(() =>
  import('./pages/admin/AdminNavigationPage').then((m) => ({ default: m.AdminNavigationPage }))
);
const AdminHomeSectionsPage = lazy(() =>
  import('./pages/admin/AdminHomeSectionsPage').then((m) => ({ default: m.AdminHomeSectionsPage }))
);

const RouteFallback: React.FC = () => (
  <div className="flex min-h-[60vh] items-center justify-center bg-ivory px-6">
    <div
      className="h-7 w-7 animate-spin rounded-full border-2 border-hairline border-t-oxblood"
      role="status"
      aria-label="Loading page"
    />
  </div>
);

export const App: React.FC = () => {
  return (
    <CmsProvider>
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            {/* Public Website Shell */}
            <Route element={<WebsiteShellPage />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/product" element={<ProductPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/refund-policy" element={<RefundPolicyPage />} />
            </Route>

            {/* Admin Authentication Gate */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Admin Portal Shell */}
            <Route path="/admin" element={<AdminShellPage />}>
              <Route index element={<AdminDashboardPage />} />
              <Route path="dashboard" element={<AdminDashboardPage />} />
              <Route path="inquiries" element={<AdminInquiriesPage />} />
              <Route path="navigation" element={<AdminNavigationPage />} />
              <Route path="hero" element={<AdminHeroPage />} />
              <Route path="home-sections" element={<AdminHomeSectionsPage />} />
              <Route path="about" element={<AdminAboutPage />} />
              <Route path="product" element={<AdminProductPage />} />
              <Route path="contact" element={<AdminContactPage />} />
              <Route path="legal" element={<AdminLegalPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </CmsProvider>
  );
};
