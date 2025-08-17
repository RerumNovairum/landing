import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const Footer: React.FC = () => {
  const t = useTranslations();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#01122E] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Mission */}
          <div>
            <h3 className="text-lg font-montserrat font-bold uppercase mb-4">{t.footer.mission.title}</h3>
            <p className="text-gray-400">{t.footer.mission.text}</p>
          </div>
          {/* Contact */}
          <div>
            <h3 className="text-lg font-montserrat font-bold uppercase mb-4">{t.footer.contact.title}</h3>
            <p className="text-gray-400" dangerouslySetInnerHTML={{ __html: t.footer.contact.text }}></p>
             <div className="mt-4">
              <a href="https://www.linkedin.com/company/rerum-novairum/about/?viewAsMember=true" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition-colors duration-300">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} RERUM NOVAIRUM. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;