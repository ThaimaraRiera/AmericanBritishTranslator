
const americanOnly = require('./american-only.js');
const britishOnly = require('./british-only.js');
const americanToBritishSpelling = require('./american-to-british-spelling.js');
const americanToBritishTitles = require('./american-to-british-titles.js');

class Translator {
  // locale: 'american-to-british' or 'british-to-american'
  translate(text, locale, highlight = false) {
    if (typeof text !== 'string') return { error: 'No text to translate' };
    const original = text;

    let result = text;
    let replacements = [];

    const wrap = (s) => highlight ? `<span class="highlight">${s}</span>` : s;

    if (locale === 'american-to-british') {
      // titles
      Object.keys(americanToBritishTitles).forEach((t) => {
        const brit = americanToBritishTitles[t];
        const pattern = new RegExp(`(?<!\w)${this._escape(t)}(?!\w)`, 'gi');
        result = result.replace(pattern, (m) => {
          const fixed = this._capitalise(brit);
          replacements.push(fixed);
          return wrap(fixed);
        });
      });

      // spelling
      Object.keys(americanToBritishSpelling).forEach((us) => {
        const uk = americanToBritishSpelling[us];
        const pattern = new RegExp(`\\b${this._escape(us)}\\b`, 'gi');
        result = result.replace(pattern, (m) => {
          const fixed = this._preserveCase(m, uk);
          replacements.push(fixed);
          return wrap(fixed);
        });
      });

      // vocab (american-only -> british)
      Object.keys(americanOnly).forEach((us) => {
        const uk = americanOnly[us];
        const pattern = new RegExp(`\\b${this._escape(us)}\\b`, 'gi');
        result = result.replace(pattern, (m) => {
          const fixed = this._preserveCase(m, uk);
          replacements.push(fixed);
          return wrap(fixed);
        });
      });

      // time 12:15 -> 12.15
      result = result.replace(/\b(\d{1,2}):(\d{2})\b/g, (m, h, mm) => {
        const fixed = `${h}.${mm}`;
        replacements.push(fixed);
        return wrap(fixed);
      });

    } else if (locale === 'british-to-american') {
      // titles (invert)
      Object.keys(americanToBritishTitles).forEach((us) => {
        const uk = americanToBritishTitles[us];
        const pattern = new RegExp(`\\b${this._escape(uk)}\\b`, 'gi');
        result = result.replace(pattern, (m) => {
          const fixed = this._capitalise(us);
          replacements.push(fixed);
          return wrap(fixed);
        });
      });

      // spelling (invert)
      Object.keys(americanToBritishSpelling).forEach((us) => {
        const uk = americanToBritishSpelling[us];
        const pattern = new RegExp(`\\b${this._escape(uk)}\\b`, 'gi');
        result = result.replace(pattern, (m) => {
          const fixed = this._preserveCase(m, us);
          replacements.push(fixed);
          return wrap(fixed);
        });
      });

      // vocab (british-only -> american)
      Object.keys(britishOnly).forEach((uk) => {
        const us = britishOnly[uk];
        const pattern = new RegExp(`\\b${this._escape(uk)}\\b`, 'gi');
        result = result.replace(pattern, (m) => {
          const fixed = this._preserveCase(m, us);
          replacements.push(fixed);
          return wrap(fixed);
        });
      });

      // time 12.15 -> 12:15
      result = result.replace(/\b(\d{1,2})\.(\d{2})\b/g, (m, h, mm) => {
        const fixed = `${h}:${mm}`;
        replacements.push(fixed);
        return wrap(fixed);
      });

    } else {
      return { error: 'Invalid value for locale field' };
    }

    if (result === original) {
      return { text: original, translation: 'Everything looks good to me!' };
    }

    return { text: original, translation: result };
  }

  _escape(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  _preserveCase(sample, replacement) {
    if (sample[0] === sample[0].toUpperCase()) {
      return replacement[0].toUpperCase() + replacement.slice(1);
    }
    return replacement;
  }

  _capitalise(s) {
    if (!s) return s;
    return s[0].toUpperCase() + s.slice(1);
  }
}

module.exports = Translator;
