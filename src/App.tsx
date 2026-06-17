import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    // Re-initialize Webflow on route change
    // @ts-ignore
    if (window.Webflow) {
      // @ts-ignore
      window.Webflow.destroy();
      // @ts-ignore
      window.Webflow.ready();
      // @ts-ignore
      window.Webflow.require('ix2').init();
    }

    // Dynamically re-inject the main custom webflow script to re-trigger GSAP & button animations
    const existingScript = document.getElementById('webflow-main-script');
    if (existingScript) {
      existingScript.remove();
    }
    const script = document.createElement('script');
    script.id = 'webflow-main-script';
    script.src = 'https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/js/webflow.1fdf0f8f.4dc39eb18dfccff7.js';
    script.type = 'text/javascript';
    script.crossOrigin = 'anonymous';
    document.body.appendChild(script);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <div className="page-wrapper">
        <Navbar />
        <div className="mian">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </>
  );
}
