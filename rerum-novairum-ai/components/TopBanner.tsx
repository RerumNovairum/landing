
import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const TopBanner: React.FC = () => {
  const t = useTranslations();
  return (
    <div className="bg-[#01122E] text-white text-center py-2 px-4 text-sm md:text-base">
      <p>{t.topBanner}</p>
    </div>
  );
};

export default TopBanner;
