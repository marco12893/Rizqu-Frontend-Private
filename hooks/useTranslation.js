import { useRouter } from 'next/router';
import en from '/locales/en/common.json';
import id from '/locales/id/common.json';

const translations = {
  en,
  id,
};

export default function useTranslation() {
  const { locale = 'en' } = useRouter();
  
  function t(key, params = {}) {
    try {
      // Split the key by dots to access nested objects
      const keys = key.split('.');
      let value = translations[locale] || translations.en; // Fallback to English
      
      // Traverse the translations object
      for (const k of keys) {
        value = value?.[k];
        if (value === undefined) {
          console.warn(`Translation key not found: ${key} for locale ${locale}`);
          return key; // Return the key as fallback
        }
      }
      
      // Replace placeholders in the string
      if (typeof value === 'string') {
        return Object.entries(params).reduce(
          (str, [k, v]) => str.replace(new RegExp(`\\{${k}\\}`, 'g'), v),
          value
        );
      }
      
      return value;
    } catch (error) {
      console.error('Translation error:', error);
      return key;
    }
  }
  
  return { t, locale };
}
