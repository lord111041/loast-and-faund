import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      logo: "ELIF",
      slogan: "Even Lost, | Found",
      home: "Home",
      lostItems: "Lost Items",
      foundItems: "Found Items",
      report: "Report Item",
      login: "Log in",
      signup: "Sign up",
      reported: "Reported",
      notifications: "Notifications",
      settings: "Settings",
      reportedItems: "Your Reported Items",
      copyright: "© 2024 ELIF. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      contact: "Contact",
      // статусы
      status_lost: "Lost",
      status_found: "Found",
      status_active: "Active",
    },
  },
  ru: {
    translation: {
      logo: "ЭЛИФ",
      slogan: "Даже потерянное | найдено",
      home: "Главная",
      lostItems: "Потерянные вещи",
      foundItems: "Найденные вещи",
      report: "Сообщить о вещи",
      login: "Войти",
      signup: "Регистрация",
      reported: "Сообщённые",
      notifications: "Уведомления",
      settings: "Настройки",
      reportedItems: "Ваши сообщённые вещи",
      copyright: "© 2024 ЭЛИФ. Все права защищены.",
      privacy: "Политика конфиденциальности",
      terms: "Условия использования",
      contact: "Контакты",
      status_lost: "Потерян",
      status_found: "Найден",
      status_active: "Активен",
    },
  },
  uz: {
    translation: {
      logo: "ELIF",
      slogan: "Yo'qolgan ham | Topilgan",
      home: "Bosh sahifa",
      lostItems: "Yo'qolgan narsalar",
      foundItems: "Topilgan narsalar",
      report: "Narsa haqida xabar berish",
      login: "Kirish",
      signup: "Ro'yxatdan o'tish",
      reported: "Xabar qilinganlar",
      notifications: "Bildirishnomalar",
      settings: "Sozlamalar",
      reportedItems: "Sizning xabar qilingan narsalaringiz",
      copyright: "© 2024 ELIF. Barcha huquqlar himoyalangan.",
      privacy: "Maxfiylik siyosati",
      terms: "Foydalanish shartlari",
      contact: "Aloqa",
      status_lost: "Yo'qolgan",
      status_found: "Topilgan",
      status_active: "Faol",
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
    },
    interpolation: { escapeValue: false },
  });

export default i18n;
