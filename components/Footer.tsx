
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <Link to="/" className="flex items-center mb-6 md:mb-0 group">
            <div className="bg-amber-500 p-1.5 rounded-lg mr-2 group-hover:bg-amber-600 transition-colors">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">BeehiveGuard</span>
          </Link>

          <div className="flex space-x-8 text-sm font-medium">
            <Link to="/privacy-policy" className="hover:text-amber-500 transition-colors">Privacy Policy</Link>
            <Link to="/shipping-policy" className="hover:text-amber-500 transition-colors">Shipping</Link>
            <Link to="/return-policy" className="hover:text-amber-500 transition-colors">Return Policy</Link>
            <a href="mailto:sales@beehiveguard.com" className="hover:text-amber-500 transition-colors">sales@beehiveguard.com</a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-stone-800 text-center text-xs">
          <p>© {new Date().getFullYear()} BeehiveGuard. Protecting your hives, preserving our environment.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
