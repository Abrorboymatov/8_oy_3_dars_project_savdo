import useUIStore from "../store/useUIStore";
import { translations } from "../data/translations";

export const useTranslation = () => {
  const { language } = useUIStore();
  
  // Normalize language code to uppercase (EN, RU, UZ)
  const currentLang = (language || "EN").toUpperCase();
  const dict = translations[currentLang] || translations.EN;

  const t = (key) => {
    return dict[key] || key;
  };

  return { t, language: currentLang };
};
