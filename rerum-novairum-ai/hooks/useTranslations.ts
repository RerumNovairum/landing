
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../constants/translations';
import { Translations } from '../types';

export const useTranslations = (): Translations => {
  const { language } = useLanguage();
  return translations[language];
};
