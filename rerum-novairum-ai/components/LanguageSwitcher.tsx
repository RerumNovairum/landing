
import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';
import { languageDetails } from '../constants/languages';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage = languageDetails.find(l => l.code === language) || languageDetails[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 border border-gray-600 rounded-md hover:bg-gray-700/50 transition-colors"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <span className="text-xl" aria-hidden="true">{currentLanguage.flag}</span>
        <span className="text-sm font-bold uppercase">{currentLanguage.code}</span>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <ul
          className="absolute right-0 mt-2 w-48 bg-[#0b1b3a] border border-gray-700 rounded-md shadow-lg py-1 z-50"
          role="menu"
        >
          {languageDetails.map((lang) => (
            <li key={lang.code}>
              <button
                onClick={() => handleLanguageSelect(lang.code)}
                className={`w-full text-left flex items-center space-x-3 px-4 py-2 text-sm text-white hover:bg-[#40798C]/50 ${language === lang.code ? 'bg-[#40798C]/30' : ''}`}
                role="menuitem"
              >
                <span className="text-xl" aria-hidden="true">{lang.flag}</span>
                <span>{lang.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LanguageSwitcher;
