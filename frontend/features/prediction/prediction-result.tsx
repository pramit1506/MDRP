"use client";
import { useAuth } from "@clerk/nextjs";
import { toast } from "sonner";
import { createAuthedApi } from "@/lib/api";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart, Brain, Activity, CheckCircle2, AlertTriangle, AlertCircle,
  Info, ArrowLeft, TrendingUp, TrendingDown, Minus, BarChart2, Download, Loader2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { HistoryDetail, PredictionResponse, ShapContribution, ExplainabilityResult } from "@/types";
import { getRiskLevel, getRiskBgColor } from "@/types";
import { useLanguage } from "@/providers/language-provider";
import { AIHealthSuggestions } from "./ai-health-suggestions";
import { WhatIfSimulator } from "./what-if-simulator";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  RadialBarChart,
  RadialBar,
  PieChart,
  Pie,
  Legend,
} from "recharts";

// ─── Risk Gauge ───────────────────────────────────────────────────────────────

function RiskGauge({
  label,
  score,
  icon: Icon,
  color,
}: {
  label: string;
  score: number;
  icon: React.ElementType;
  color: string;
}) {
  const { formatRiskLabel } = useLanguage();
  const level = getRiskLevel(score);
  const data = [{ name: label, value: score, fill: color }];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="text-center">
        <CardContent className="pt-6 pb-4">
          <ResponsiveContainer width="100%" height={140}>
            <RadialBarChart
              cx="50%"
              cy="70%"
              innerRadius="65%"
              outerRadius="90%"
              barSize={12}
              startAngle={180}
              endAngle={0}
              data={[{ name: "bg", value: 100, fill: "hsl(var(--muted))" }, ...data]}
            >
              <RadialBar dataKey="value" cornerRadius={6} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="-mt-8">
            <div className="text-3xl font-bold">{score.toFixed(1)}%</div>
            <div className="flex items-center justify-center gap-1.5 mt-2">
              <Icon className={`h-4 w-4`} style={{ color }} />
              <span className="text-sm font-medium">{label}</span>
            </div>
            <Badge
              className={`mt-2 ${getRiskBgColor(level)}`}
            >
              {formatRiskLabel(level)}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── ML vs Clinical Breakdown ─────────────────────────────────────────────────

function ScoreBreakdown({
  scoresDetail,
}: {
  scoresDetail: {
    heart: { ml: number; clinical: number };
    diabetes: { ml: number; clinical: number };
    kidney: { ml: number; clinical: number };
  };
}) {
  const { t } = useLanguage();
  const data = [
    { name: t("predictionResult.heartRisk"), ml: scoresDetail.heart.ml, clinical: scoresDetail.heart.clinical },
    { name: t("predictionResult.diabetesRisk"), ml: scoresDetail.diabetes.ml, clinical: scoresDetail.diabetes.clinical },
    { name: t("predictionResult.kidneyRisk"), ml: scoresDetail.kidney.ml, clinical: scoresDetail.kidney.clinical },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <BarChart2 className="h-5 w-5 text-blue-600" />
          {t("predictionResult.scoreBreakdownTitle")}
        </CardTitle>
        <CardDescription>
          {t("predictionResult.scoreBreakdownSubtitle")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
            <Tooltip
              formatter={(v, name) => [
                `${Number(v).toFixed(1)}%`,
                name === "ml" ? t("predictionResult.mlModel") : t("predictionResult.clinicalScore"),
              ]}
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "12px",
              }}
            />
            <Bar dataKey="ml" name={t("predictionResult.mlModel")} fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="clinical" name={t("predictionResult.clinicalScore")} fill="#10b981" radius={[4, 4, 0, 0]} />
            <Legend />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

// ─── SHAP Feature Importance ──────────────────────────────────────────────────

function SHAPContributionBar({ item }: { item: { name: string; value: number; contribution: number } }) {
  const maxBar = 100;
  const width = Math.min(Math.abs(item.contribution) * 400, maxBar);
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-1.5">
          <span className="font-medium">{item.name}</span>
          <span className="text-xs text-muted-foreground">{item.value.toFixed(2)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {item.contribution > 0 ? (
            <TrendingUp className="h-3.5 w-3.5 text-red-500" />
          ) : item.contribution < 0 ? (
            <TrendingDown className="h-3.5 w-3.5 text-emerald-500" />
          ) : (
            <Minus className="h-3.5 w-3.5 text-muted-foreground" />
          )}
          <span className={`font-semibold text-xs ${item.contribution > 0 ? "text-red-500" : item.contribution < 0 ? "text-emerald-500" : "text-muted-foreground"}`}>
            {item.contribution > 0 ? "+" : ""}{item.contribution.toFixed(4)}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 h-2">
        <div className="flex-1 flex justify-end">
          {item.contribution < 0 && (
            <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${width}%` }} />
          )}
        </div>
        <div className="w-px h-full bg-border" />
        <div className="flex-1">
          {item.contribution > 0 && (
            <div className="h-2 rounded-full bg-red-500" style={{ width: `${width}%` }} />
          )}
        </div>
      </div>
    </div>
  );
}

function FeatureContributions({
  explainability,
  inputsUsed,
}: {
  explainability?: ExplainabilityResult;
  inputsUsed?: Record<string, number>;
}) {
  const { t, formatFieldNameLocalized } = useLanguage();
  const hasRealShap = explainability?.feature_importance && Object.keys(explainability.feature_importance).length > 0;

  if (hasRealShap) {
    const allContribs: Array<{ name: string; value: number; contribution: number; disease: string }> = [];
    const diseases = ["heart", "diabetes", "kidney"];
    for (const disease of diseases) {
      const feats = explainability!.feature_importance![disease] || [];
      feats.slice(0, 5).forEach((f: ShapContribution) => {
        allContribs.push({
          name: formatFieldNameLocalized(f.feature),
          value: f.value,
          contribution: f.contribution,
          disease,
        });
      });
    }
    const seen = new Map<string, typeof allContribs[0]>();
    for (const c of allContribs) {
      const existing = seen.get(c.name);
      if (!existing || Math.abs(c.contribution) > Math.abs(existing.contribution)) {
        seen.set(c.name, c);
      }
    }
    const top = Array.from(seen.values()).sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution)).slice(0, 8);

    const summaries = explainability!.explanation_summary || {};

    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            {t("predictionResult.shapTitle")}
          </CardTitle>
          <CardDescription>{t("predictionResult.shapSubtitle")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            {top.map((item) => <SHAPContributionBar key={item.name} item={item} />)}
            <div className="flex justify-between text-xs text-muted-foreground pt-2 border-t border-border">
              <span>← {t("predictionResult.decreasesRisk")}</span>
              <span>{t("predictionResult.increasesRisk")} →</span>
            </div>
          </div>
          {(summaries.heart || summaries.diabetes || summaries.kidney) && (
            <div className="space-y-2 pt-2 border-t border-border">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                {t("predictionResult.riskSummary")}
              </p>
              {["heart", "diabetes", "kidney"].map((d) => summaries[d] && (
                <p key={d} className="text-xs text-muted-foreground">
                  <span className="font-medium capitalize text-foreground">{d}: </span>{summaries[d]}
                </p>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  // Fallback heuristic visualization
  const contributions = [
    { name: formatFieldNameLocalized("hba1c"), value: inputsUsed?.hba1c ?? 0, contribution: inputsUsed?.hba1c ? (inputsUsed.hba1c > 6.5 ? 0.082 : inputsUsed.hba1c > 5.7 ? 0.041 : -0.032) : 0, provided: !!inputsUsed?.hba1c },
    { name: formatFieldNameLocalized("glucose"), value: inputsUsed?.glucose ?? 0, contribution: inputsUsed?.glucose ? (inputsUsed.glucose > 126 ? 0.071 : inputsUsed.glucose > 100 ? 0.035 : -0.028) : 0, provided: !!inputsUsed?.glucose },
    { name: formatFieldNameLocalized("bmi"), value: inputsUsed?.bmi ?? 0, contribution: inputsUsed?.bmi ? (inputsUsed.bmi > 30 ? 0.063 : inputsUsed.bmi > 25 ? 0.028 : -0.025) : 0, provided: !!inputsUsed?.bmi },
    { name: formatFieldNameLocalized("sc"), value: inputsUsed?.sc ?? 0, contribution: inputsUsed?.sc ? (inputsUsed.sc > 1.2 ? 0.067 : inputsUsed.sc > 0.9 ? 0.024 : -0.021) : 0, provided: !!inputsUsed?.sc },
    { name: formatFieldNameLocalized("egfr"), value: inputsUsed?.egfr ?? 0, contribution: inputsUsed?.egfr ? (inputsUsed.egfr < 60 ? 0.073 : inputsUsed.egfr < 90 ? 0.021 : -0.031) : 0, provided: !!inputsUsed?.egfr },
  ].filter(c => c.provided && c.contribution !== 0).sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution));

  if (contributions.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-blue-600" />
          {t("predictionResult.shapTitle")}
        </CardTitle>
        <CardDescription>{t("predictionResult.shapSubtitle")}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {contributions.map((item) => <SHAPContributionBar key={item.name} item={item} />)}
          <div className="flex justify-between text-xs text-muted-foreground mt-2 pt-2 border-t border-border">
            <span>← {t("predictionResult.decreasesRisk")}</span>
            <span>{t("predictionResult.increasesRisk")} →</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Recommendations ──────────────────────────────────────────────────────────

function Recommendations({ heart, diabetes, kidney }: { heart: number; diabetes: number; kidney: number }) {
  const { language, t } = useLanguage();
  const isHi = language === "hi";
  const recs: Array<{ type: "danger" | "warning" | "success" | "info"; title: string; text: string }> = [];

  if (heart > 50) {
    recs.push({
      type: "danger",
      title: isHi ? "हृदय रोग विशेषज्ञ से परामर्श आवश्यक" : "Cardiology Consultation Advised",
      text: isHi ? "आपका हृदय रोग जोखिम बढ़ा हुआ है। ईसीजी व कार्डियोलॉजी मूल्यांकन कराने पर विचार करें।" : "Your heart disease risk is elevated. Consider scheduling a cardiology assessment and an ECG.",
    });
  } else if (heart > 30) {
    recs.push({
      type: "warning",
      title: isHi ? "हृदय स्वास्थ्य की निगरानी रखें" : "Monitor Heart Health",
      text: isHi ? "रक्तचाप और कोलेस्ट्रॉल की नियमित जांच करें। वसायुक्त भोजन कम करें।" : "Monitor blood pressure and cholesterol. Exercise regularly and reduce saturated fat intake.",
    });
  } else {
    recs.push({
      type: "success",
      title: isHi ? "हृदय रोग जोखिम कम है" : "Heart Risk is Low",
      text: isHi ? "संतुलित आहार व नियमित व्यायाम के साथ हृदय-स्वस्थ जीवनशैली बनाए रखें।" : "Maintain a heart-healthy lifestyle with regular exercise and a balanced diet.",
    });
  }

  if (diabetes > 50) {
    recs.push({
      type: "danger",
      title: isHi ? "मधुमेह जांच की सिफारिश" : "Diabetes Screening Recommended",
      text: isHi ? "मधुमेह जोखिम उच्च है। विस्तृत जांच (OGTT/HbA1c) हेतु चिकित्सक से मिलें।" : "Your diabetes risk is high. Please consult a physician for an oral glucose tolerance test (OGTT).",
    });
  } else if (diabetes > 30) {
    recs.push({
      type: "warning",
      title: isHi ? "प्री-डायबिटीज जोखिम पाया गया" : "Prediabetes Risk Detected",
      text: isHi ? "रिफाइंड कार्ब्स व चीनी कम करें और शारीरिक सक्रियता बढ़ाएं।" : "Consider lifestyle modifications. Reduce refined carbohydrates and increase physical activity.",
    });
  } else {
    recs.push({
      type: "success",
      title: isHi ? "मधुमेह जोखिम नियंत्रित है" : "Diabetes Risk is Well-Controlled",
      text: isHi ? "स्वस्थ खानपान के जरिए रक्त शर्करा स्तर सामान्य बनाए रखें।" : "Continue maintaining healthy blood sugar levels through diet and exercise.",
    });
  }

  if (kidney > 50) {
    recs.push({
      type: "danger",
      title: isHi ? "गुर्दा रोग विशेषज्ञ परामर्श की सिफारिश" : "Nephrology Referral Recommended",
      text: isHi ? "गुर्दा जोखिम अधिक है। मूत्र विश्लेषण व गुर्दा कार्यप्रणाली जांच (KFT) कराएं।" : "Kidney disease risk is significant. A urinalysis and kidney function panel is strongly advised.",
    });
  } else if (kidney > 30) {
    recs.push({
      type: "warning",
      title: isHi ? "गुर्दे की कार्यप्रणाली की निगरानी करें" : "Monitor Kidney Function",
      text: isHi ? "पर्याप्त पानी पिएं, नमक कम करें और क्रिएटिनिन स्तर की नियमित जांच कराएं।" : "Stay well-hydrated, control blood pressure, and have your creatinine and eGFR checked regularly.",
    });
  } else {
    recs.push({
      type: "success",
      title: isHi ? "गुर्दा स्वास्थ्य अच्छा है" : "Kidney Health is Good",
      text: isHi ? "पर्याप्त जलयोजन और संतुलित सोडियम आहार का पालन करते रहें।" : "Maintain adequate hydration and a low-sodium diet to protect kidney function.",
    });
  }

  const icons = {
    danger: AlertCircle,
    warning: AlertTriangle,
    success: CheckCircle2,
    info: Info,
  };

  const styles = {
    danger: "bg-red-500/10 border-red-200/50 dark:border-red-800/30 text-red-700 dark:text-red-400",
    warning: "bg-amber-500/10 border-amber-200/50 dark:border-amber-800/30 text-amber-700 dark:text-amber-400",
    success: "bg-emerald-500/10 border-emerald-200/50 dark:border-emerald-800/30 text-emerald-700 dark:text-emerald-400",
    info: "bg-blue-500/10 border-blue-200/50 dark:border-blue-800/30 text-blue-700 dark:text-blue-400",
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{isHi ? "चिकित्सीय सिफारिशें" : "Medical Recommendations"}</CardTitle>
        <CardDescription>{isHi ? "आपके जोखिम स्कोर पर आधारित" : "Based on your risk scores"}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {recs.map((rec, i) => {
          const Icon = icons[rec.type];
          return (
            <div key={i} className={`flex gap-3 p-4 rounded-xl border ${styles[rec.type]}`}>
              <Icon className="h-5 w-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm">{rec.title}</p>
                <p className="text-sm opacity-90 mt-0.5">{rec.text}</p>
              </div>
            </div>
          );
        })}
        <p className="text-xs text-muted-foreground pt-2">
          {t("aiSuggestions.disclaimerText")}
        </p>
      </CardContent>
    </Card>
  );
}

// ─── Health Condition Distribution ───────────────────────────────────────────

function HealthCondition({ healthCondition }: { healthCondition: Record<string, number> }) {
  const { t } = useLanguage();
  const data = Object.entries(healthCondition)
    .map(([name, value]) => ({ name, value: parseFloat(value.toFixed(1)) }))
    .sort((a, b) => b.value - a.value);

  const COLORS = ["#3b82f6", "#f59e0b", "#ef4444", "#10b981", "#8b5cf6"];

  if (data.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{t("dashboard.chartConditionTitle")}</CardTitle>
        <CardDescription>{t("dashboard.chartConditionDesc")}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {data.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => [`${Number(v).toFixed(1)}%`]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2">
            {data.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                  <span className="text-sm">{item.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Progress
                    value={item.value}
                    className="h-1.5 w-20"
                  />
                  <span className="text-sm font-semibold w-10 text-right">{item.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Main Result View ─────────────────────────────────────────────────────────

export function PredictionResultView({
  result,
  showBack = true,
  backHref = "/history",
}: {
  result: Partial<HistoryDetail> & { heart?: number; diabetes?: number; kidney?: number } & Partial<PredictionResponse>;
  showBack?: boolean;
  backHref?: string;
}) {
  const { t, formatRiskLabel, formatFieldNameLocalized } = useLanguage();
  const heart = result.heart ?? result.heart_risk ?? 0;
  const diabetes = result.diabetes ?? result.diabetes_risk ?? 0;
  const kidney = result.kidney ?? result.kidney_risk ?? 0;

  const compositeScore = heart * 0.4 + diabetes * 0.35 + kidney * 0.25;
  const overallLevel = getRiskLevel(compositeScore);

  const scoresDetail = result.scores_detail;
  const healthCondition = result.health_condition || {};
  const usedDefaults = result.used_defaults || [];
  const inputsUsed = result.inputs_used;
  const explainability = (result as PredictionResponse).explainability;

  const [isDownloading, setIsDownloading] = useState(false);
  const { getToken } = useAuth();
  const predictionId = (result as { id?: string; prediction_id?: string }).id || (result as { id?: string; prediction_id?: string }).prediction_id;

  const handleDownloadPDF = async () => {
    if (!predictionId) {
      window.print();
      return;
    }
    try {
      setIsDownloading(true);
      const token = await getToken({ skipCache: true });
      if (!token) throw new Error("Missing session");
      const { data: blob } = await createAuthedApi(token).get<Blob>(
        `/api/v1/history/${predictionId}/export-pdf`, { responseType: "blob" }
      );
      if (blob.type !== "application/pdf") throw new Error("Unexpected export format");
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `MDRP_Medical_Report_${predictionId.slice(0, 8)}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error("Could not download the report. Check your session and try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        {showBack && (
          <Link href={backHref}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" />
              {t("common.back")}
            </Button>
          </Link>
        )}
        <div className="flex items-center gap-2 ml-auto">
          <Button
            variant="default"
            size="sm"
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className="gap-1.5 bg-blue-600 hover:bg-blue-700 text-white shadow-sm cursor-pointer"
          >
            {isDownloading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            {t("common.exportPdf")}
          </Button>
        </div>
      </div>

      {/* Overall Score Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className={`border-2 ${
          overallLevel === "low" ? "border-emerald-200 dark:border-emerald-800" :
          overallLevel === "moderate" ? "border-amber-200 dark:border-amber-800" :
          overallLevel === "high" ? "border-orange-200 dark:border-orange-800" :
          "border-red-200 dark:border-red-800"
        }`}>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
                    overallLevel === "low" ? "bg-emerald-500/10" :
                    overallLevel === "moderate" ? "bg-amber-500/10" :
                    overallLevel === "high" ? "bg-orange-500/10" : "bg-red-500/10"
                  }`}>
                    {overallLevel === "low" || overallLevel === "moderate" ? (
                      <CheckCircle2 className={`h-6 w-6 ${overallLevel === "low" ? "text-emerald-500" : "text-amber-500"}`} />
                    ) : (
                      <AlertTriangle className={`h-6 w-6 ${overallLevel === "high" ? "text-orange-500" : "text-red-500"}`} />
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{t("predictionResult.compositeRisk")}</h2>
                    <Badge className={`${getRiskBgColor(overallLevel)} mt-0.5`}>
                      {formatRiskLabel(overallLevel)}
                    </Badge>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">
                  {t("predictionResult.scoreBreakdownSubtitle")}
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold">{compositeScore.toFixed(1)}%</div>
                <div className="text-sm text-muted-foreground mt-1">{t("predictionResult.compositeRisk")}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Three Risk Gauges */}
      <div className="grid md:grid-cols-3 gap-4">
        <RiskGauge label={t("predictionResult.heartRisk")} score={heart} icon={Heart} color="#ef4444" />
        <RiskGauge label={t("predictionResult.diabetesRisk")} score={diabetes} icon={Brain} color="#f59e0b" />
        <RiskGauge label={t("predictionResult.kidneyRisk")} score={kidney} icon={Activity} color="#3b82f6" />
      </div>

      {/* Defaults Warning */}
      {usedDefaults.length > 0 && (
        <div className="flex gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-200/50 dark:border-amber-800/30">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
          <div className="text-sm">
            <p className="font-medium text-amber-700 dark:text-amber-400">
              {usedDefaults.length} {t("predictionResult.usedDefaultsNote")}
            </p>
            <p className="text-muted-foreground mt-0.5">
              {usedDefaults.slice(0, 5).map(formatFieldNameLocalized).join(", ")}
              {usedDefaults.length > 5 && ` +${usedDefaults.length - 5}`}
            </p>
          </div>
        </div>
      )}

      {/* Score Breakdown */}
      {scoresDetail && <ScoreBreakdown scoresDetail={scoresDetail} />}

      {/* AI-Powered Health Suggestions */}
      {result.ai_suggestions && (
        <AIHealthSuggestions suggestions={result.ai_suggestions} />
      )}

      {/* Interactive What-If Lifestyle Risk Simulator */}
      <WhatIfSimulator
        baselineInputs={(inputsUsed || {}) as Record<string, unknown>}
        baselineResults={result}
      />

      {/* SHAP Feature Contributions */}
      <FeatureContributions
        explainability={explainability}
        inputsUsed={inputsUsed as Record<string, number>}
      />

      {/* Health Condition Distribution */}
      {Object.keys(healthCondition).length > 0 && (
        <HealthCondition healthCondition={healthCondition} />
      )}

      {/* Recommendations */}
      <Recommendations heart={heart} diabetes={diabetes} kidney={kidney} />
    </div>
  );
}
