import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const ContributionForm: React.FC = () => {
  const t = useTranslations();
  return (
    <section id="contribution-form" className="py-20 bg-[#01122E]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-montserrat font-bold text-center mb-8 uppercase text-white">
          {t.form.title}
        </h2>
        <div className="max-w-4xl mx-auto">
          <iframe
            src="https://tally.so/embed/3jRPEa?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1&textColor=D1D5DB&buttonColor=69140E"
            width="100%"
            height={500}
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            title="Contribution Form"
            className="rounded-lg shadow-2xl"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContributionForm;