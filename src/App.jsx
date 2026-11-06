import { lazy, Suspense, useEffect } from "react";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Contact = lazy(() => import("./pages/Contact"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const Scriptwriting = lazy(() => import("./pages/ScriptWriting"));
const SocialMediaManagement = lazy(() => import("./pages/SocialMedia"));
const LinkedInAuthority = lazy(() => import("./pages/LinkedInAuthority"));
const PaidAdvertising = lazy(() => import("./pages/PaidAdvertising"));
const AppDevelopment = lazy(() => import("./pages/AppDev"));
const WebDevelopment = lazy(() => import("./pages/WebDev"));
const SEOContent = lazy(() => import("./pages/SEOContent"));
const Copywriting = lazy(() => import("./pages/CopyWriting"));
const ContentStrategy = lazy(() => import("./pages/ContentStrategy"));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

function PageFallback() {
  return <main className="min-h-screen bg-[#0d0720]" aria-label="Loading page" />;
}

function NotFound() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-[#0d0720] px-6 text-center text-[#e8e0ff]">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#a855f7]">404</p>
        <h1 className="text-3xl font-black md:text-5xl">Page not found</h1>
        <p className="mt-4 text-sm text-[#9d8ec0]">The page you are looking for does not exist.</p>
      </div>
    </main>
  );
}

const App = () => {
  const location = useLocation();
  const legalPage = ["/terms-of-service", "/privacy-policy", "/cookie-policy"].includes(location.pathname);
  return (
    <>
      <ScrollToTop />
      <ScrollProgress />
      <Header />
      <AnimatePresence mode="wait">
      <Motion.div
        key={location.pathname}
        initial={legalPage ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={legalPage ? undefined : { opacity: 0 }}
        transition={{ duration: legalPage ? 0 : 0.28, ease: "easeOut" }}
      >
      <Suspense fallback={<PageFallback />}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-sudeis" element={<Navigate to="/case-studies" replace />} />
          <Route path="/case-studeis" element={<Navigate to="/case-studies" replace />} />
          <Route path="/portfolio" element={<Gallery />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/scriptwriting" element={<Scriptwriting />} />
          <Route path="/social-media-management" element={<SocialMediaManagement />} />
          <Route path="/linkedin-authority-branding" element={<LinkedInAuthority />} />
          <Route path="/paid-advertising" element={<PaidAdvertising />} />
          <Route path="/app-development" element={<AppDevelopment />} />
          <Route path="/web-development" element={<WebDevelopment />} />
          <Route path="/seo-content" element={<SEOContent />} />
          <Route path="/copywriting" element={<Copywriting />} />
          <Route path="/content-strategy" element={<ContentStrategy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      </Motion.div>
      </AnimatePresence>
      <Footer />
    </>
  );
};

export default App;
