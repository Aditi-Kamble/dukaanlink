import en from './en';
import hi from './hi';
import mr from './mr';

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'mr', label: 'मराठी' },
];

const dictionaries = { en, hi, mr };

export function isSupportedLanguage(code) {
  return Object.hasOwn(dictionaries, code);
}

// Pure function: language + key + values -> text
export function translate(lang, key, vars = {}) {
  const template = dictionaries[lang]?.[key] ?? en[key] ?? key;

  return template.replace(/\{(\w+)\}/g, (match, name) =>
    name in vars ? String(vars[name]) : match
  );
}

// Dev madhe: konti key hi/mr madhe rahili ka te dakhav
if (import.meta.env.DEV) {
  Object.entries({ hi, mr }).forEach(([code, dictionary]) => {
    const missing = Object.keys(en).filter((key) => !(key in dictionary));

    if (missing.length > 0) {
      console.warn(`[i18n] "${code}" is missing keys:`, missing);
    }
  });
}