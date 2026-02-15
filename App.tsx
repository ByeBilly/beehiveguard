
import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import ContactForm from './components/ContactForm';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import PrivacyPolicy from './privacy-policy/PrivacyPolicy';
import ShippingPolicy from './shipping-policy/ShippingPolicy';
import ReturnPolicy from './return-policy/ReturnPolicy';

// Scroll to top helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const LandingPage: React.FC = () => {
  return (
    <>
      <Hero />

      {/* Why section */}
      <section className="bg-amber-50 py-16 border-y border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-12 text-center">
            <div className="max-w-[200px]">
              <h4 className="text-3xl font-bold text-amber-600 mb-1">0%</h4>
              <p className="text-stone-600 text-sm font-medium">Harmful Toxins Used</p>
            </div>
            <div className="max-w-[200px]">
              <h4 className="text-3xl font-bold text-amber-600 mb-1">10k+</h4>
              <p className="text-stone-600 text-sm font-medium">Hives Protected</p>
            </div>
            <div className="max-w-[200px]">
              <h4 className="text-3xl font-bold text-amber-600 mb-1">20</h4>
              <p className="text-stone-600 text-sm font-medium">Pieces per Order</p>
            </div>
            <div className="max-w-[200px]">
              <h4 className="text-3xl font-bold text-amber-600 mb-1">24/7</h4>
              <p className="text-stone-600 text-sm font-medium">Passive Protection</p>
            </div>
          </div>
        </div>
      </section>

      <Features />

      <Testimonials />

      <Pricing />

      {/* Informative Break */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-display italic mb-6">"Effective protection shouldn't cost the Earth."</h2>
          <p className="text-stone-400 text-lg">
            BeehiveGuard was designed with one mission: to eliminate hive beetles using physical mechanics rather than chemical warfare. It's safer for your honey, your bees, and your family.
          </p>
        </div>
      </section>

      <ContactForm />
    </>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/shipping-policy" element={<ShippingPolicy />} />
          <Route path="/return-policy" element={<ReturnPolicy />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
