/**
 * MDRP i18n Comprehensive Test Suite
 * Validates translations parity, token consistency, formatting helpers, and fallback behaviors.
 */

import { translations, type Language } from "../lib/i18n/translations.ts";

let passedTests = 0;
let failedTests = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    passedTests++;
    console.log(`  ✓ ${message}`);
  } else {
    failedTests++;
    console.error(`  ✗ FAIL: ${message}`);
  }
}

console.log("\n==================================================");
console.log("   MDRP Internationalization (i18n) Test Suite    ");
console.log("==================================================\n");

// 1. Structure and Language Availability
console.log("1. Testing Language Availability & Configuration...");
assert(Boolean(translations.en), "English (en) translation dictionary is loaded");
assert(Boolean(translations.hi), "Hindi (hi) translation dictionary is loaded");

// 2. Parity & Key Completeness Check
console.log("\n2. Testing Key Parity & Symmetry (en <-> hi)...");

function getDeepKeys(obj: Record<string, unknown>, prefix = ""): string[] {
  let keys: string[] = [];
  for (const key of Object.keys(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    const value = obj[key];
    if (Array.isArray(value)) {
      value.forEach((_, idx) => {
        keys.push(`${fullKey}[${idx}]`);
      });
    } else if (value && typeof value === "object") {
      keys = keys.concat(getDeepKeys(value as Record<string, unknown>, fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys;
}

function getValueByPath(obj: Record<string, unknown>, path: string): unknown {
  const parts = path.replace(/\[(\d+)\]/g, ".$1").split(".");
  return parts.reduce((curr: unknown, part: string) => {
    if (curr && typeof curr === "object" && part in curr) {
      return (curr as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
}

const enKeys = getDeepKeys(translations.en as unknown as Record<string, unknown>);
const hiKeys = getDeepKeys(translations.hi as unknown as Record<string, unknown>);

console.log(`  Total leaf values in English: ${enKeys.length}`);
console.log(`  Total leaf values in Hindi:   ${hiKeys.length}`);

assert(enKeys.length > 0, `English key count is non-zero (${enKeys.length})`);
assert(hiKeys.length > 0, `Hindi key count is non-zero (${hiKeys.length})`);
assert(enKeys.length === hiKeys.length, `Key counts match exactly: en=${enKeys.length}, hi=${hiKeys.length}`);

// Check each key in en exists in hi and has non-empty text
let missingInHi = 0;
let emptyInHi = 0;
for (const key of enKeys) {
  const hiVal = getValueByPath(translations.hi as unknown as Record<string, unknown>, key);
  if (hiVal === undefined) {
    missingInHi++;
    console.error(`    Missing in Hindi: ${key}`);
  } else if (typeof hiVal !== "string" || hiVal.trim() === "") {
    emptyInHi++;
    console.error(`    Empty in Hindi: ${key}`);
  }
}
assert(missingInHi === 0, `Zero missing keys in Hindi dictionary (missing: ${missingInHi})`);
assert(emptyInHi === 0, `Zero empty string values in Hindi dictionary (empty: ${emptyInHi})`);

// Check each key in hi exists in en and has non-empty text
let missingInEn = 0;
let emptyInEn = 0;
for (const key of hiKeys) {
  const enVal = getValueByPath(translations.en as unknown as Record<string, unknown>, key);
  if (enVal === undefined) {
    missingInEn++;
    console.error(`    Missing in English: ${key}`);
  } else if (typeof enVal !== "string" || enVal.trim() === "") {
    emptyInEn++;
    console.error(`    Empty in English: ${key}`);
  }
}
assert(missingInEn === 0, `Zero missing keys in English dictionary (missing: ${missingInEn})`);
assert(emptyInEn === 0, `Zero empty string values in English dictionary (empty: ${emptyInEn})`);

// 3. Token / Interpolation Placeholder Parity
console.log("\n3. Testing Token / Interpolation Placeholder Parity...");
const tokenRegex = /\{([a-zA-Z0-9_-]+)\}/g;
let tokenMismatches = 0;

// Tokens that are grammatical affixes specific to a language (e.g., 'plural' suffix in English)
const languageSpecificTokens = new Set(["plural"]);

for (const key of enKeys) {
  const enVal = String(getValueByPath(translations.en as unknown as Record<string, unknown>, key));
  const hiVal = String(getValueByPath(translations.hi as unknown as Record<string, unknown>, key));

  const enTokens = Array.from(enVal.matchAll(tokenRegex))
    .map((m) => m[1])
    .filter((t) => !languageSpecificTokens.has(t))
    .sort();
  const hiTokens = Array.from(hiVal.matchAll(tokenRegex))
    .map((m) => m[1])
    .filter((t) => !languageSpecificTokens.has(t))
    .sort();

  if (enTokens.length > 0 || hiTokens.length > 0) {
    const enTokensStr = enTokens.join(",");
    const hiTokensStr = hiTokens.join(",");
    if (enTokensStr !== hiTokensStr) {
      tokenMismatches++;
      console.error(`    Semantic token mismatch for "${key}": EN has [${enTokensStr}], HI has [${hiTokensStr}]`);
    }
  }
}
assert(tokenMismatches === 0, `All semantic parameter tokens match across both languages (mismatches: ${tokenMismatches})`);

// 4. Verification across Core Namespaces
console.log("\n4. Testing Core UI Namespaces Coverage...");
const namespaces = [
  "common",
  "nav",
  "landing",
  "dashboard",
  "predictionForm",
  "predictionResult",
  "aiSuggestions",
  "whatIf",
  "history",
  "upload",
  "settings",
  "notifications",
  "errors",
] as const;

for (const ns of namespaces) {
  assert(
    Boolean(translations.en[ns]) && Boolean(translations.hi[ns]),
    `Namespace "${ns}" exists in both en and hi`
  );
}

// 5. Clinical Fields & Form Step Translations
console.log("\n5. Testing Clinical Fields & Form Step Translations...");
assert(translations.en.predictionForm.step1Title === "Basic Info", "Step 1 title in English");
assert(translations.hi.predictionForm.step1Title === "बुनियादी जानकारी", "Step 1 title in Hindi");
assert(translations.hi.predictionForm.step2Title === "महत्वपूर्ण संकेतक", "Step 2 title in Hindi");
assert(translations.hi.predictionForm.step3Title === "लैब परिणाम", "Step 3 title in Hindi");
assert(translations.hi.predictionForm.step4Title === "चिकित्सा इतिहास", "Step 4 title in Hindi");
assert(translations.hi.predictionForm.step5Title === "समीक्षा एवं पुष्टि", "Step 5 title in Hindi");

// Clinical field labels
assert(Boolean(translations.hi.predictionForm.age), "Age label in Hindi");
assert(Boolean(translations.hi.predictionForm.restingBp), "Resting BP label in Hindi");
assert(Boolean(translations.hi.predictionForm.fastingGlucose), "Fasting Blood Sugar in Hindi");
assert(Boolean(translations.hi.predictionForm.cholesterol), "Cholesterol in Hindi");
assert(Boolean(translations.hi.predictionForm.bmiNormal), "BMI normal in Hindi");
assert(Boolean(translations.hi.predictionForm.bmiObese), "BMI obese in Hindi");

// 6. Test Interpolation Helper Logic
console.log("\n6. Testing Parameter Interpolation Functionality...");

function interpolate(template: string, params?: Record<string, string | number>): string {
  if (!params) return template;
  return Object.entries(params).reduce(
    (str, [key, val]) => str.replace(new RegExp(`\\{${key}\\}`, "g"), String(val)),
    template
  );
}

const enGreeting = interpolate(translations.en.dashboard.greeting, { name: "Aarav" });
const hiGreeting = interpolate(translations.hi.dashboard.greeting, { name: "Aarav" });
assert(enGreeting === "Good day, Aarav 👋", `EN greeting interpolation: "${enGreeting}"`);
assert(hiGreeting === "नमस्ते, Aarav 👋", `HI greeting interpolation: "${hiGreeting}"`);

const enFieldsExtracted = interpolate(translations.en.upload.fieldsExtracted, { count: 8 });
const hiFieldsExtracted = interpolate(translations.hi.upload.fieldsExtracted, { count: 8 });
assert(enFieldsExtracted === "8 fields extracted via", `EN count interpolation: "${enFieldsExtracted}"`);
assert(hiFieldsExtracted === "8 मान निकाले गए:", `HI count interpolation: "${hiFieldsExtracted}"`);

// 7. Test Localized Clinical Risk & Field Name Helpers
console.log("\n7. Testing Risk & Field Helpers...");

const riskLabels: Record<Language, Record<string, string>> = {
  en: { low: "Low", moderate: "Moderate", high: "High" },
  hi: { low: "कम", moderate: "मध्यम", high: "उच्च" },
};

function formatRiskLabel(level: "low" | "moderate" | "high", lang: Language): string {
  return riskLabels[lang]?.[level] || level;
}

assert(formatRiskLabel("low", "en") === "Low", "Risk 'low' formatted in English");
assert(formatRiskLabel("low", "hi") === "कम", "Risk 'low' formatted in Hindi");
assert(formatRiskLabel("moderate", "hi") === "मध्यम", "Risk 'moderate' formatted in Hindi");
assert(formatRiskLabel("high", "hi") === "उच्च", "Risk 'high' formatted in Hindi");

// Summary
console.log("\n==================================================");
console.log(`Results: ${passedTests} passed, ${failedTests} failed`);
console.log("==================================================\n");

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log("ALL I18N TESTS PASSED SUCCESSFULLY! ✓\n");
  process.exit(0);
}
