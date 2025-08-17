
import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const Quote: React.FC = () => {
  const t = useTranslations();
  return (
    <section id="inspiration" className="py-20 bg-[#CDCDCD]/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/3 flex-shrink-0 flex justify-center">
          <img 
            src="https://www.noovo.info/content/dam/noovo-info/uploadImg/2025/06/20/pape-leon-xiv-180625.jpg" 
            alt="Pope Leo XIV" 
            className="rounded-lg w-48 h-48 md:w-56 md:h-56 object-cover shadow-lg border-4 border-white"
          />
        </div>
        <div className="md:w-2/3 text-center md:text-left">
          <blockquote className="text-2xl lg:text-3xl italic text-white leading-relaxed">
            "{t.quote.text}"
          </blockquote>
          <cite className="block mt-4 text-lg text-gray-300 not-italic">
            - {t.quote.author}
          </cite>
        </div>
      </div>
    </section>
  );
};

export default Quote;
