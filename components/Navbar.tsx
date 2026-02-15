
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Effect to handle scrolling when navigating back to home from another page
  useEffect(() => {
    if (location.pathname === '/' && location.state && (location.state as any).scrollTo) {
      const id = (location.state as any).scrollTo;
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      // Clear state to avoid scrolling on every render
      navigate('/', { replace: true, state: {} });
    }
  }, [location, navigate]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-4 text-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-amber-500 p-2 rounded-lg mr-2">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className={`text-xl font-bold tracking-tight ${scrolled || location.pathname !== '/' ? 'text-stone-900' : 'text-stone-900'}`}>BeehiveGuard</span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <button onClick={() => handleNavClick('how-it-works')} className={`${scrolled || location.pathname !== '/' ? 'text-stone-600' : 'text-stone-800'} hover:text-amber-600 font-medium transition-colors`}>How it Works</button>
          <button onClick={() => handleNavClick('pricing')} className={`${scrolled || location.pathname !== '/' ? 'text-stone-600' : 'text-stone-800'} hover:text-amber-600 font-medium transition-colors`}>Pricing</button>
          <button onClick={() => handleNavClick('contact')} className={`${scrolled || location.pathname !== '/' ? 'text-stone-600' : 'text-stone-800'} hover:text-amber-600 font-medium transition-colors`}>Contact</button>
          <button
            onClick={() => handleNavClick('pricing')}
            className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-full font-semibold transition-all shadow-sm hover:shadow-md"
          >
            Order Now
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
