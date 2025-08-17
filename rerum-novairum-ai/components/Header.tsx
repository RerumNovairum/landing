import React, { useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslations } from '../hooks/useTranslations';

const Logo: React.FC = () => (
  <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 10 L55 45 L90 50 L55 55 L50 90 L45 55 L10 50 L45 45 Z" fill="white"/>
  </svg>
);


const Header: React.FC = () => {
  const t = useTranslations();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#01122E]/80 backdrop-blur-sm shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          <div className="flex items-center space-x-4">
            <Logo />
            <h1 className="text-lg sm:text-xl md:text-2xl font-montserrat font-bold tracking-wider uppercase">
              RERUM NOVAIRUM <span className="neon-ai">AI</span>
            </h1>
          </div>
          
          <div className="flex items-center">
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <a href="#inspiration" className="text-gray-300 hover:text-white transition-colors duration-300 font-semibold">{t.nav.inspiration}</a>
              <a href="#who-we-are" className="text-gray-300 hover:text-white transition-colors duration-300 font-semibold">{t.nav.about}</a>
              <a href="#the-project" className="text-gray-300 hover:text-white transition-colors duration-300 font-semibold">{t.nav.project}</a>
            </nav>

            <div className="ml-6 lg:ml-8">
                <LanguageSwitcher />
            </div>

            <div className="md:hidden ml-4">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                aria-controls="mobile-menu"
                aria-expanded={isMenuOpen}
                aria-label={isMenuOpen ? "Close main menu" : "Open main menu"}
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div 
        className={`md:hidden transition-all duration-300 ease-in-out overflow-y-hidden ${isMenuOpen ? 'max-h-60 border-t border-gray-700' : 'max-h-0'}`}
        id="mobile-menu"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <a href="#inspiration" onClick={handleLinkClick} className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium text-center">{t.nav.inspiration}</a>
          <a href="#who-we-are" onClick={handleLinkClick} className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium text-center">{t.nav.about}</a>
          <a href="#the-project" onClick={handleLinkClick} className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium text-center">{t.nav.project}</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
