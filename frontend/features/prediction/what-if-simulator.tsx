"use client";

import { useAuth } from "@clerk/nextjs";
import { useQuery } from "@tanstack/react-query";
import { createAuthedApi } from "@/lib/api";
import React, { useState, useEffect, useMemo } from "react";
import {
  Sliders,
  TrendingDown,
  Heart,
  Activity,
  Brain,
  Scale,
  RefreshCw,
  Zap,
  Award,
  ShieldCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { SimulationResponse } from "@/types";
import { useLanguage } from "@/providers/language-provider";

interface WhatIfSimulatorProps {
  baselineInputs: Record<string, unknown>;
  baselineResults: unknown;
}

export function WhatIfSimulator({ baselineInputs, baselineResults }: WhatIfSimulatorProps) {
  const { t, language } = useLanguage();
  const isHi = language === "hi";

  // Extract initial baseline values or safe defaults
  const bInputs = baselineInputs as Record<string, number | undefined>;
  const baseWeight = Number(bInputs?.weight_kg || bInputs?.weight || 75);
  const baseHeight = Number(bInputs?.height_cm || bInputs?.height || 170);
  const baseSystolic = Number(bInputs?.systolic_bp || bInputs?.trestbps || 125);
  const baseGlucose = Number(bInputs?.glucose || 100);
  const baseHba1c = Number(bInputs?.hba1c || 5.6);
  const baseChol = Number(bInputs?.chol || 190);
  const baseLdl = Number(bInputs?.ldl || 110);

  // Modifiable state
  const [weightKg, setWeightKg] = useState<number>(baseWeight);
  const [systolicBp, setSystolicBp] = useState<number>(baseSystolic);
  const [glucose, setGlucose] = useState<number>(baseGlucose);
  const [hba1c, setHba1c] = useState<number>(baseHba1c);
  const [chol, setChol] = useState<number>(baseChol);
  const [ldl, setLdl] = useState<number>(baseLdl);

  // Simulation response state
  const { getToken, sessionId } = useAuth();
  const [activePreset, setActivePreset] = useState<string | null>(null);

  // Calculate live BMI
  const currentBmi =
    baseHeight > 0
      ? Number((weightKg / ((baseHeight / 100) * (baseHeight / 100))).toFixed(1))
      : 24.5;
  const initialBmi =
    baseHeight > 0
      ? Number((baseWeight / ((baseHeight / 100) * (baseHeight / 100))).toFixed(1))
      : 24.5;

  const values = useMemo(() => ({
    weight_kg: weightKg, systolic_bp: systolicBp, glucose, hba1c, chol, ldl,
    ...(weightKg !== baseWeight ? { bmi: currentBmi } : {}),
  }), [weightKg, baseWeight, currentBmi, systolicBp, glucose, hba1c, chol, ldl]);
  const [modifications, setModifications] = useState(values);
  useEffect(() => {
    const timer = setTimeout(() => setModifications(values), 350);
    return () => clearTimeout(timer);
  }, [values]);

  const { data: simResult, isError, refetch, isFetching } = useQuery({
    queryKey: ["simulation", sessionId, baselineInputs, baselineResults, modifications],
    enabled: !!sessionId && values === modifications,
    gcTime: 0,
    retry: false,
    refetchOnWindowFocus: false,
    queryFn: async ({ signal }) => {
      const token = await getToken();
      if (!token) throw new Error("Sign in again");
      const { data } = await createAuthedApi(token).post<SimulationResponse>(
        "/api/v1/simulate",
        { base_inputs: baselineInputs, modifications, base_results: baselineResults },
        { signal }
      );
      if (!Number.isFinite(data?.simulated?.composite)) throw new Error("Invalid simulation");
      return data;
    },
  });

  // Preset Handlers
  const applyPreset = (presetKey: string) => {
    setActivePreset(presetKey);
    switch (presetKey) {
      case "weight_loss":
        setWeightKg(Math.max(45, baseWeight - 5));
        setSystolicBp(Math.max(105, baseSystolic - 6));
        break;
      case "dash_diet":
        setSystolicBp(Math.max(110, baseSystolic - 12));
        setChol(Math.max(140, baseChol - 25));
        setLdl(Math.max(70, baseLdl - 20));
        break;
      case "glycemic":
        setHba1c(Math.max(5.0, Number((baseHba1c - 0.8).toFixed(1))));
        setGlucose(Math.max(85, baseGlucose - 25));
        break;
      case "overhaul":
        setWeightKg(Math.max(45, baseWeight - 7));
        setSystolicBp(Math.max(115, baseSystolic - 12));
        setHba1c(Math.max(5.2, Number((baseHba1c - 0.6).toFixed(1))));
        setGlucose(Math.max(90, baseGlucose - 20));
        setChol(Math.max(160, baseChol - 30));
        setLdl(Math.max(85, baseLdl - 25));
        break;
      case "reset":
        setWeightKg(baseWeight);
        setSystolicBp(baseSystolic);
        setGlucose(baseGlucose);
        setHba1c(baseHba1c);
        setChol(baseChol);
        setLdl(baseLdl);
        setActivePreset(null);
        break;
    }
  };

  const baselineComp = simResult?.baseline.composite ?? 0;
  const simComp = simResult?.simulated.composite ?? baselineComp;
  const compDelta = simResult?.deltas.composite ?? 0;
  const compReduction = simResult?.percentage_reductions.composite ?? 0;

  return (
    <Card className="border-2 border-emerald-500/25 bg-gradient-to-b from-emerald-500/5 via-card to-card shadow-sm overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-sm shadow-emerald-500/20">
              <Sliders className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                {t("whatIf.title")}
              </CardTitle>
              <CardDescription className="text-xs">
                {t("whatIf.subtitle")}
              </CardDescription>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => applyPreset("reset")}
            className="text-xs gap-1.5 h-8 self-start sm:self-center border-border hover:bg-muted"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            {t("whatIf.presetReset")}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Presets Row */}
        <div className="space-y-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
            {t("whatIf.presetsTitle")}
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              {
                id: "weight_loss",
                label: t("whatIf.presetWeightLoss"),
                desc: "-5kg weight, -6 BP",
                icon: Scale,
              },
              {
                id: "dash_diet",
                label: t("whatIf.presetBpControl"),
                desc: "-12 BP, -25 Chol",
                icon: Heart,
              },
              {
                id: "glycemic",
                label: isHi ? "ग्लूकोज नियंत्रण" : "Glycemic Control",
                desc: "-0.8% HbA1c, -25 Glu",
                icon: Activity,
              },
              {
                id: "overhaul",
                label: t("whatIf.presetCombined"),
                desc: isHi ? "समग्र इष्टतम लक्ष्य" : "Combined optimal targets",
                icon: Zap,
              },
            ].map((p) => {
              const isSelected = activePreset === p.id;
              const Icon = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => applyPreset(p.id)}
                  type="button"
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-500/10 text-foreground ring-1 ring-emerald-500/50"
                      : "border-border bg-card/60 hover:bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-semibold text-xs text-foreground mb-0.5">
                    <Icon className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span className="truncate">{p.label}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground truncate">{p.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {values !== modifications || isFetching ? (
          <p role="status">{isHi ? "गणना जारी है…" : "Calculating simulation…"}</p>
        ) : isError || !simResult ? (
          <div role="alert">
            {isHi ? "गणना उपलब्ध नहीं है।" : "Simulation unavailable."}{" "}
            <button type="button" className="underline" onClick={() => refetch()}>
              {isHi ? "फिर प्रयास करें" : "Retry"}
            </button>
          </div>
        ) : (
        <div className="p-4 sm:p-5 rounded-xl bg-card border border-emerald-500/30 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
                {isHi ? "सिम्युलेटेड समग्र स्वास्थ्य जोखिम" : "Simulated Composite Health Risk"}
              </span>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-3xl font-bold text-foreground">
                  {simComp.toFixed(1)}%
                </span>
                <span className="text-sm text-muted-foreground line-through">
                  {baselineComp.toFixed(1)}% {t("whatIf.baseline")}
                </span>
                {compDelta < 0 && (
                  <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-700 text-xs font-semibold gap-1">
                    <TrendingDown className="h-3.5 w-3.5" />
                    {compDelta.toFixed(1)}% ({compReduction}% {isHi ? "कमी" : "reduction"})
                  </Badge>
                )}
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-[11px] text-muted-foreground block">{t("whatIf.projected")}</span>
              <Badge variant="outline" className="mt-0.5 border-emerald-500/40 text-emerald-600 dark:text-emerald-400">
                {simResult?.simulated.level || (isHi ? "स्वस्थ सुधार पथ" : "Healthy Trajectory")}
              </Badge>
            </div>
          </div>

          {/* Tri-Disease Comparison Gauges */}
          <div className="grid sm:grid-cols-3 gap-3 pt-2">
            {/* Heart */}
            <div className="p-3 rounded-lg bg-muted/40 border border-border/60 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-red-600 dark:text-red-400 flex items-center gap-1">
                  <Heart className="h-3.5 w-3.5" /> {t("predictionResult.heartRisk")}
                </span>
                <span className="font-bold">
                  {simResult?.simulated.heart.toFixed(1) ?? "--"}%
                </span>
              </div>
              <Progress
                value={simResult?.simulated.heart ?? 0}
                className="h-1.5"
              />
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{t("whatIf.baseline")}: {simResult?.baseline.heart.toFixed(1)}%</span>
                {(simResult?.deltas.heart ?? 0) < 0 && (
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    {simResult?.deltas.heart.toFixed(1)}%
                  </span>
                )}
              </div>
            </div>

            {/* Diabetes */}
            <div className="p-3 rounded-lg bg-muted/40 border border-border/60 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <Activity className="h-3.5 w-3.5" /> {t("predictionResult.diabetesRisk")}
                </span>
                <span className="font-bold">
                  {simResult?.simulated.diabetes.toFixed(1) ?? "--"}%
                </span>
              </div>
              <Progress
                value={simResult?.simulated.diabetes ?? 0}
                className="h-1.5"
              />
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{t("whatIf.baseline")}: {simResult?.baseline.diabetes.toFixed(1)}%</span>
                {(simResult?.deltas.diabetes ?? 0) < 0 && (
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    {simResult?.deltas.diabetes.toFixed(1)}%
                  </span>
                )}
              </div>
            </div>

            {/* Kidney */}
            <div className="p-3 rounded-lg bg-muted/40 border border-border/60 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                  <Brain className="h-3.5 w-3.5" /> {t("predictionResult.kidneyRisk")}
                </span>
                <span className="font-bold">
                  {simResult?.simulated.kidney.toFixed(1) ?? "--"}%
                </span>
              </div>
              <Progress
                value={simResult?.simulated.kidney ?? 0}
                className="h-1.5"
              />
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{t("whatIf.baseline")}: {simResult?.baseline.kidney.toFixed(1)}%</span>
                {(simResult?.deltas.kidney ?? 0) < 0 && (
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    {simResult?.deltas.kidney.toFixed(1)}%
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Milestones Achieved */}
          {simResult?.milestones && simResult.milestones.length > 0 && (
            <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-300 dark:border-emerald-800/40 text-xs space-y-1">
              <div className="font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <Award className="h-4 w-4" /> {t("whatIf.milestonesTitle")}:
              </div>
              <ul className="space-y-0.5 text-muted-foreground pl-5 list-disc">
                {simResult.milestones.map((m: string, i: number) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        )}
        {/* Interactive Sliders Grid */}
        <div className="space-y-3">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block">
            {isHi ? "इंटरएक्टिव बायोमेट्रिक स्लाइडर्स" : "Interactive Biomarker Sliders"}
          </span>

          <div className="grid sm:grid-cols-2 gap-4">
            {/* Weight Slider */}
            <div className="p-3.5 rounded-xl border border-border/80 bg-card space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">{t("whatIf.weightSlider")}</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">
                  {weightKg} kg{" "}
                  <span className="font-normal text-[11px] text-muted-foreground">
                    (BMI: {currentBmi})
                  </span>
                </span>
              </div>
              <input
                type="range"
                min="45"
                max="140"
                step="0.5"
                value={weightKg}
                onChange={(e) => {
                  setWeightKg(parseFloat(e.target.value));
                  setActivePreset(null);
                }}
                className="w-full accent-blue-600 h-1.5 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>45 kg</span>
                <span>{t("whatIf.baseline")}: {baseWeight} kg ({initialBmi} BMI)</span>
                <span>140 kg</span>
              </div>
            </div>

            {/* Systolic BP Slider */}
            <div className="p-3.5 rounded-xl border border-border/80 bg-card space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">{t("whatIf.bpSlider")}</span>
                <span className="font-bold text-red-600 dark:text-red-400">
                  {systolicBp} mmHg
                </span>
              </div>
              <input
                type="range"
                min="90"
                max="200"
                step="1"
                value={systolicBp}
                onChange={(e) => {
                  setSystolicBp(parseInt(e.target.value));
                  setActivePreset(null);
                }}
                className="w-full accent-red-600 h-1.5 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>90</span>
                <span>{t("whatIf.baseline")}: {baseSystolic}</span>
                <span>200</span>
              </div>
            </div>

            {/* Fasting Glucose Slider */}
            <div className="p-3.5 rounded-xl border border-border/80 bg-card space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">{t("whatIf.glucoseSlider")}</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">
                  {glucose} mg/dL
                </span>
              </div>
              <input
                type="range"
                min="70"
                max="250"
                step="1"
                value={glucose}
                onChange={(e) => {
                  setGlucose(parseInt(e.target.value));
                  setActivePreset(null);
                }}
                className="w-full accent-amber-600 h-1.5 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>70</span>
                <span>{t("whatIf.baseline")}: {baseGlucose}</span>
                <span>250</span>
              </div>
            </div>

            {/* HbA1c Slider */}
            <div className="p-3.5 rounded-xl border border-border/80 bg-card space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">{t("whatIf.hba1cSlider")}</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">
                  {hba1c}%
                </span>
              </div>
              <input
                type="range"
                min="4.5"
                max="12.0"
                step="0.1"
                value={hba1c}
                onChange={(e) => {
                  setHba1c(parseFloat(e.target.value));
                  setActivePreset(null);
                }}
                className="w-full accent-amber-600 h-1.5 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>4.5%</span>
                <span>{t("whatIf.baseline")}: {baseHba1c}%</span>
                <span>12.0%</span>
              </div>
            </div>

            {/* Total Cholesterol */}
            <div className="p-3.5 rounded-xl border border-border/80 bg-card space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">{t("whatIf.cholSlider")}</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {chol} mg/dL
                </span>
              </div>
              <input
                type="range"
                min="120"
                max="320"
                step="1"
                value={chol}
                onChange={(e) => {
                  setChol(parseInt(e.target.value));
                  setActivePreset(null);
                }}
                className="w-full accent-emerald-600 h-1.5 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>120</span>
                <span>{t("whatIf.baseline")}: {baseChol}</span>
                <span>320</span>
              </div>
            </div>

            {/* LDL Cholesterol */}
            <div className="p-3.5 rounded-xl border border-border/80 bg-card space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">{t("whatIf.ldlSlider")}</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {ldl} mg/dL
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="220"
                step="1"
                value={ldl}
                onChange={(e) => {
                  setLdl(parseInt(e.target.value));
                  setActivePreset(null);
                }}
                className="w-full accent-emerald-600 h-1.5 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>50</span>
                <span>{t("whatIf.baseline")}: {baseLdl}</span>
                <span>220</span>
              </div>
            </div>
          </div>
        </div>

        {/* Motivational Footnote */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground border-t border-border/50 pt-3">
          <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
          <span>
            {isHi
              ? "सिम्युलेशन क्लिनिकल जोखिम एल्गोरिदम पर आधारित है। छोटी-छोटी दैनिक सुधार आदतें जोखिम में बड़ी कमी लाती हैं।"
              : "Simulated estimates are mathematically derived from clinical guideline weights. Every sustained lifestyle improvement compounds over time."}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
