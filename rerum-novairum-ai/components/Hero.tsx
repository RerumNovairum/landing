import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const Hero: React.FC = () => {
  const t = useTranslations();

  const scrollToForm = () => {
    document.getElementById('contribution-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="relative flex items-center justify-center h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
       <div className="absolute inset-0 bg-gradient-to-t from-[#01122E] to-transparent"></div>
      
      <div className="relative z-10 text-center text-white p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-montserrat font-black uppercase tracking-wider mb-4">
          {t.hero.title}
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl lg:text-2xl text-gray-200 mb-8">
          {t.hero.subtitle}
        </p>
        <button
          onClick={scrollToForm}
          className="bg-[#69140E] hover:bg-[#8a1a12] text-white font-bold uppercase py-3 px-8 md:py-4 md:px-12 text-lg rounded-md transition-transform duration-300 transform hover:scale-105"
        >
          {t.hero.cta}
        </button>
      </div>
    </section>
  );
};

export default Hero;
