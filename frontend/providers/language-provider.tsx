"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import { translations, type Language, type Translations } from "@/lib/i18n/translations";
import type { RiskLevel } from "@/types";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (path: string, params?: Record<string, string | number>) => string;
  translations: Translations;
  formatRiskLabel: (level: RiskLevel | string) => string;
  formatDateLocalized: (dateString: string) => string;
  formatRelativeTimeLocalized: (dateString: string) => string;
  formatFieldNameLocalized: (field: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "mdrp_language";

// Clinical marker localized names map
const FIELD_NAMES_HI: Record<string, string> = {
  age: "आयु (Age)",
  sex: "लिंग (Gender)",
  preg: "गर्भावस्था (Pregnancies)",
  height_cm: "ऊंचाई (Height cm)",
  weight_kg: "वजन (Weight kg)",
  bmi: "बीएमआई (BMI)",
  systolic_bp: "सिस्टोलिक रक्तचाप (BP)",
  diastolic_bp: "डायस्टोलिक रक्तचाप (BP)",
  thalach: "अधिकतम हृदय गति (Heart Rate)",
  trestbps: "विश्राम रक्तचाप (Resting BP)",
  glucose: "फास्टिंग ग्लूकोज (Fasting)",
  bgr: "रैंडम ग्लूकोज (Post-Meal)",
  hba1c: "एचबीए1सी (HbA1c)",
  insulin: "सीरम इंसुलिन (Insulin)",
  chol: "कुल कोलेस्ट्रॉल (Cholesterol)",
  ldl: "एलडीएल कोलेस्ट्रॉल (LDL)",
  hdl: "एचडीएल कोलेस्ट्रॉल (HDL)",
  triglycerides: "ट्राइग्लिसराइड्स (Triglycerides)",
  sc: "सीरम क्रिएटिनिन (Creatinine)",
  bu: "ब्लड यूरिया (Blood Urea)",
  sod: "सोडियम (Sodium)",
  pot: "पोटेशियम (Potassium)",
  egfr: "ईजीएफआर (eGFR)",
  htn: "उच्च रक्तचाप (Hypertension)",
  dm: "मधुमेह (Diabetes)",
  cad: "कोरोनरी धमनी रोग (CAD)",
  appet: "भूख (Appetite)",
  pe: "पैरों में सूजन (Pedal Edema)",
  ane: "एनीमिया (Anemia)",
  cp: "सीने में दर्द (Chest Pain)",
  fbs: "फास्टिंग शुगर > 120",
  restecg: "विश्राम ईसीजी (ECG)",
  exang: "व्यायाम एनजाइना (Angina)",
  oldpeak: "एसटी डिप्रेशन (ST Depression)",
  slope: "एसटी स्लोप (Slope)",
  ca: "प्रमुख वाहिकाएं (Major Vessels)",
  thal: "थैलेसीमिया (Thalassemia)",
};

const FIELD_NAMES_EN: Record<string, string> = {
  age: "Age",
  sex: "Gender",
  preg: "Pregnancies",
  height_cm: "Height (cm)",
  weight_kg: "Weight (kg)",
  bmi: "BMI",
  systolic_bp: "Systolic BP",
  diastolic_bp: "Diastolic BP",
  thalach: "Max Heart Rate",
  trestbps: "Resting BP",
  glucose: "Fasting Glucose",
  bgr: "Post-Prandial Glucose",
  hba1c: "HbA1c",
  insulin: "Insulin",
  chol: "Total Cholesterol",
  ldl: "LDL",
  hdl: "HDL",
  triglycerides: "Triglycerides",
  sc: "Serum Creatinine",
  bu: "Blood Urea",
  sod: "Sodium",
  pot: "Potassium",
  egfr: "eGFR",
  htn: "Hypertension",
  dm: "Diabetes",
  cad: "Coronary Artery Disease",
  appet: "Appetite",
  pe: "Pedal Edema",
  ane: "Anemia",
  cp: "Chest Pain Type",
  fbs: "Fasting Blood Sugar > 120",
  restecg: "Resting ECG",
  exang: "Exercise-Induced Angina",
  oldpeak: "ST Depression",
  slope: "Slope",
  ca: "Major Vessels",
  thal: "Thalassemia",
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === "undefined") return "en";
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
      if (saved === "en" || saved === "hi") return saved;
      const browserLang = navigator.language?.toLowerCase() || "";
      if (browserLang.startsWith("hi")) return "hi";
    } catch {
      // localStorage not accessible
    }
    return "en";
  });

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
    }
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
      if (typeof document !== "undefined") {
        document.documentElement.lang = lang;
        document.cookie = `mdrp_language=${lang}; path=/; max-age=31536000; SameSite=Lax`;
      }
    } catch {
      // Ignore
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "en" ? "hi" : "en");
  }, [language, setLanguage]);

  // Nested property lookup with fallback and token replacement
  const t = useCallback(
    (path: string, params?: Record<string, string | number>): string => {
      const keys = path.split(".");
      let current: unknown = translations[language];
      let fallback: unknown = translations.en;

      for (const k of keys) {
        if (current && typeof current === "object" && k in current) {
          current = (current as Record<string, unknown>)[k];
        } else {
          current = undefined;
        }

        if (fallback && typeof fallback === "object" && k in fallback) {
          fallback = (fallback as Record<string, unknown>)[k];
        } else {
          fallback = undefined;
        }
      }

      let result = typeof current === "string" ? current : typeof fallback === "string" ? fallback : path;

      if (params) {
        Object.entries(params).forEach(([paramKey, paramValue]) => {
          result = result.replace(new RegExp(`\\{${paramKey}\\}`, "g"), String(paramValue));
        });
      }

      return result;
    },
    [language]
  );

  const formatRiskLabel = useCallback(
    (level: RiskLevel | string): string => {
      const currentTrans = translations[language].predictionResult.riskLevels;
      switch (level?.toLowerCase()) {
        case "low":
          return currentTrans.low;
        case "moderate":
          return currentTrans.moderate;
        case "high":
          return currentTrans.high;
        case "critical":
          return currentTrans.critical;
        default:
          return String(level);
      }
    },
    [language]
  );

  const formatDateLocalized = useCallback(
    (dateString: string): string => {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return dateString;
      const locale = language === "hi" ? "hi-IN" : "en-US";
      return date.toLocaleDateString(locale, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    },
    [language]
  );

  const formatRelativeTimeLocalized = useCallback(
    (dateString: string): string => {
      const now = new Date();
      const date = new Date(dateString);
      const diffMs = now.getTime() - date.getTime();
      const diffSec = Math.floor(diffMs / 1000);
      const diffMin = Math.floor(diffSec / 60);
      const diffHour = Math.floor(diffMin / 60);
      const diffDay = Math.floor(diffHour / 24);

      if (language === "hi") {
        if (diffSec < 60) return "अभी-अभी";
        if (diffMin < 60) return `${diffMin} मिनट पहले`;
        if (diffHour < 24) return `${diffHour} घंटे पहले`;
        if (diffDay < 7) return `${diffDay} दिन पहले`;
        return formatDateLocalized(dateString);
      }

      if (diffSec < 60) return "just now";
      if (diffMin < 60) return `${diffMin}m ago`;
      if (diffHour < 24) return `${diffHour}h ago`;
      if (diffDay < 7) return `${diffDay}d ago`;
      return formatDateLocalized(dateString);
    },
    [language, formatDateLocalized]
  );

  const formatFieldNameLocalized = useCallback(
    (field: string): string => {
      if (language === "hi") {
        if (FIELD_NAMES_HI[field]) return FIELD_NAMES_HI[field];
      }
      return FIELD_NAMES_EN[field] || field.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
    },
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
      translations: translations[language],
      formatRiskLabel,
      formatDateLocalized,
      formatRelativeTimeLocalized,
      formatFieldNameLocalized,
    }),
    [
      language,
      setLanguage,
      toggleLanguage,
      t,
      formatRiskLabel,
      formatDateLocalized,
      formatRelativeTimeLocalized,
      formatFieldNameLocalized,
    ]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
