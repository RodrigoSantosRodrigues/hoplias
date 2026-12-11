import i18n from 'i18next';
import AppLocale from '../lang';

const resources = {};
Object.keys(AppLocale).forEach((key) => {
  resources[key] = { translation: AppLocale[key].messages };
});

export function initEditorI18n(locale) {
  if (!i18n.isInitialized) {
    i18n.init({
      lng: locale || 'pt',
      fallbackLng: 'en',
      resources,
      interpolation: { escapeValue: false },
      returnNull: false,
    });
    return i18n;
  }
  if (locale && i18n.language !== locale) {
    i18n.changeLanguage(locale);
  }
  return i18n;
}
