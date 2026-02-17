import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend';

i18n
    .use(HttpApi) // Загрузка файлов
    .use(LanguageDetector) // Детектор языка
    .use(initReactI18next) // Интеграция с React
    .init({
        fallbackLng: 'ru', // Язык по умолчанию
        debug: false, //выводит в консоль свои действия если true
        interpolation: {
            escapeValue: false, // React сам защищает от XSS
        },
        backend: {
            loadPath: '/locales/{{lng}}/translation.json', // Путь к файлам
        },
    });

export default i18n;
