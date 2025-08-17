import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import TopBanner from './components/TopBanner';
import Header from './components/Header';
import Hero from './components/Hero';
import Quote from './components/Quote';
import InformativeSections from './components/InformativeSections';
import Partners from './components/Partners';
import ContributionForm from './components/ContributionForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="bg-[#01122E] text-white font-sans">
        <Header />
        <main>
          <Hero />
          <Partners />
          <Quote />
          <InformativeSections />
          <ContributionForm />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;