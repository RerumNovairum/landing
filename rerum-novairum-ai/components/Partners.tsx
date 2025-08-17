
import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const partners = [
  { name: 'EDC', logo: 'https://www.lesedc.org/images/logos/logo.png?v=20240223' },
  { name: 'UNIAPAC', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ac/LogoUNIAPAC.png' },
  { name: 'UCID', logo: 'https://ucid.it/sezionevercelli/wp-content/uploads/sites/105/2021/11/cropped-Logo-UCID_Colore.png' },
  { name: 'Esperance et algorithme', logo: 'data:image/png;base64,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' },
  

const Partners: React.FC = () => {
  const t = useTranslations();
  // Duplicate the array for a seamless, looping animation
  const partnersToDisplay = [...partners, ...partners]; 

  return (
    <section id="who-we-are" className="py-20 bg-[#01122E]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-montserrat font-bold text-center mb-12 uppercase">
          {t.partners.title}
        </h2>
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
          <div className="flex animate-scroll">
            {partnersToDisplay.map((partner, index) => (
              <div key={index} className="flex-shrink-0 w-48 mx-8 flex items-center justify-center h-24">
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="max-h-12 w-auto brightness-0 invert opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
