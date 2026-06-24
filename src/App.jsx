import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import CaseStudies from "./pages/CaseStudies";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CookiePolicy from "./pages/CookiePolicy";
import Scriptwriting from "./pages/ScriptWriting";
import SocialMediaManagement from "./pages/SocialMedia";
import PaidAdvertising from "./pages/PaidAdvertising";
import AppDevelopment from "./pages/AppDev";
import WebDevelopment from "./pages/WebDev";
import SEOContent from "./pages/SEOContent";
import Copywriting from "./pages/CopyWriting";
import ContentStrategy from "./pages/ContentStrategy";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/portfolio" element={<Gallery />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />  
        <Route path="/scriptwriting" element={<Scriptwriting />} />
        <Route path="/social-media-management" element={<SocialMediaManagement />} />
        <Route path="/paid-advertising" element={<PaidAdvertising />} />
        <Route path="/app-development" element={<AppDevelopment />} />
        <Route path="/web-development" element={<WebDevelopment />} />
        <Route path="/seo-content" element={<SEOContent />} />
        <Route path="/copywriting" element={<Copywriting />} />
        <Route path="/content-strategy" element={<ContentStrategy />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
