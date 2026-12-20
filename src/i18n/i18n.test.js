import { describe, it, expect } from 'vitest';
import en from './en';
import hi from './hi';
import mr from './mr';
import { translate, isSupportedLanguage, LANGUAGES } from './index';

const placeholders = (text) => (text.match(/\{(\w+)\}/g) ?? []).sort();

describe('translate', () => {
  it('returns the English text', () => {
    expect(translate('en', 'nav.cart')).toBe('Cart');
  });

  it('returns Hindi and Marathi text', () => {
    expect(translate('hi', 'nav.cart')).toBe('कार्ट');
    expect(translate('mr', 'cart.total')).toBe('एकूण');
  });

  it('fills in placeholders', () => {
    expect(translate('en', 'store.count', { shown: 3, total: 8 })).toBe('3 of 8 products');
    expect(translate('mr', 'store.count', { shown: 3, total: 8 })).toBe('8 पैकी 3 उत्पादने');
  });

  it('keeps a placeholder when its value is missing', () => {
    expect(translate('en', 'store.count', { shown: 3 })).toBe('3 of {total} products');
  });

  it('falls back to English for an unknown language', () => {
    expect(translate('xx', 'nav.cart')).toBe('Cart');
  });

  it('returns the key itself for an unknown key', () => {
    expect(translate('en', 'does.not.exist')).toBe('does.not.exist');
  });
});

describe('dictionaries', () => {
  it('Hindi and Marathi have every key that English has', () => {
    expect(Object.keys(en).filter((key) => !(key in hi))).toEqual([]);
    expect(Object.keys(en).filter((key) => !(key in mr))).toEqual([]);
  });

  it('Hindi and Marathi have no extra keys', () => {
    expect(Object.keys(hi).filter((key) => !(key in en))).toEqual([]);
    expect(Object.keys(mr).filter((key) => !(key in en))).toEqual([]);
  });

  it('translations use the same placeholders as English', () => {
    Object.keys(en).forEach((key) => {
      expect(placeholders(hi[key] ?? '')).toEqual(placeholders(en[key]));
      expect(placeholders(mr[key] ?? '')).toEqual(placeholders(en[key]));
    });
  });

  it('lists the supported languages', () => {
    expect(LANGUAGES.map((language) => language.code)).toEqual(['en', 'hi', 'mr']);
    expect(isSupportedLanguage('hi')).toBe(true);
    expect(isSupportedLanguage('toString')).toBe(false);
  });
});