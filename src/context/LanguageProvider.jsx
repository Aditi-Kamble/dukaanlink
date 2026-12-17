import { useEffect, useState } from 'react';
import { LanguageContext } from './LanguageContext';
import { isSupportedLanguage, translate } from '../i18n';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const STORAGE_KEY = 'dukaanlink:lang:v1';

function getInitialLanguage() {
  const saved = loadFromStorage(STORAGE_KEY, null);

  if (typeof saved === 'string' && isSupportedLanguage(saved)) {
    return saved;
  }

  // Browser cha bhasha (jase "mr-IN" -> "mr")
  const browserLanguage = (navigator.language || 'en').slice(0, 2).toLowerCase();

  return isSupportedLanguage(browserLanguage) ? browserLanguage : 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLanguage(code) {
    if (!isSupportedLanguage(code)) {
      return;
    }

    setLang(code);
    saveToStorage(STORAGE_KEY, code);
  }

  function t(key, vars) {
    return translate(lang, key, vars);
  }

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}