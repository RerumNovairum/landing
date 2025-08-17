import React from 'react';
import { useTranslations } from '../hooks/useTranslations';
import { Section } from '../types';

const SectionCard: React.FC<{ section: Section, index: number }> = ({ section, index }) => {
  const bgColors = [
    'bg-[#0b1b3a]',
    'bg-[#40798C]/10',
    'bg-[#152547]',
    'bg-[#01122E]',
  ];
  const bgColor = bgColors[index % bgColors.length];

  return (
    <div id={section.id} className={`py-16 px-4 sm:px-6 lg:px-8 ${bgColor}`}>
        <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-montserrat font-bold text-center mb-6 uppercase">{section.title}</h2>
            {Array.isArray(section.content) ? (
                <ul className="space-y-4 text-lg text-gray-300 list-disc list-inside text-center">
                    {section.content.map((item, i) => (
                        <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
                    ))}
                </ul>
            ) : (
                <p className="text-lg text-gray-300 leading-relaxed text-center" dangerouslySetInnerHTML={{ __html: section.content }}></p>
            )}
            {section.link && (
                <div className="text-center mt-6">
                    <a 
                        href={section.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white bg-[#69140E] hover:bg-[#8a1a12] font-bold py-2 px-6 rounded-md transition-colors duration-300"
                    >
                        {section.link.text}
                    </a>
                </div>
            )}
        </div>
    </div>
  );
};


const InformativeSections: React.FC = () => {
    const t = useTranslations();

    return (
        <section>
            {t.sections.map((section, index) => (
                <SectionCard key={index} section={section} index={index} />
            ))}
        </section>
    );
};

export default InformativeSections;