import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslation from './locales/en/translation.json';
import arTranslation from './locales/ar/translation.json';

// Initialize i18next
i18n
    .use(LanguageDetector) // Detect user language
    .use(initReactI18next) // Pass i18n instance to react-i18next
    .init({
        resources: {
            en: {
                translation: enTranslation,
            },
            ar: {
                translation: arTranslation,
            },
        },
        fallbackLng: 'en', // Fallback language
        supportedLngs: ['en', 'ar'], // Supported languages

        debug: false, // Set to true during development for debugging

        interpolation: {
            escapeValue: false, // React already escapes values
        },

        detection: {
            // Order of language detection methods
            order: ['localStorage', 'navigator', 'htmlTag'],

            // Cache user language
            caches: ['localStorage'],

            // Key to store language in localStorage
            lookupLocalStorage: 'i18nextLng',
        },

        react: {
            useSuspense: true, // Use React Suspense for loading translations
        },
    });

export default i18n;
