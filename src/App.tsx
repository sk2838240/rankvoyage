import React, { useEffect, useRef, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate, useParams, Navigate, Link } from 'react-router-dom';
import { AlertOctagon, ArrowLeft } from 'lucide-react';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { CMSProvider } from './context/CMSContext';
import { useCMS } from './context/cmsContextObject';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingContactAndChat } from './components/widgets/FloatingContactAndChat';
import { ConnectPopup } from './components/widgets/ConnectPopup';
import { HomePage } from './pages/HomePage';
import { BlogsPage } from './pages/BlogsPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ContactPage } from './pages/ContactPage';
import { HireUsPage } from './pages/HireUsPage';
import { CustomPageView } from './pages/CustomPageView';

// The admin CMS is code-split: public visitors never download it.
const AdminLayout = lazy(() =>
  import('./pages/admin/AdminLayout').then((m) => ({ default: m.AdminLayout }))
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

const PublicSiteShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cms, incrementRedirectHit } = useCMS();
  const lastHandledRef = useRef<string>('');

  const normalizedPath =
    location.pathname === '/' ? '/' : `/${location.pathname.replace(/^\/+|\/+$/g, '')}`;

  const matchedRedirect = cms.redirects.find(
    (r) =>
      r.active &&
      `/${r.sourcePath.replace(/^\/+|\/+$/g, '')}`.toLowerCase() === normalizedPath.toLowerCase()
  );

  useEffect(() => {
    if (!matchedRedirect) {
      lastHandledRef.current = '';
      return;
    }
    const visitKey = `${matchedRedirect.id}:${normalizedPath}`;
    if (lastHandledRef.current !== visitKey) {
      lastHandledRef.current = visitKey;
      incrementRedirectHit(matchedRedirect.id);
    }

    if (matchedRedirect.statusCode === '410') {
      return;
    }

    const target = matchedRedirect.targetUrl.trim();
    if (target.startsWith('http://') || target.startsWith('https://')) {
      window.location.replace(target);
    } else if (target && target.toLowerCase() !== normalizedPath.toLowerCase()) {
      navigate(target.startsWith('/') ? target : `/${target}`, { replace: true });
    }
  }, [matchedRedirect, normalizedPath, incrementRedirectHit, navigate]);

  const is410Gone = matchedRedirect?.statusCode === '410';

  return (
    <div className="min-h-screen flex flex-col justify-between rv-ambient-bg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[#1D63ED] focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {is410Gone ? (
          <div className="mx-auto max-w-2xl px-4 py-24 text-center space-y-5">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-50 text-amber-600 border border-amber-200">
              <AlertOctagon className="w-8 h-8" />
            </div>
            <span className="inline-block rounded-full bg-amber-100 text-amber-800 px-3.5 py-1 text-xs font-mono font-bold">
              HTTP 410 Gone · Managed by Rank Voyage Redirection Panel
            </span>
            <h1 className="text-3xl font-extrabold text-[#0B2240]">
              Content Intentionally Retired
            </h1>
            <p className="text-slate-600 text-sm sm:text-base">
              {matchedRedirect.notes ||
                'This URL has been permanently removed (410 Gone) to maintain search quality.'}
            </p>
            <Link
              to="/"
              className="rv-pill-btn inline-flex items-center gap-2 bg-[#1D63ED] text-white px-6 py-3 text-sm font-bold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Home</span>
            </Link>
          </div>
        ) : (
          children
        )}
      </main>
      <Footer />
      <FloatingContactAndChat />
      <ConnectPopup />
    </div>
  );
};

/** Old plural service permalinks permanently redirect to /service/:slug. */
const LegacyServiceRedirect: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={`/service/${slug || ''}`} replace />;
};

export function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <CMSProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Suspense fallback={null}>
              <Routes>
                {/* WordPress-Style Curvy Admin CMS (passcode-gated, code-split) */}
                <Route path="/admin/*" element={<AdminLayout />} />

                {/* Public Agency Pages */}
                <Route
                  path="/"
                  element={
                    <PublicSiteShell>
                      <HomePage />
                    </PublicSiteShell>
                  }
                />
                <Route
                  path="/blogs"
                  element={
                    <PublicSiteShell>
                      <BlogsPage />
                    </PublicSiteShell>
                  }
                />
                <Route
                  path="/blogs/:slug"
                  element={
                    <PublicSiteShell>
                      <BlogPostPage />
                    </PublicSiteShell>
                  }
                />
                <Route
                  path="/services"
                  element={
                    <PublicSiteShell>
                      <ServicesPage />
                    </PublicSiteShell>
                  }
                />
                <Route
                  path="/service/:slug"
                  element={
                    <PublicSiteShell>
                      <ServiceDetailPage />
                    </PublicSiteShell>
                  }
                />
                {/* Legacy plural permalink → canonical singular /service/:slug */}
                <Route path="/services/:slug" element={<LegacyServiceRedirect />} />
                <Route
                  path="/contact"
                  element={
                    <PublicSiteShell>
                      <ContactPage />
                    </PublicSiteShell>
                  }
                />
                <Route
                  path="/hire-us"
                  element={
                    <PublicSiteShell>
                      <HireUsPage />
                    </PublicSiteShell>
                  }
                />

                {/* Dynamic Custom CMS Pages & Live 301/302/410 Redirect Handler */}
                <Route
                  path="*"
                  element={
                    <PublicSiteShell>
                      <CustomPageView />
                    </PublicSiteShell>
                  }
                />
              </Routes>
            </Suspense>
            <Analytics />
            <SpeedInsights />
          </BrowserRouter>
        </CMSProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
