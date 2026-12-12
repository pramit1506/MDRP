export type Language = "en" | "hi";

export interface Translations {
  common: {
    appName: string;
    tagline: string;
    loading: string;
    save: string;
    cancel: string;
    back: string;
    next: string;
    submit: string;
    delete: string;
    edit: string;
    retry: string;
    refresh: string;
    search: string;
    close: string;
    download: string;
    print: string;
    exportPdf: string;
    viewAll: string;
    optional: string;
    required: string;
    yes: string;
    no: string;
    error: string;
    success: string;
    warning: string;
    info: string;
    notAvailable: string;
    selectPlaceholder: string;
  };
  nav: {
    dashboard: string;
    predictions: string;
    newPrediction: string;
    history: string;
    uploadPdf: string;
    profile: string;
    settings: string;
    signOut: string;
    signIn: string;
    getStarted: string;
    collapseMenu: string;
    expandMenu: string;
    apiOnline: string;
    apiOffline: string;
    apiConnecting: string;
    toggleTheme: string;
    toggleLanguage: string;
    languageName: string;
  };
  landing: {
    heroBadge: string;
    heroTitlePrefix: string;
    heroTitleHighlight: string;
    heroTitleSuffix: string;
    heroSubtitle: string;
    startAssessment: string;
    viewDemo: string;
    goToDashboard: string;
    statDiseaseModels: string;
    statDiseaseModelsLabel: string;
    statClinicalMarkers: string;
    statClinicalMarkersLabel: string;
    statPdfParsing: string;
    statPdfParsingLabel: string;
    featuresTitle: string;
    featuresSubtitle: string;
    heartTitle: string;
    heartDesc: string;
    diabetesTitle: string;
    diabetesDesc: string;
    kidneyTitle: string;
    kidneyDesc: string;
    benefitsBadge: string;
    benefitsTitle: string;
    benefitsDesc: string;
    benefitsList: string[];
    howItWorksTitle: string;
    howItWorksSubtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    footerCopyright: string;
    footerDisclaimer: string;
  };
  dashboard: {
    greeting: string;
    greetingGuest: string;
    predictionSummary: string;
    noPredictionsPrompt: string;
    newPredictionBtn: string;
    quickActionNew: string;
    quickActionUpload: string;
    quickActionHistory: string;
    quickActionProfile: string;
    statTotal: string;
    statTotalSub: string;
    statHeart: string;
    statHeartSub: string;
    statDiabetes: string;
    statDiabetesSub: string;
    statKidney: string;
    statKidneySub: string;
    chartTrendsTitle: string;
    chartTrendsDesc: string;
    chartTrendsEmpty: string;
    chartConditionTitle: string;
    chartConditionDesc: string;
    chartConditionEmpty: string;
    recentTitle: string;
    recentDesc: string;
    recentEmptyTitle: string;
    recentEmptyDesc: string;
    recentEmptyBtn: string;
  };
  predictionForm: {
    title: string;
    subtitle: string;
    prefillBadge: string;
    prefillNote: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    step5Title: string;
    step5Desc: string;
    patientName: string;
    patientNamePlaceholder: string;
    age: string;
    agePlaceholder: string;
    ageTooltip: string;
    gender: string;
    genderPlaceholder: string;
    male: string;
    female: string;
    pregnancies: string;
    pregnanciesTooltip: string;
    height: string;
    heightTooltip: string;
    weight: string;
    weightTooltip: string;
    calculatedBmi: string;
    bmiUnderweight: string;
    bmiNormal: string;
    bmiOverweight: string;
    bmiObese: string;
    bmiDirect: string;
    bmiTooltip: string;
    restingBp: string;
    restingBpTooltip: string;
    maxHeartRate: string;
    maxHeartRateTooltip: string;
    cholesterol: string;
    cholesterolTooltip: string;
    fastingSugarHigh: string;
    fastingSugarHighTooltip: string;
    fastingGlucose: string;
    fastingGlucoseTooltip: string;
    postPrandialGlucose: string;
    postPrandialGlucoseTooltip: string;
    hba1c: string;
    hba1cTooltip: string;
    insulin: string;
    insulinTooltip: string;
    creatinine: string;
    creatinineTooltip: string;
    egfr: string;
    egfrTooltip: string;
    bloodUrea: string;
    bloodUreaTooltip: string;
    sodium: string;
    sodiumTooltip: string;
    potassium: string;
    potassiumTooltip: string;
    chestPainType: string;
    chestPainTypical: string;
    chestPainAtypical: string;
    chestPainNonAnginal: string;
    chestPainAsymptomatic: string;
    restingEcg: string;
    restingEcgNormal: string;
    restingEcgStt: string;
    restingEcgLvh: string;
    exerciseAngina: string;
    stDepression: string;
    stDepressionTooltip: string;
    stSlope: string;
    stSlopeUpsloping: string;
    stSlopeFlat: string;
    stSlopeDownsloping: string;
    majorVessels: string;
    majorVesselsTooltip: string;
    thalassemia: string;
    thalNormal: string;
    thalFixed: string;
    thalReversible: string;
    hypertensionHistory: string;
    diabetesHistory: string;
    cadHistory: string;
    appetite: string;
    appetiteGood: string;
    appetitePoor: string;
    pedalEdema: string;
    anemia: string;
    reviewTitle: string;
    reviewDesc: string;
    reviewBasic: string;
    reviewVitals: string;
    reviewLab: string;
    reviewHistory: string;
    submitPrediction: string;
    calculating: string;
    successMessage: string;
  };
  predictionResult: {
    title: string;
    subtitle: string;
    backBtn: string;
    riskScores: string;
    riskScoreSubtitle: string;
    heartRisk: string;
    diabetesRisk: string;
    kidneyRisk: string;
    scoreBreakdownTitle: string;
    scoreBreakdownSubtitle: string;
    mlModel: string;
    clinicalScore: string;
    blendedResult: string;
    compositeRisk: string;
    shapTitle: string;
    shapSubtitle: string;
    topFactors: string;
    increasesRisk: string;
    decreasesRisk: string;
    riskSummary: string;
    usedDefaultsNote: string;
    riskLevels: {
      low: string;
      moderate: string;
      high: string;
      critical: string;
    };
  };
  aiSuggestions: {
    title: string;
    subtitle: string;
    aiBadge: string;
    clinicalBadge: string;
    topPriority: string;
    categories: {
      diet: string;
      physical: string;
      monitoring: string;
      habits: string;
    };
    priorities: {
      high: string;
      medium: string;
      low: string;
    };
    actionItems: string;
    habitChecklist: string;
    habitChecklistDesc: string;
    disclaimerTitle: string;
    disclaimerText: string;
  };
  whatIf: {
    title: string;
    subtitle: string;
    presetsTitle: string;
    presetWeightLoss: string;
    presetBpControl: string;
    presetCombined: string;
    presetReset: string;
    weightSlider: string;
    bpSlider: string;
    glucoseSlider: string;
    hba1cSlider: string;
    cholSlider: string;
    ldlSlider: string;
    baseline: string;
    projected: string;
    potentialReduction: string;
    milestonesTitle: string;
    calculating: string;
  };
  history: {
    title: string;
    count: string;
    newPrediction: string;
    searchPlaceholder: string;
    sortAsc: string;
    sortDesc: string;
    viewTable: string;
    viewGrid: string;
    tableDate: string;
    tableRiskLevel: string;
    tableHeart: string;
    tableDiabetes: string;
    tableKidney: string;
    tableActions: string;
    deleteTitle: string;
    deleteConfirm: string;
    emptyTitle: string;
    emptySearchTitle: string;
    emptyDesc: string;
    emptySearchDesc: string;
    runFirstBtn: string;
    viewDetails: string;
    deleteBtn: string;
    pageOf: string;
    previous: string;
    next: string;
    notFoundTitle: string;
    notFoundDesc: string;
  };
  upload: {
    title: string;
    subtitle: string;
    bannerTitle: string;
    bannerDesc: string;
    dropActive: string;
    dropPrompt: string;
    dropSubtext: string;
    readyUpload: string;
    extracting: string;
    uploadingPdf: string;
    aiParsing: string;
    failedTitle: string;
    retryBtn: string;
    completeTitle: string;
    fieldsExtracted: string;
    geminiBadge: string;
    patternBadge: string;
    noValuesExtracted: string;
    useValuesBtn: string;
    uploadAnotherBtn: string;
    extractBtn: string;
  };
  settings: {
    title: string;
    subtitle: string;
    appearanceTitle: string;
    appearanceDesc: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
    languageTitle: string;
    languageDesc: string;
    languageEnglish: string;
    languageHindi: string;
    backendTitle: string;
    backendDesc: string;
    uptime: string;
    modelsLoaded: string;
    modelsStatus: string;
    ready: string;
    notReady: string;
    notificationsTitle: string;
    notificationsDesc: string;
    notifPredictionComplete: string;
    notifPredictionDesc: string;
    notifPdfParsed: string;
    notifPdfDesc: string;
    notifRiskAlerts: string;
    notifRiskDesc: string;
    privacyTitle: string;
    privacyDesc: string;
    storeHistory: string;
    storeHistoryDesc: string;
    disclaimerTitle: string;
    disclaimerText: string;
  };
  notifications: {
    title: string;
    markAllRead: string;
    emptyTitle: string;
    emptyDesc: string;
    unreadCount: string;
  };
  errors: {
    notFoundCode: string;
    notFoundTitle: string;
    notFoundDesc: string;
    goHome: string;
    goBack: string;
    boundaryTitle: string;
    boundaryDesc: string;
    tryAgain: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    common: {
      appName: "MDRP",
      tagline: "Multi Disease Risk Prediction Platform",
      loading: "Loading...",
      save: "Save",
      cancel: "Cancel",
      back: "Back",
      next: "Next",
      submit: "Submit",
      delete: "Delete",
      edit: "Edit",
      retry: "Retry",
      refresh: "Refresh",
      search: "Search",
      close: "Close",
      download: "Download",
      print: "Print",
      exportPdf: "Export PDF",
      viewAll: "View all",
      optional: "optional",
      required: "required",
      yes: "Yes",
      no: "No",
      error: "Error",
      success: "Success",
      warning: "Warning",
      info: "Info",
      notAvailable: "N/A",
      selectPlaceholder: "Select an option",
    },
    nav: {
      dashboard: "Dashboard",
      predictions: "Predictions",
      newPrediction: "New Prediction",
      history: "History",
      uploadPdf: "Upload PDF",
      profile: "Profile",
      settings: "Settings",
      signOut: "Sign Out",
      signIn: "Sign In",
      getStarted: "Get Started",
      collapseMenu: "Collapse sidebar",
      expandMenu: "Expand sidebar",
      apiOnline: "API Online",
      apiOffline: "API Offline",
      apiConnecting: "Connecting...",
      toggleTheme: "Toggle theme",
      toggleLanguage: "Switch Language",
      languageName: "English",
    },
    landing: {
      heroBadge: "AI-Powered Health Risk Assessment",
      heroTitlePrefix: "Know Your",
      heroTitleHighlight: "Health Risks",
      heroTitleSuffix: "Before They Know You",
      heroSubtitle:
        "Predict your risk for heart disease, diabetes, and kidney disease using advanced machine learning combined with clinical scoring — all from a single blood test panel.",
      startAssessment: "Start Free Assessment",
      viewDemo: "View Demo Dashboard",
      goToDashboard: "Go to Dashboard",
      statDiseaseModels: "4",
      statDiseaseModelsLabel: "Disease Models",
      statClinicalMarkers: "40+",
      statClinicalMarkersLabel: "Clinical Markers",
      statPdfParsing: "AI",
      statPdfParsingLabel: "PDF Lab Parsing",
      featuresTitle: "Comprehensive Disease Risk Analysis",
      featuresSubtitle: "Three specialized ML models, one unified platform",
      heartTitle: "Heart Disease Risk",
      heartDesc:
        "Assess cardiovascular risk using 13+ clinical markers including ECG patterns, cholesterol levels, and blood pressure.",
      diabetesTitle: "Diabetes Risk",
      diabetesDesc:
        "Predict diabetes probability using HbA1c, fasting glucose, insulin levels, and metabolic indicators.",
      kidneyTitle: "Kidney Disease Risk",
      kidneyDesc:
        "Evaluate renal health through creatinine, eGFR, blood urea, electrolytes, and clinical symptoms.",
      benefitsBadge: "Everything Included",
      benefitsTitle: "Professional-Grade Health Intelligence",
      benefitsDesc:
        "Built on production ML models trained on clinical datasets. Every prediction is transparent, explainable, and backed by both machine learning and clinical risk scoring.",
      benefitsList: [
        "ML + Clinical risk scoring (blended ensemble)",
        "SHAP-powered explainability",
        "PDF lab report parsing with AI",
        "Complete prediction history",
        "Export & share results",
        "Dark mode & mobile-ready",
      ],
      howItWorksTitle: "How It Works",
      howItWorksSubtitle: "Get your risk assessment in 3 simple steps",
      step1Title: "Enter Your Data",
      step1Desc:
        "Input lab values manually or upload a PDF report for automatic extraction.",
      step2Title: "AI Analysis",
      step2Desc:
        "Our ensemble model combines ML predictions with clinical risk scoring algorithms.",
      step3Title: "Get Insights",
      step3Desc:
        "Receive detailed risk scores, visual breakdowns, and personalized recommendations.",
      footerCopyright:
        "© 2026 Multi Disease Risk Prediction Platform. For educational and informational purposes only.",
      footerDisclaimer: "Not a substitute for professional medical advice.",
    },
    dashboard: {
      greeting: "Good day, {name} 👋",
      greetingGuest: "Good day 👋",
      predictionSummary: "You have {count} prediction{plural} on record.",
      noPredictionsPrompt: "Run your first disease risk prediction to get started.",
      newPredictionBtn: "New Prediction",
      quickActionNew: "New Prediction",
      quickActionUpload: "Upload PDF",
      quickActionHistory: "View History",
      quickActionProfile: "Account Profile",
      statTotal: "Total Predictions",
      statTotalSub: "All time",
      statHeart: "Avg Heart Risk",
      statHeartSub: "Across all predictions",
      statDiabetes: "Avg Diabetes Risk",
      statDiabetesSub: "Across all predictions",
      statKidney: "Avg Kidney Risk",
      statKidneySub: "Across all predictions",
      chartTrendsTitle: "Risk Score Trends",
      chartTrendsDesc: "Your last {count} predictions",
      chartTrendsEmpty: "Run more predictions to see trends",
      chartConditionTitle: "Health Condition Distribution",
      chartConditionDesc: "From most recent prediction",
      chartConditionEmpty: "Run a prediction to see condition analysis",
      recentTitle: "Recent Predictions",
      recentDesc: "Your latest health assessments",
      recentEmptyTitle: "No predictions yet",
      recentEmptyDesc:
        "Start your first disease risk assessment to see your results here.",
      recentEmptyBtn: "Run First Prediction",
    },
    predictionForm: {
      title: "New Risk Prediction",
      subtitle:
        "Enter your health data below. All fields are optional — more data means more accurate predictions.",
      prefillBadge: "Pre-filled from PDF",
      prefillNote:
        "Lab values have been pre-filled from your uploaded PDF. Review and adjust as needed.",
      step1Title: "Basic Info",
      step1Desc: "Personal details",
      step2Title: "Vital Signs",
      step2Desc: "Blood pressure & vitals",
      step3Title: "Lab Results",
      step3Desc: "Blood work values",
      step4Title: "Medical History",
      step4Desc: "Conditions & symptoms",
      step5Title: "Review",
      step5Desc: "Submit prediction",
      patientName: "Full Name",
      patientNamePlaceholder: "e.g. John Doe",
      age: "Age",
      agePlaceholder: "25",
      ageTooltip: "Your current age in years",
      gender: "Gender",
      genderPlaceholder: "Select gender",
      male: "Male",
      female: "Female",
      pregnancies: "Number of Pregnancies",
      pregnanciesTooltip: "Number of times pregnant (used for diabetes risk)",
      height: "Height",
      heightTooltip: "Your height in centimeters",
      weight: "Weight",
      weightTooltip: "Your weight in kilograms",
      calculatedBmi: "Calculated BMI",
      bmiUnderweight: "Underweight",
      bmiNormal: "Normal",
      bmiOverweight: "Overweight",
      bmiObese: "Obese",
      bmiDirect: "BMI",
      bmiTooltip: "Body Mass Index (kg/m²)",
      restingBp: "Resting Blood Pressure",
      restingBpTooltip: "Systolic blood pressure at rest in mm Hg",
      maxHeartRate: "Maximum Heart Rate",
      maxHeartRateTooltip: "Maximum heart rate achieved (bpm)",
      cholesterol: "Total Cholesterol",
      cholesterolTooltip: "Serum cholesterol in mg/dL",
      fastingSugarHigh: "Fasting Blood Sugar > 120 mg/dL",
      fastingSugarHighTooltip: "Is fasting blood sugar higher than 120 mg/dL?",
      fastingGlucose: "Fasting Glucose",
      fastingGlucoseTooltip: "Fasting plasma glucose in mg/dL",
      postPrandialGlucose: "Random / Post-Meal Glucose",
      postPrandialGlucoseTooltip: "Random blood glucose in mg/dL",
      hba1c: "HbA1c",
      hba1cTooltip: "Glycated hemoglobin percentage (%)",
      insulin: "Insulin",
      insulinTooltip: "2-hour serum insulin in µU/mL",
      creatinine: "Serum Creatinine",
      creatinineTooltip: "Serum creatinine level in mg/dL",
      egfr: "eGFR",
      egfrTooltip: "Estimated Glomerular Filtration Rate in mL/min/1.73m²",
      bloodUrea: "Blood Urea",
      bloodUreaTooltip: "Blood urea nitrogen in mg/dL",
      sodium: "Sodium",
      sodiumTooltip: "Serum sodium level in mEq/L",
      potassium: "Potassium",
      potassiumTooltip: "Serum potassium level in mEq/L",
      chestPainType: "Chest Pain Type",
      chestPainTypical: "Typical Angina",
      chestPainAtypical: "Atypical Angina",
      chestPainNonAnginal: "Non-anginal Pain",
      chestPainAsymptomatic: "Asymptomatic",
      restingEcg: "Resting ECG",
      restingEcgNormal: "Normal",
      restingEcgStt: "ST-T wave abnormality",
      restingEcgLvh: "Left ventricular hypertrophy",
      exerciseAngina: "Exercise-Induced Angina",
      stDepression: "ST Depression (Oldpeak)",
      stDepressionTooltip: "ST depression induced by exercise relative to rest",
      stSlope: "ST Slope",
      stSlopeUpsloping: "Upsloping",
      stSlopeFlat: "Flat",
      stSlopeDownsloping: "Downsloping",
      majorVessels: "Major Vessels Colored (0-3)",
      majorVesselsTooltip: "Number of major vessels (0-3) colored by flourosopy",
      thalassemia: "Thalassemia",
      thalNormal: "Normal",
      thalFixed: "Fixed Defect",
      thalReversible: "Reversible Defect",
      hypertensionHistory: "Hypertension (High BP)",
      diabetesHistory: "Diabetes History",
      cadHistory: "Coronary Artery Disease",
      appetite: "Appetite",
      appetiteGood: "Good",
      appetitePoor: "Poor",
      pedalEdema: "Pedal Edema (Swelling)",
      anemia: "Anemia",
      reviewTitle: "Review Your Health Data",
      reviewDesc: "Verify the entered information before generating AI predictions.",
      reviewBasic: "Basic Details",
      reviewVitals: "Vital Signs",
      reviewLab: "Lab Markers",
      reviewHistory: "Medical History",
      submitPrediction: "Calculate Disease Risk",
      calculating: "Analyzing Clinical Markers...",
      successMessage: "Risk prediction calculated successfully!",
    },
    predictionResult: {
      title: "Risk Assessment Results",
      subtitle: "Multi-model clinical risk prediction and AI insights",
      backBtn: "Back to Prediction",
      riskScores: "Predicted Disease Risks",
      riskScoreSubtitle: "Ensemble scores combining ML and clinical guidelines",
      heartRisk: "Heart Disease Risk",
      diabetesRisk: "Diabetes Risk",
      kidneyRisk: "Kidney Disease Risk",
      scoreBreakdownTitle: "Score Methodology Breakdown",
      scoreBreakdownSubtitle: "Machine Learning (60%) + Clinical Risk Rules (40%)",
      mlModel: "ML Model Score",
      clinicalScore: "Clinical Score",
      blendedResult: "Blended Score",
      compositeRisk: "Overall Composite Risk",
      shapTitle: "Feature Contributions (SHAP)",
      shapSubtitle: "Key clinical indicators influencing your risk predictions",
      topFactors: "Primary Risk Drivers",
      increasesRisk: "Increases Risk",
      decreasesRisk: "Protective Factor",
      riskSummary: "Clinical Explanation Summary",
      usedDefaultsNote: "Default clinical median values were used for omitted markers.",
      riskLevels: {
        low: "Low Risk",
        moderate: "Moderate Risk",
        high: "High Risk",
        critical: "Critical Risk",
      },
    },
    aiSuggestions: {
      title: "AI Health & Lifestyle Suggestions",
      subtitle: "Personalized actionable recommendations based on your risk profile",
      aiBadge: "Gemini AI Generated",
      clinicalBadge: "Clinical Rule Engine",
      topPriority: "Key Action Priority",
      categories: {
        diet: "Diet & Nutrition",
        physical: "Physical Activity",
        monitoring: "Routine Monitoring",
        habits: "Daily Habits & Wellness",
      },
      priorities: {
        high: "High Priority",
        medium: "Recommended",
        low: "General Wellness",
      },
      actionItems: "Suggested Action Steps",
      habitChecklist: "Lifestyle Habit Tracker",
      habitChecklistDesc: "Check off habits as you integrate them into your routine",
      disclaimerTitle: "Medical Disclaimer",
      disclaimerText:
        "These recommendations are generated for educational and wellness guidance only. Always consult a qualified physician or healthcare provider for medical diagnosis and treatment plans.",
    },
    whatIf: {
      title: "Interactive What-If Risk Simulator",
      subtitle: "See how targeted lifestyle and biometric improvements reduce your risk",
      presetsTitle: "Quick Intervention Presets",
      presetWeightLoss: "5% Weight Loss",
      presetBpControl: "Optimal BP Control",
      presetCombined: "Combined Lifestyle",
      presetReset: "Reset to Baseline",
      weightSlider: "Weight (kg)",
      bpSlider: "Systolic Blood Pressure (mm Hg)",
      glucoseSlider: "Fasting Glucose (mg/dL)",
      hba1cSlider: "HbA1c (%)",
      cholSlider: "Total Cholesterol (mg/dL)",
      ldlSlider: "LDL Cholesterol (mg/dL)",
      baseline: "Baseline",
      projected: "Projected",
      potentialReduction: "Potential Risk Reduction",
      milestonesTitle: "Achievable Health Milestones",
      calculating: "Simulating risk delta...",
    },
    history: {
      title: "Prediction History",
      count: "{count} total prediction{plural}",
      newPrediction: "New Prediction",
      searchPlaceholder: "Search by risk level or value...",
      sortAsc: "Oldest first",
      sortDesc: "Newest first",
      viewTable: "Table view",
      viewGrid: "Grid view",
      tableDate: "Date & Time",
      tableRiskLevel: "Overall Level",
      tableHeart: "Heart Risk",
      tableDiabetes: "Diabetes Risk",
      tableKidney: "Kidney Risk",
      tableActions: "Actions",
      deleteTitle: "Delete Prediction",
      deleteConfirm: "Are you sure you want to delete this prediction? This action cannot be undone.",
      emptyTitle: "No predictions yet",
      emptySearchTitle: "No matching predictions",
      emptyDesc: "Run your first disease risk assessment to see your history here.",
      emptySearchDesc: "Try a different search term or clear the filter.",
      runFirstBtn: "Run First Prediction",
      viewDetails: "View Details",
      deleteBtn: "Delete",
      pageOf: "Page {current} of {total}",
      previous: "Previous",
      next: "Next",
      notFoundTitle: "Prediction Not Found",
      notFoundDesc: "This prediction may have been deleted or does not exist.",
    },
    upload: {
      title: "Upload Medical Lab Report",
      subtitle: "Upload a PDF lab report to automatically extract health values for prediction.",
      bannerTitle: "AI-Powered Extraction",
      bannerDesc:
        "We use Google Gemini AI to intelligently extract lab values. Supports blood panels, metabolic reports, and more. Max 10MB PDF only.",
      dropActive: "Drop it here!",
      dropPrompt: "Drag & drop your PDF",
      dropSubtext: "or click to browse — PDF only, max 10MB",
      readyUpload: "Ready to upload",
      extracting: "Extracting lab values...",
      uploadingPdf: "Uploading PDF...",
      aiParsing: "AI is parsing your report...",
      failedTitle: "Extraction Failed",
      retryBtn: "Retry",
      completeTitle: "Extraction Complete",
      fieldsExtracted: "{count} fields extracted via",
      geminiBadge: "Gemini AI",
      patternBadge: "Pattern Matching",
      noValuesExtracted: "No values could be extracted from this PDF.",
      useValuesBtn: "Use These Values for Prediction",
      uploadAnotherBtn: "Upload Another",
      extractBtn: "Extract Lab Values",
    },
    settings: {
      title: "Settings",
      subtitle: "Customize your experience and preferences.",
      appearanceTitle: "Appearance",
      appearanceDesc: "Choose how MDRP looks on your device",
      themeLight: "Light",
      themeDark: "Dark",
      themeSystem: "System",
      languageTitle: "Language / भाषा",
      languageDesc: "Choose your preferred language across the entire platform",
      languageEnglish: "English",
      languageHindi: "हिन्दी (Hindi)",
      backendTitle: "Backend Connection",
      backendDesc: "Status of the MDRP prediction API",
      uptime: "Uptime",
      modelsLoaded: "Models Loaded",
      modelsStatus: "ML prediction models status",
      ready: "Ready",
      notReady: "Not Ready",
      notificationsTitle: "Notifications",
      notificationsDesc: "Manage how you receive in-app alerts and updates",
      notifPredictionComplete: "Prediction Complete",
      notifPredictionDesc: "Get notified when a prediction finishes",
      notifPdfParsed: "PDF Parsed",
      notifPdfDesc: "Get notified when lab report extraction completes",
      notifRiskAlerts: "High Risk Alerts",
      notifRiskDesc: "Alert me when risk scores exceed 50%",
      privacyTitle: "Privacy & Data",
      privacyDesc: "Control how your data is used",
      storeHistory: "Store Prediction History",
      storeHistoryDesc: "Save predictions to your account for future reference",
      disclaimerTitle: "Data Disclaimer",
      disclaimerText:
        "Your health data is encrypted and secured by Clerk. MDRP does not share your data with third parties. Predictions are stored server-side and associated with your account. You can delete predictions at any time from the History page.",
    },
    notifications: {
      title: "Notifications",
      markAllRead: "Mark all as read",
      emptyTitle: "No notifications",
      emptyDesc: "You're all caught up! New alerts will appear here.",
      unreadCount: "{count} unread",
    },
    errors: {
      notFoundCode: "404",
      notFoundTitle: "Page Not Found",
      notFoundDesc: "The page you're looking for doesn't exist or has been moved.",
      goHome: "Dashboard",
      goBack: "Go Back",
      boundaryTitle: "Something went wrong",
      boundaryDesc: "An unexpected error occurred. Please try again.",
      tryAgain: "Try Again",
    },
  },
  hi: {
    common: {
      appName: "MDRP",
      tagline: "मल्टी-डिजीज रिस्क प्रेडिक्शन प्लेटफॉर्म",
      loading: "लोड हो रहा है...",
      save: "सहेजें",
      cancel: "रद्द करें",
      back: "वापस जाएं",
      next: "आगे बढ़ें",
      submit: "जमा करें",
      delete: "हटाएं",
      edit: "संपादित करें",
      retry: "पुनः प्रयास करें",
      refresh: "ताज़ा करें",
      search: "खोजें",
      close: "बंद करें",
      download: "डाउनलोड करें",
      print: "प्रिंट करें",
      exportPdf: "पीडीएफ निर्यात करें",
      viewAll: "सभी देखें",
      optional: "वैकल्पिक",
      required: "अनिवार्य",
      yes: "हाँ",
      no: "नहीं",
      error: "त्रुटि",
      success: "सफलता",
      warning: "चेतावनी",
      info: "जानकारी",
      notAvailable: "अनुपलब्ध",
      selectPlaceholder: "एक विकल्प चुनें",
    },
    nav: {
      dashboard: "डैशबोर्ड",
      predictions: "पूर्वानुमान",
      newPrediction: "नया पूर्वानुमान",
      history: "इतिहास",
      uploadPdf: "पीडीएफ अपलोड",
      profile: "प्रोफ़ाइल",
      settings: "सेटिंग्स",
      signOut: "लॉग आउट",
      signIn: "लॉग इन",
      getStarted: "शुरू करें",
      collapseMenu: "साइडबार समेटें",
      expandMenu: "साइडबार फैलाएं",
      apiOnline: "एपीआई ऑनलाइन",
      apiOffline: "एपीआई ऑफलाइन",
      apiConnecting: "कनेक्ट हो रहा है...",
      toggleTheme: "थीम बदलें",
      toggleLanguage: "भाषा बदलें",
      languageName: "हिन्दी",
    },
    landing: {
      heroBadge: "एआई-संचालित स्वास्थ्य जोखिम मूल्यांकन",
      heroTitlePrefix: "पहचानें अपने",
      heroTitleHighlight: "स्वास्थ्य जोखिम",
      heroTitleSuffix: "समय रहते",
      heroSubtitle:
        "उन्नत मशीन लर्निंग और क्लिनिकल स्कोरिंग के समन्वय से हृदय रोग, मधुमेह (डायबिटीज), और गुर्दा (किडनी) रोग के जोखिम का सटीक पूर्वानुमान प्राप्त करें — केवल एक रक्त जांच रिपोर्ट से।",
      startAssessment: "निःशुल्क जांच शुरू करें",
      viewDemo: "डेमो डैशबोर्ड देखें",
      goToDashboard: "डैशबोर्ड पर जाएं",
      statDiseaseModels: "4",
      statDiseaseModelsLabel: "रोग पूर्वानुमान मॉडल",
      statClinicalMarkers: "40+",
      statClinicalMarkersLabel: "क्लिनिकल बायोमार्कर",
      statPdfParsing: "AI",
      statPdfParsingLabel: "पीडीएफ रिपोर्ट विश्लेषण",
      featuresTitle: "व्यापक स्वास्थ्य जोखिम विश्लेषण",
      featuresSubtitle: "तीन विशेष एमएल मॉडल, एक एकीकृत मंच",
      heartTitle: "हृदय रोग जोखिम",
      heartDesc:
        "ईसीजी, कोलेस्ट्रॉल, और रक्तचाप सहित 13+ क्लिनिकल संकेतकों के आधार पर हृदय स्वास्थ्य का सटीक मूल्यांकन करें।",
      diabetesTitle: "मधुमेह (डायबिटीज) जोखिम",
      diabetesDesc:
        "HbA1c, फास्टिंग ग्लूकोज, इंसुलिन और मेटाबॉलिक संकेतकों से मधुमेह की संभावना का पूर्वानुमान लगाएं।",
      kidneyTitle: "गुर्दा (किडनी) रोग जोखिम",
      kidneyDesc:
        "सीरम क्रिएटिनिन, eGFR, ब्लड यूरिया और इलेक्ट्रोलाइट्स द्वारा गुर्दे की कार्यप्रणाली की जांच करें।",
      benefitsBadge: "सम्पूर्ण स्वास्थ्य सुरक्षा",
      benefitsTitle: "पेशेवर-स्तरीय स्वास्थ्य बुद्धिमत्ता",
      benefitsDesc:
        "प्रमाणित क्लिनिकल डेटासेट पर प्रशिक्षित मशीन लर्निंग मॉडल। प्रत्येक पूर्वानुमान पारदर्शी, व्याख्यात्मक तथा वैज्ञानिक क्लिनिकल दिशानिर्देशों पर आधारित है।",
      benefitsList: [
        "मशीन लर्निंग + क्लिनिकल संयुक्त जोखिम स्कोरिंग",
        "SHAP-संचालित व्याख्यात्मक विश्लेषण",
        "एआई द्वारा स्वचालित पीडीएफ रिपोर्ट वाचन",
        "संपूर्ण पूर्व इतिहास और रिकॉर्ड्स",
        "परिणाम साझा और डाउनलोड करने की सुविधा",
        "डार्क मोड और मोबाइल के अनुकूल",
      ],
      howItWorksTitle: "यह कैसे काम करता है",
      howItWorksSubtitle: "3 आसान चरणों में अपनी स्वास्थ्य रिपोर्ट पाएं",
      step1Title: "जानकारी दर्ज करें",
      step1Desc:
        "लैब रिपोर्ट से मान स्वयं दर्ज करें या पीडीएफ रिपोर्ट अपलोड करें।",
      step2Title: "एआई विश्लेषण",
      step2Desc:
        "हमारा मॉडल मशीन लर्निंग और क्लिनिकल एल्गोरिदम का उपयोग कर गणना करता है।",
      step3Title: "सुझाव प्राप्त करें",
      step3Desc:
        "विस्तृत जोखिम स्कोर, दृश्य विश्लेषण और व्यक्तिगत स्वास्थ्य सुधार सुझाव प्राप्त करें।",
      footerCopyright:
        "© 2026 मल्टी डिजीज रिस्क प्रेडिक्शन प्लेटफॉर्म। केवल शैक्षिक व सूचनात्मक उद्देश्य के लिए।",
      footerDisclaimer: "यह पेशेवर चिकित्सकीय परामर्श का विकल्प नहीं है।",
    },
    dashboard: {
      greeting: "नमस्ते, {name} 👋",
      greetingGuest: "नमस्ते 👋",
      predictionSummary: "आपके पास कुल {count} पूर्वानुमान रिकॉर्ड हैं।",
      noPredictionsPrompt: "प्रारंभ करने के लिए अपना पहला स्वास्थ्य जोखिम पूर्वानुमान चलाएं।",
      newPredictionBtn: "नया पूर्वानुमान",
      quickActionNew: "नया पूर्वानुमान",
      quickActionUpload: "पीडीएफ अपलोड",
      quickActionHistory: "इतिहास देखें",
      quickActionProfile: "खाता प्रोफ़ाइल",
      statTotal: "कुल पूर्वानुमान",
      statTotalSub: "अब तक के कुल",
      statHeart: "औसत हृदय जोखिम",
      statHeartSub: "सभी रिपोर्टों का औसत",
      statDiabetes: "औसत मधुमेह जोखिम",
      statDiabetesSub: "सभी रिपोर्टों का औसत",
      statKidney: "औसत गुर्दा जोखिम",
      statKidneySub: "सभी रिपोर्टों का औसत",
      chartTrendsTitle: "जोखिम स्कोर रुझान",
      chartTrendsDesc: "आपके पिछले {count} पूर्वानुमान",
      chartTrendsEmpty: "रुझान देखने के लिए अधिक परीक्षण चलाएं",
      chartConditionTitle: "स्वास्थ्य स्थिति वितरण",
      chartConditionDesc: "नवीनतम पूर्वानुमान के आधार पर",
      chartConditionEmpty: "विश्लेषण देखने के लिए पूर्वानुमान चलाएं",
      recentTitle: "हालिया पूर्वानुमान",
      recentDesc: "आपके नवीनतम स्वास्थ्य आकलन",
      recentEmptyTitle: "कोई पूर्वानुमान नहीं मिला",
      recentEmptyDesc:
        "यहाँ अपने परिणाम देखने के लिए पहला रोग जोखिम आकलन शुरू करें।",
      recentEmptyBtn: "पहला पूर्वानुमान लगाएं",
    },
    predictionForm: {
      title: "नया रोग जोखिम पूर्वानुमान",
      subtitle:
        "नीचे अपना स्वास्थ्य डेटा दर्ज करें। सभी फ़ील्ड वैकल्पिक हैं — अधिक डेटा अधिक सटीक परिणाम देता है।",
      prefillBadge: "पीडीएफ से स्वतः भरा गया",
      prefillNote:
        "आपकी अपलोड की गई पीडीएफ रिपोर्ट से मान स्वतः भर दिए गए हैं। समीक्षा करें और आवश्यकतानुसार बदलें।",
      step1Title: "बुनियादी जानकारी",
      step1Desc: "व्यक्तिगत विवरण",
      step2Title: "महत्वपूर्ण संकेतक",
      step2Desc: "रक्तचाप और वाइटल्स",
      step3Title: "लैब परिणाम",
      step3Desc: "रक्त जांच के मान",
      step4Title: "चिकित्सा इतिहास",
      step4Desc: "लक्षण और पूर्व स्थितियां",
      step5Title: "समीक्षा एवं पुष्टि",
      step5Desc: "पूर्वानुमान जमा करें",
      patientName: "पूरा नाम",
      patientNamePlaceholder: "उदा. राहुल शर्मा",
      age: "आयु",
      agePlaceholder: "25",
      ageTooltip: "आपकी वर्तमान आयु (वर्षों में)",
      gender: "लिंग",
      genderPlaceholder: "लिंग चुनें",
      male: "पुरुष",
      female: "महिला",
      pregnancies: "गर्भावस्था की संख्या",
      pregnanciesTooltip: "गर्भावस्था की संख्या (मधुमेह जोखिम गणना हेतु)",
      height: "कद (ऊंचाई)",
      heightTooltip: "सेंटीमीटर (cm) में आपकी ऊंचाई",
      weight: "वजन",
      weightTooltip: "किलोग्राम (kg) में आपका वजन",
      calculatedBmi: "गणना किया गया बीएमआई",
      bmiUnderweight: "कम वजन (अंडरवेट)",
      bmiNormal: "सामान्य",
      bmiOverweight: "अधिक वजन (ओवरवेट)",
      bmiObese: "मोटापा (ओबीस)",
      bmiDirect: "बीएमआई (BMI)",
      bmiTooltip: "बॉडी मास इंडेक्स (kg/m²)",
      restingBp: "विश्राम रक्तचाप (Resting BP)",
      restingBpTooltip: "विश्राम के दौरान सिस्टोलिक रक्तचाप (mm Hg)",
      maxHeartRate: "अधिकतम हृदय गति (Thalach)",
      maxHeartRateTooltip: "व्यायाम या गतिविधि के दौरान अधिकतम हृदय गति (bpm)",
      cholesterol: "कुल कोलेस्ट्रॉल",
      cholesterolTooltip: "सीरम कोलेस्ट्रॉल स्तर (mg/dL)",
      fastingSugarHigh: "फास्टिंग ब्लड शुगर > 120 mg/dL",
      fastingSugarHighTooltip: "क्या उपवास रक्त शर्करा 120 से अधिक है?",
      fastingGlucose: "फास्टिंग ग्लूकोज",
      fastingGlucoseTooltip: "खाली पेट रक्त शर्करा स्तर (mg/dL)",
      postPrandialGlucose: "रैंडम / भोजनोपरांत ग्लूकोज",
      postPrandialGlucoseTooltip: "यादृच्छिक रक्त शर्करा स्तर (mg/dL)",
      hba1c: "एचबीए1सी (HbA1c)",
      hba1cTooltip: "ग्लाइकेटेड हीमोग्लोबिन प्रतिशत (%)",
      insulin: "इंसुलिन",
      insulinTooltip: "2 घंटे का सीरम इंसुलिन (µU/mL)",
      creatinine: "सीरम क्रिएटिनिन",
      creatinineTooltip: "गुर्दा संकेतक सीरम क्रिएटिनिन (mg/dL)",
      egfr: "ईजीएफआर (eGFR)",
      egfrTooltip: "गुर्दा निस्पंदन दर (mL/min/1.73m²)",
      bloodUrea: "ब्लड यूरिया (BUN)",
      bloodUreaTooltip: "ब्लड यूरिया नाइट्रोजन (mg/dL)",
      sodium: "सोडियम",
      sodiumTooltip: "रक्त सोडियम स्तर (mEq/L)",
      potassium: "पोटेशियम",
      potassiumTooltip: "रक्त पोटेशियम स्तर (mEq/L)",
      chestPainType: "सीने में दर्द का प्रकार",
      chestPainTypical: "विशिष्ट एनजाइना (Typical)",
      chestPainAtypical: "अविशिष्ट एनजाइना (Atypical)",
      chestPainNonAnginal: "गैर-एनजाइनल दर्द",
      chestPainAsymptomatic: "लक्षणहीन (Asymptomatic)",
      restingEcg: "विश्राम ईसीजी (ECG)",
      restingEcgNormal: "सामान्य (Normal)",
      restingEcgStt: "ST-T तरंग असामान्यता",
      restingEcgLvh: "लेफ्ट वेंट्रिकुलर हाइपरट्रॉफी",
      exerciseAngina: "व्यायाम-प्रेरित एनजाइना",
      stDepression: "एसटी डिप्रेशन (Oldpeak)",
      stDepressionTooltip: "व्यायाम के दौरान एसटी डिप्रेशन का स्तर",
      stSlope: "एसटी स्लोप (Slope)",
      stSlopeUpsloping: "ऊर्ध्वमुखी (Upsloping)",
      stSlopeFlat: "समतल (Flat)",
      stSlopeDownsloping: "अधोमुखी (Downsloping)",
      majorVessels: "प्रमुख रक्त वाहिकाएं (0-3)",
      majorVesselsTooltip: "फ्लोरोस्कोपी द्वारा देखी गई वाहिकाओं की संख्या",
      thalassemia: "थैलेसीमिया",
      thalNormal: "सामान्य",
      thalFixed: "स्थायी दोष (Fixed)",
      thalReversible: "प्रतिवर्ती दोष (Reversible)",
      hypertensionHistory: "उच्च रक्तचाप (हाइपरटेंशन)",
      diabetesHistory: "मधुमेह का इतिहास",
      cadHistory: "कोरोनरी धमनी रोग (CAD)",
      appetite: "भूख",
      appetiteGood: "अच्छी",
      appetitePoor: "कम",
      pedalEdema: "पैरों में सूजन (Pedal Edema)",
      anemia: "एनीमिया (खून की कमी)",
      reviewTitle: "अपने डेटा की समीक्षा करें",
      reviewDesc: "एआई गणना शुरू करने से पहले दर्ज की गई जानकारी सत्यापित करें।",
      reviewBasic: "बुनियादी विवरण",
      reviewVitals: "वाइटल्स",
      reviewLab: "लैब बायोमार्कर",
      reviewHistory: "चिकित्सीय इतिहास",
      submitPrediction: "रोग जोखिम की गणना करें",
      calculating: "क्लिनिकल बायोमार्करों का विश्लेषण हो रहा है...",
      successMessage: "स्वास्थ्य जोखिम पूर्वानुमान सफलतापूर्वक पूर्ण हुआ!",
    },
    predictionResult: {
      title: "जोखिम मूल्यांकन परिणाम",
      subtitle: "मल्टी-मॉडल क्लिनिकल जोखिम विश्लेषण और एआई अंतर्दृष्टि",
      backBtn: "पूर्वानुमान पर वापस",
      riskScores: "अनुमानित रोग जोखिम",
      riskScoreSubtitle: "मशीन लर्निंग और क्लिनिकल दिशानिर्देशों का संयुक्त स्कोर",
      heartRisk: "हृदय रोग जोखिम",
      diabetesRisk: "मधुमेह जोखिम",
      kidneyRisk: "गुर्दा (किडनी) रोग जोखिम",
      scoreBreakdownTitle: "स्कोर पद्धति विभाजन",
      scoreBreakdownSubtitle: "मशीन लर्निंग (60%) + क्लिनिकल नियम (40%)",
      mlModel: "एमएल मॉडल स्कोर",
      clinicalScore: "क्लिनिकल स्कोर",
      blendedResult: "संयुक्त स्कोर",
      compositeRisk: "समग्र समग्र जोखिम",
      shapTitle: "विशेषता योगदान (SHAP विश्लेषण)",
      shapSubtitle: "जोखिम पूर्वानुमान को प्रभावित करने वाले मुख्य क्लिनिकल कारक",
      topFactors: "प्रमुख जोखिम चालक",
      increasesRisk: "जोखिम बढ़ाता है",
      decreasesRisk: "सुरक्षात्मक कारक",
      riskSummary: "क्लिनिकल व्याख्या सारांश",
      usedDefaultsNote: "छूटे हुए मानों के लिए मानक क्लिनिकल औसत का उपयोग किया गया।",
      riskLevels: {
        low: "कम जोखिम",
        moderate: "मध्यम जोखिम",
        high: "उच्च जोखिम",
        critical: "गंभीर जोखिम",
      },
    },
    aiSuggestions: {
      title: "एआई स्वास्थ्य एवं जीवनशैली सुझाव",
      subtitle: "आपकी जोखिम प्रोफ़ाइल के आधार पर व्यक्तिगत व्यावहारिक सुझाव",
      aiBadge: "जेमिनी एआई द्वारा जनरेटेड",
      clinicalBadge: "क्लिनिकल नियम इंजन",
      topPriority: "प्रमुख प्राथमिकता कार्रवाई",
      categories: {
        diet: "आहार एवं पोषण",
        physical: "शारीरिक गतिविधि",
        monitoring: "नियमित निगरानी",
        habits: "दैनिक आदतें एवं तंदुरुस्ती",
      },
      priorities: {
        high: "उच्च प्राथमिकता",
        medium: "अनुशंसित",
        low: "सामान्य तंदुरुस्ती",
      },
      actionItems: "सुझाए गए कदम",
      habitChecklist: "जीवनशैली आदत ट्रैकर",
      habitChecklistDesc: "अपनी दैनिक दिनचर्या में शामिल करते हुए आदतों को चिह्नित करें",
      disclaimerTitle: "चिकित्सीय अस्वीकरण",
      disclaimerText:
        "ये सुझाव केवल शैक्षिक और स्वास्थ्य मार्गदर्शन हेतु प्रस्तुत किए गए हैं। किसी भी चिकित्सीय निदान, दवा या उपचार योजना के लिए सदैव योग्य चिकित्सक से परामर्श लें।",
    },
    whatIf: {
      title: "इंटरएक्टिव 'व्हाट-इफ' जोखिम सिम्युलेटर",
      subtitle: "देखें कि जीवनशैली और बायोमेट्रिक सुधार आपके जोखिम को कैसे कम करते हैं",
      presetsTitle: "त्वरित स्वास्थ्य सुधार प्रीसेट",
      presetWeightLoss: "5% वजन घटाएं",
      presetBpControl: "इष्टतम रक्तचाप नियंत्रण",
      presetCombined: "समग्र जीवनशैली सुधार",
      presetReset: "मूल मान पर लाएं",
      weightSlider: "वजन (kg)",
      bpSlider: "सिस्टोलिक रक्तचाप (mm Hg)",
      glucoseSlider: "फास्टिंग ग्लूकोज (mg/dL)",
      hba1cSlider: "एचबीए1सी (HbA1c %)",
      cholSlider: "कुल कोलेस्ट्रॉल (mg/dL)",
      ldlSlider: "एलडीएल कोलेस्ट्रॉल (mg/dL)",
      baseline: "वर्तमान स्थिति",
      projected: "अनुमानित स्थिति",
      potentialReduction: "संभावित जोखिम कमी",
      milestonesTitle: "प्राप्त करने योग्य स्वास्थ्य मील के पत्थर",
      calculating: "जोखिम परिवर्तन की गणना जारी...",
    },
    history: {
      title: "पूर्वानुमान इतिहास",
      count: "कुल {count} पूर्वानुमान",
      newPrediction: "नया पूर्वानुमान",
      searchPlaceholder: "जोखिम स्तर या मान द्वारा खोजें...",
      sortAsc: "पुराने पहले",
      sortDesc: "नवीनतम पहले",
      viewTable: "तालिका दृश्य",
      viewGrid: "ग्रिड दृश्य",
      tableDate: "दिनांक एवं समय",
      tableRiskLevel: "समग्र स्तर",
      tableHeart: "हृदय जोखिम",
      tableDiabetes: "मधुमेह जोखिम",
      tableKidney: "गुर्दा जोखिम",
      tableActions: "कार्रवाई",
      deleteTitle: "पूर्वानुमान हटाएं",
      deleteConfirm: "क्या आप वाकई इस पूर्वानुमान को हटाना चाहते हैं? यह क्रिया पूर्ववत नहीं की जा सकती।",
      emptyTitle: "अभी कोई रिकॉर्ड नहीं है",
      emptySearchTitle: "कोई मेल खाता पूर्वानुमान नहीं मिला",
      emptyDesc: "यहाँ अपना इतिहास देखने के लिए पहला रोग जोखिम आकलन चलाएं।",
      emptySearchDesc: "कृपया कोई अन्य खोज शब्द आज़माएँ।",
      runFirstBtn: "पहला पूर्वानुमान लगाएं",
      viewDetails: "विवरण देखें",
      deleteBtn: "हटाएं",
      pageOf: "पृष्ठ {current} का {total}",
      previous: "पिछला",
      next: "अगला",
      notFoundTitle: "पूर्वानुमान नहीं मिला",
      notFoundDesc: "यह रिकॉर्ड हटा दिया गया है या मौजूद नहीं है।",
    },
    upload: {
      title: "मेडिकल लैब रिपोर्ट अपलोड करें",
      subtitle: "पूर्वानुमान हेतु स्वतः मान निकालने के लिए अपनी पीडीएफ लैब रिपोर्ट अपलोड करें।",
      bannerTitle: "एआई-संचालित डेटा निष्कर्षण",
      bannerDesc:
        "हम रिपोर्ट से मान निकालने हेतु गूगल जेमिनी एआई का उपयोग करते हैं। ब्लड पैनल, मेटाबॉलिक प्रोफाइल समर्थित हैं। अधिकतम 10MB पीडीएफ।",
      dropActive: "यहाँ छोड़ें!",
      dropPrompt: "अपनी पीडीएफ फ़ाइल खींचकर यहाँ छोड़ें",
      dropSubtext: "या ब्राउज़ करने के लिए क्लिक करें — केवल पीडीएफ, अधिकतम 10MB",
      readyUpload: "अपलोड के लिए तैयार",
      extracting: "मान निकाले जा रहे हैं...",
      uploadingPdf: "पीडीएफ अपलोड हो रहा है...",
      aiParsing: "एआई आपकी रिपोर्ट पढ़ रहा है...",
      failedTitle: "डेटा निकालने में असमर्थ",
      retryBtn: "पुनः प्रयास करें",
      completeTitle: "निष्कर्षण पूर्ण",
      fieldsExtracted: "{count} मान निकाले गए:",
      geminiBadge: "जेमिनी एआई",
      patternBadge: "पैटर्न मिलान",
      noValuesExtracted: "इस पीडीएफ से कोई प्रासंगिक मान नहीं मिले।",
      useValuesBtn: "पूर्वानुमान के लिए इन मानों का उपयोग करें",
      uploadAnotherBtn: "दूसरी रिपोर्ट अपलोड करें",
      extractBtn: "लैब मान निकालें",
    },
    settings: {
      title: "सेटिंग्स",
      subtitle: "अपनी पसंद और प्राथमिकताओं को अनुकूलित करें।",
      appearanceTitle: "दिखावट (Appearance)",
      appearanceDesc: "चुनें कि MDRP आपके डिवाइस पर कैसा दिखे",
      themeLight: "लाइट (हल्का)",
      themeDark: "डार्क (गहरा)",
      themeSystem: "सिस्टम",
      languageTitle: "भाषा / Language",
      languageDesc: "संपूर्ण एप्लिकेशन के लिए अपनी पसंदीदा भाषा चुनें",
      languageEnglish: "English",
      languageHindi: "हिन्दी (Hindi)",
      backendTitle: "बैकएंड कनेक्शन",
      backendDesc: "MDRP प्रेडिक्शन एपीआई की स्थिति",
      uptime: "अपटाइम",
      modelsLoaded: "मॉडल लोड स्थिति",
      modelsStatus: "एमएल प्रेडिक्शन मॉडल की स्थिति",
      ready: "तैयार",
      notReady: "तैयार नहीं",
      notificationsTitle: "सूचनाएं (Notifications)",
      notificationsDesc: "इन-ऐप अलर्ट और अपडेट प्राप्त करने की व्यवस्था करें",
      notifPredictionComplete: "पूर्वानुमान पूर्ण",
      notifPredictionDesc: "पूर्वानुमान पूर्ण होने पर सूचित करें",
      notifPdfParsed: "पीडीएफ विश्लेषित",
      notifPdfDesc: "लैब रिपोर्ट निष्कर्षण पूर्ण होने पर सूचित करें",
      notifRiskAlerts: "उच्च जोखिम अलर्ट",
      notifRiskDesc: "जोखिम 50% से अधिक होने पर चेतावनी दें",
      privacyTitle: "गोपनीयता एवं डेटा",
      privacyDesc: "नियंत्रित करें कि आपका डेटा कैसे उपयोग किया जाता है",
      storeHistory: "पूर्वानुमान इतिहास सहेजें",
      storeHistoryDesc: "भविष्य के संदर्भ के लिए अपने खाते में पूर्वानुमान सहेजें",
      disclaimerTitle: "डेटा अस्वीकरण",
      disclaimerText:
        "आपका स्वास्थ्य डेटा क्लर्क द्वारा एन्क्रिप्टेड और सुरक्षित है। MDRP आपका डेटा किसी तीसरे पक्ष के साथ साझा नहीं करता। आप इतिहास पृष्ठ से किसी भी समय अपने रिकॉर्ड मिटा सकते हैं।",
    },
    notifications: {
      title: "सूचनाएं",
      markAllRead: "सभी पढ़ी हुई चिह्नित करें",
      emptyTitle: "कोई नई सूचना नहीं है",
      emptyDesc: "सब कुछ अद्यतन है! नए अलर्ट यहाँ दिखाई देंगे।",
      unreadCount: "{count} अपठित",
    },
    errors: {
      notFoundCode: "404",
      notFoundTitle: "पृष्ठ नहीं मिला",
      notFoundDesc: "आप जिस पृष्ठ की तलाश कर रहे हैं वह मौजूद नहीं है या हटा दिया गया है।",
      goHome: "डैशबोर्ड पर जाएं",
      goBack: "पीछे जाएं",
      boundaryTitle: "कुछ गलत हो गया",
      boundaryDesc: "एक अनपेक्षित त्रुटि हुई। कृपया पुनः प्रयास करें।",
      tryAgain: "पुनः प्रयास करें",
    },
  },
};
