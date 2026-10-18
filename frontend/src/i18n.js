import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "Dashboard": "Dashboard",
      "Scan Crop": "Scan Crop",
      "AI Advisory": "AI Advisory",
      "Treatment": "Treatment",
      "Prevention": "Prevention",
      "Fertilizer": "Fertilizer",
      "Listen": "Listen",
      "Scan another leaf": "Scan another leaf",
      "Get AI Treatment Plan": "Get AI Treatment Plan"
    }
  },
  hi: {
    translation: {
      "Dashboard": "डैशबोर्ड",
      "Scan Crop": "फसल स्कैन करें",
      "AI Advisory": "AI सलाह",
      "Treatment": "उपचार",
      "Prevention": "रोकथाम",
      "Fertilizer": "उर्वरक",
      "Listen": "सुने",
      "Scan another leaf": "दूसरी पत्ती स्कैन करें",
      "Get AI Treatment Plan": "AI उपचार योजना प्राप्त करें"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: { escapeValue: false }
  });

export default i18n;