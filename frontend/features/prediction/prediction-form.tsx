"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { useForm } from "react-hook-form";
import { useDropzone } from "react-dropzone";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  User, Activity, FlaskConical, ClipboardList, CheckCircle2,
  ChevronLeft, ChevronRight, Info, Calculator, Upload, Loader2, X
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import { usePredictMutation } from "@/hooks/use-predictions";
import { parsePdf, validatePdfFile } from "@/services/upload.service";
import { calculateBMI } from "@/lib/utils";
import { predictionSchema, type PredictionFormData } from "@/schemas/prediction.schema";
import type { ParsedPdfFields } from "@/types";
import { useLanguage } from "@/providers/language-provider";

// ─── Form Field with Tooltip ──────────────────────────────────────────────────

function FieldWithTooltip({
  label,
  tooltip,
  unit,
  error,
  children,
  optional = true,
}: {
  label: string;
  tooltip?: string;
  unit?: string;
  error?: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  const { t } = useLanguage();
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1.5">
        <Label className="text-sm">{label}</Label>
        {optional && (
          <span className="text-[10px] text-muted-foreground font-normal">
            ({t("common.optional")})
          </span>
        )}
        {tooltip && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help" />
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-xs">
              {tooltip}
            </TooltipContent>
          </Tooltip>
        )}
        {unit && (
          <span className="ml-auto text-xs text-muted-foreground font-normal">{unit}</span>
        )}
      </div>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ─── Number Input Helper ──────────────────────────────────────────────────────

function NumericInput({
  value,
  onChange,
  onBlur,
  placeholder,
  min,
  max,
  step = "any",
  error,
}: {
  value: number | undefined;
  onChange: (val: number | undefined) => void;
  onBlur?: () => void;
  placeholder?: string;
  min?: number;
  max?: number;
  step?: string;
  error?: string;
}) {
  return (
    <Input
      type="number"
      inputMode="decimal"
      value={value ?? ""}
      onChange={(e) => {
        const v = e.target.value;
        onChange(v === "" ? undefined : parseFloat(v));
      }}
      onBlur={onBlur}
      placeholder={placeholder}
      min={min}
      max={max}
      step={step}
      error={error}
    />
  );
}

// ─── Step 1: Basic Info ───────────────────────────────────────────────────────

function Step1({ form }: { form: ReturnType<typeof useForm<PredictionFormData>> }) {
  const { register, watch, setValue, formState: { errors } } = form;
  const { t } = useLanguage();
  const heightCm = watch("height_cm");
  const weightKg = watch("weight_kg");
  const sex = watch("sex");

  const bmi = heightCm && weightKg ? calculateBMI(heightCm, weightKg) : undefined;

  const getBmiCategoryLabel = (b: number) => {
    if (b < 18.5) return t("predictionForm.bmiUnderweight");
    if (b < 25) return t("predictionForm.bmiNormal");
    if (b < 30) return t("predictionForm.bmiOverweight");
    return t("predictionForm.bmiObese");
  };

  return (
    <div className="grid sm:grid-cols-2 gap-5">
      <div className="sm:col-span-2">
        <FieldWithTooltip label={t("predictionForm.patientName")} optional>
          <Input
            {...register("patient_name")}
            placeholder={t("predictionForm.patientNamePlaceholder")}
            error={errors.patient_name?.message}
          />
        </FieldWithTooltip>
      </div>

      <FieldWithTooltip
        label={t("predictionForm.age")}
        tooltip={t("predictionForm.ageTooltip")}
        unit={t("predictionForm.age")}
        optional={false}
      >
        <NumericInput
          value={watch("age")}
          onChange={(v) => setValue("age", v as number)}
          placeholder={t("predictionForm.agePlaceholder")}
          min={1}
          max={120}
          step="1"
          error={errors.age?.message}
        />
      </FieldWithTooltip>

      <FieldWithTooltip label={t("predictionForm.gender")} optional={false}>
        <Select
          value={sex}
          onValueChange={(v) => setValue("sex", v as "0" | "1")}
        >
          <SelectTrigger>
            <SelectValue placeholder={t("predictionForm.genderPlaceholder")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">{t("predictionForm.male")}</SelectItem>
            <SelectItem value="0">{t("predictionForm.female")}</SelectItem>
          </SelectContent>
        </Select>
        {errors.sex && <p className="text-xs text-red-500 mt-1">{errors.sex.message}</p>}
      </FieldWithTooltip>

      {sex === "0" && (
        <FieldWithTooltip
          label={t("predictionForm.pregnancies")}
          tooltip={t("predictionForm.pregnanciesTooltip")}
        >
          <NumericInput
            value={watch("preg")}
            onChange={(v) => setValue("preg", v)}
            placeholder="0"
            min={0}
            max={25}
            step="1"
          />
        </FieldWithTooltip>
      )}

      <FieldWithTooltip
        label={t("predictionForm.height")}
        tooltip={t("predictionForm.heightTooltip")}
        unit="cm"
      >
        <NumericInput
          value={heightCm}
          onChange={(v) => {
            setValue("height_cm", v);
            if (v && weightKg) setValue("bmi", calculateBMI(v, weightKg));
          }}
          placeholder="170"
          min={50}
          max={300}
          step="1"
          error={errors.height_cm?.message}
        />
      </FieldWithTooltip>

      <FieldWithTooltip
        label={t("predictionForm.weight")}
        tooltip={t("predictionForm.weightTooltip")}
        unit="kg"
      >
        <NumericInput
          value={weightKg}
          onChange={(v) => {
            setValue("weight_kg", v);
            if (heightCm && v) setValue("bmi", calculateBMI(heightCm, v));
          }}
          placeholder="70"
          min={20}
          max={300}
          step="0.1"
          error={errors.weight_kg?.message}
        />
      </FieldWithTooltip>

      {bmi ? (
        <div className="sm:col-span-2">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-600/5 border border-blue-200/50 dark:border-blue-800/30">
            <Calculator className="h-5 w-5 text-blue-600 shrink-0" />
            <div>
              <span className="font-semibold text-blue-600">
                {t("predictionForm.calculatedBmi")}: {bmi}
              </span>
              <span className="text-muted-foreground text-sm ml-2">
                ({getBmiCategoryLabel(bmi)})
              </span>
            </div>
          </div>
        </div>
      ) : (
        <FieldWithTooltip
          label={t("predictionForm.bmiDirect")}
          tooltip={t("predictionForm.bmiTooltip")}
          unit="kg/m²"
        >
          <NumericInput
            value={watch("bmi")}
            onChange={(v) => setValue("bmi", v)}
            placeholder="22.5"
            min={10}
            max={80}
            step="0.1"
            error={errors.bmi?.message}
          />
        </FieldWithTooltip>
      )}
    </div>
  );
}

// ─── Step 2: Vital Signs ──────────────────────────────────────────────────────

function Step2({ form }: { form: ReturnType<typeof useForm<PredictionFormData>> }) {
  const { watch, setValue, formState: { errors } } = form;
  const { t } = useLanguage();

  return (
    <div className="grid sm:grid-cols-2 gap-5">
      <FieldWithTooltip
        label={t("predictionForm.restingBp")}
        tooltip={t("predictionForm.restingBpTooltip")}
        unit="mmHg"
      >
        <NumericInput
          value={watch("systolic_bp")}
          onChange={(v) => setValue("systolic_bp", v)}
          placeholder="120"
          min={50}
          max={300}
          step="1"
          error={errors.systolic_bp?.message}
        />
      </FieldWithTooltip>

      <FieldWithTooltip
        label={`${t("predictionForm.restingBp")} (Diastolic)`}
        tooltip={t("predictionForm.restingBpTooltip")}
        unit="mmHg"
      >
        <NumericInput
          value={watch("diastolic_bp")}
          onChange={(v) => setValue("diastolic_bp", v)}
          placeholder="80"
          min={30}
          max={160}
          step="1"
          error={errors.diastolic_bp?.message}
        />
      </FieldWithTooltip>

      <FieldWithTooltip
        label={t("predictionForm.maxHeartRate")}
        tooltip={t("predictionForm.maxHeartRateTooltip")}
        unit="bpm"
      >
        <NumericInput
          value={watch("thalach")}
          onChange={(v) => setValue("thalach", v)}
          placeholder="150"
          min={30}
          max={250}
          step="1"
          error={errors.thalach?.message}
        />
      </FieldWithTooltip>
    </div>
  );
}

// ─── Step 3: Lab Results ──────────────────────────────────────────────────────

function Step3({ form }: { form: ReturnType<typeof useForm<PredictionFormData>> }) {
  const { watch, setValue, formState: { errors } } = form;
  const { t } = useLanguage();

  const labFields = [
    { key: "glucose", label: t("predictionForm.fastingGlucose"), tooltip: t("predictionForm.fastingGlucoseTooltip"), unit: "mg/dL", placeholder: "95" },
    { key: "bgr", label: t("predictionForm.postPrandialGlucose"), tooltip: t("predictionForm.postPrandialGlucoseTooltip"), unit: "mg/dL", placeholder: "115" },
    { key: "hba1c", label: t("predictionForm.hba1c"), tooltip: t("predictionForm.hba1cTooltip"), unit: "%", placeholder: "5.3" },
    { key: "insulin", label: t("predictionForm.insulin"), tooltip: t("predictionForm.insulinTooltip"), unit: "µU/mL", placeholder: "10" },
    { key: "chol", label: t("predictionForm.cholesterol"), tooltip: t("predictionForm.cholesterolTooltip"), unit: "mg/dL", placeholder: "175" },
    { key: "ldl", label: "LDL Cholesterol", tooltip: "Low-density lipoprotein. Optimal: <100 mg/dL", unit: "mg/dL", placeholder: "90" },
    { key: "hdl", label: "HDL Cholesterol", tooltip: "High-density lipoprotein. Good: >60 mg/dL", unit: "mg/dL", placeholder: "55" },
    { key: "triglycerides", label: "Triglycerides", tooltip: "Blood fat levels. Normal: <150 mg/dL", unit: "mg/dL", placeholder: "115" },
    { key: "sc", label: t("predictionForm.creatinine"), tooltip: t("predictionForm.creatinineTooltip"), unit: "mg/dL", placeholder: "0.9" },
    { key: "bu", label: t("predictionForm.bloodUrea"), tooltip: t("predictionForm.bloodUreaTooltip"), unit: "mg/dL", placeholder: "14" },
    { key: "sod", label: t("predictionForm.sodium"), tooltip: t("predictionForm.sodiumTooltip"), unit: "mEq/L", placeholder: "140" },
    { key: "pot", label: t("predictionForm.potassium"), tooltip: t("predictionForm.potassiumTooltip"), unit: "mEq/L", placeholder: "4.0" },
    { key: "egfr", label: t("predictionForm.egfr"), tooltip: t("predictionForm.egfrTooltip"), unit: "mL/min", placeholder: "95" },
  ] as const;

  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {labFields.map((field) => (
        <FieldWithTooltip
          key={field.key}
          label={field.label}
          tooltip={field.tooltip}
          unit={field.unit}
        >
          <NumericInput
            value={watch(field.key)}
            onChange={(v) => setValue(field.key, v)}
            placeholder={field.placeholder}
            step="0.01"
            error={(errors[field.key] as { message?: string })?.message}
          />
        </FieldWithTooltip>
      ))}
    </div>
  );
}

// ─── Step 4: Medical History ──────────────────────────────────────────────────

function Step4({ form }: { form: ReturnType<typeof useForm<PredictionFormData>> }) {
  const { watch, setValue } = form;
  const { t } = useLanguage();

  const binaryFields = [
    { key: "htn", label: t("predictionForm.hypertensionHistory"), description: "High BP diagnosis" },
    { key: "dm", label: t("predictionForm.diabetesHistory"), description: "Pre-existing diabetes diagnosis" },
    { key: "cad", label: t("predictionForm.cadHistory"), description: "CAD or history of heart conditions" },
    { key: "pe", label: t("predictionForm.pedalEdema"), description: "Swelling in feet or ankles" },
    { key: "ane", label: t("predictionForm.anemia"), description: "Low red blood cells or hemoglobin" },
  ] as const;

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        {binaryFields.map((field) => {
          const value = watch(field.key);
          return (
            <div
              key={field.key}
              className="flex items-start justify-between p-4 rounded-xl border border-border/50 hover:border-border transition-colors"
            >
              <div>
                <div className="text-sm font-medium">{field.label}</div>
                <div className="text-xs text-muted-foreground">{field.description}</div>
              </div>
              <div className="flex gap-2">
                {(["1", "0"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setValue(field.key, value === v ? undefined : v)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                      value === v
                        ? v === "1"
                          ? "bg-red-500 text-white border-red-500"
                          : "bg-emerald-500 text-white border-emerald-500"
                        : "bg-background text-muted-foreground border-border hover:border-foreground"
                    }`}
                  >
                    {v === "1" ? t("common.yes") : t("common.no")}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Appetite */}
      <div className="flex items-start justify-between p-4 rounded-xl border border-border/50 hover:border-border transition-colors">
        <div>
          <div className="text-sm font-medium">{t("predictionForm.appetite")}</div>
          <div className="text-xs text-muted-foreground">
            {t("predictionForm.appetiteGood")} / {t("predictionForm.appetitePoor")}
          </div>
        </div>
        <div className="flex gap-2">
          {([
            { v: "1", label: t("predictionForm.appetiteGood") },
            { v: "0", label: t("predictionForm.appetitePoor") },
          ] as const).map(({ v, label }) => (
            <button
              key={v}
              type="button"
              onClick={() => setValue("appet", watch("appet") === v ? undefined : v)}
              className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                watch("appet") === v
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-background text-muted-foreground border-border hover:border-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Step 5: Review ───────────────────────────────────────────────────────────

function Step5({ form, onSubmit, isLoading }: {
  form: ReturnType<typeof useForm<PredictionFormData>>;
  onSubmit: () => void;
  isLoading: boolean;
}) {
  const values = form.getValues();
  const { t } = useLanguage();

  const reviewGroups = [
    {
      label: t("predictionForm.reviewBasic"),
      fields: [
        { label: t("predictionForm.patientName"), value: values.patient_name || t("common.notAvailable") },
        { label: t("predictionForm.age"), value: values.age ? `${values.age}` : t("common.notAvailable") },
        {
          label: t("predictionForm.gender"),
          value: values.sex === "1" ? t("predictionForm.male") : values.sex === "0" ? t("predictionForm.female") : t("common.notAvailable"),
        },
        { label: t("predictionForm.bmiDirect"), value: values.bmi ? `${values.bmi} kg/m²` : t("common.notAvailable") },
      ],
    },
    {
      label: t("predictionForm.reviewVitals"),
      fields: [
        {
          label: t("predictionForm.restingBp"),
          value: values.systolic_bp && values.diastolic_bp ? `${values.systolic_bp}/${values.diastolic_bp} mmHg` : t("common.notAvailable"),
        },
        { label: t("predictionForm.maxHeartRate"), value: values.thalach ? `${values.thalach} bpm` : t("common.notAvailable") },
      ],
    },
    {
      label: t("predictionForm.reviewLab"),
      fields: [
        { label: t("predictionForm.fastingGlucose"), value: values.glucose ? `${values.glucose} mg/dL` : t("common.notAvailable") },
        { label: t("predictionForm.hba1c"), value: values.hba1c ? `${values.hba1c}%` : t("common.notAvailable") },
        { label: t("predictionForm.cholesterol"), value: values.chol ? `${values.chol} mg/dL` : t("common.notAvailable") },
        { label: t("predictionForm.creatinine"), value: values.sc ? `${values.sc} mg/dL` : t("common.notAvailable") },
        { label: t("predictionForm.egfr"), value: values.egfr ? `${values.egfr} mL/min` : t("common.notAvailable") },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-200/50 dark:border-amber-800/30 flex gap-3">
        <Info className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-medium text-amber-600">
            {t("predictionResult.usedDefaultsNote")}
          </p>
        </div>
      </div>

      {reviewGroups.map((group) => (
        <div key={group.label}>
          <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
            {group.label}
          </h3>
          <div className="grid sm:grid-cols-2 gap-2">
            {group.fields.map((field) => (
              <div key={field.label} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/30">
                <span className="text-sm text-muted-foreground">{field.label}</span>
                <span className={`text-sm font-medium ${field.value === t("common.notAvailable") ? "text-muted-foreground" : ""}`}>
                  {field.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <Button
        onClick={onSubmit}
        loading={isLoading}
        size="xl"
        className="w-full mt-4"
      >
        {isLoading ? t("predictionForm.calculating") : t("predictionForm.submitPrediction")}
      </Button>
    </div>
  );
}

// ─── Main Form Component ──────────────────────────────────────────────────────

interface PredictionFormProps {
  prefillData?: ParsedPdfFields;
}

function mapPdfPrefill(prefillData?: ParsedPdfFields): Partial<PredictionFormData> {
  if (!prefillData) {
    return {};
  }

  return {
    age: prefillData.age ?? undefined,
    systolic_bp: prefillData.systolic_bp ?? undefined,
    diastolic_bp: prefillData.diastolic_bp ?? undefined,
    glucose: prefillData.glucose ?? undefined,
    bgr: prefillData.bgr ?? undefined,
    hba1c: prefillData.hba1c ?? undefined,
    insulin: prefillData.insulin ?? undefined,
    chol: prefillData.chol ?? undefined,
    ldl: prefillData.ldl ?? undefined,
    hdl: prefillData.hdl ?? undefined,
    triglycerides: prefillData.triglycerides ?? undefined,
    sc: prefillData.sc ?? undefined,
    bu: prefillData.bu ?? undefined,
    sod: prefillData.sod ?? undefined,
    pot: prefillData.pot ?? undefined,
    egfr: prefillData.egfr ?? undefined,
    htn: prefillData.htn != null ? String(prefillData.htn) as "0" | "1" : undefined,
    dm: prefillData.dm != null ? String(prefillData.dm) as "0" | "1" : undefined,
    cad: prefillData.cad != null ? String(prefillData.cad) as "0" | "1" : undefined,
    appet: prefillData.appet != null ? String(prefillData.appet) as "0" | "1" : undefined,
    pe: prefillData.pe != null ? String(prefillData.pe) as "0" | "1" : undefined,
    ane: prefillData.ane != null ? String(prefillData.ane) as "0" | "1" : undefined,
  };
}

export function PredictionForm({ prefillData }: PredictionFormProps) {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const { getToken } = useAuth();
  const { t } = useLanguage();
  const { mutateAsync: predict, isPending } = usePredictMutation();
  const prefillValues = useMemo(() => mapPdfPrefill(prefillData), [prefillData]);

  const stepsConfig = useMemo(() => [
    { id: 1, title: t("predictionForm.step1Title"), icon: User, description: t("predictionForm.step1Desc") },
    { id: 2, title: t("predictionForm.step2Title"), icon: Activity, description: t("predictionForm.step2Desc") },
    { id: 3, title: t("predictionForm.step3Title"), icon: FlaskConical, description: t("predictionForm.step3Desc") },
    { id: 4, title: t("predictionForm.step4Title"), icon: ClipboardList, description: t("predictionForm.step4Desc") },
    { id: 5, title: t("predictionForm.step5Title"), icon: CheckCircle2, description: t("predictionForm.step5Desc") },
  ], [t]);

  // Inline PDF upload state
  const [isUploadingPdf, setIsUploadingPdf] = useState(false);
  const [pdfSuccessBanner, setPdfSuccessBanner] = useState<{
    filename: string;
    count: number;
    method: string;
  } | null>(null);

  const form = useForm<PredictionFormData>({
    resolver: zodResolver(predictionSchema),
    defaultValues: prefillValues,
    mode: "onChange",
  });

  useEffect(() => {
    if (prefillData) {
      form.reset(prefillValues);
    }
  }, [form, prefillData, prefillValues]);

  const handleInlinePdfUpload = useCallback(async (file: File) => {
    const err = validatePdfFile(file);
    if (err) {
      toast.error(err);
      return;
    }

    setIsUploadingPdf(true);
    try {
      const token = await getToken();
      const res = await parsePdf(token || "", file);
      if (res.success && res.extracted) {
        const mapped = mapPdfPrefill(res.extracted);
        form.reset({ ...form.getValues(), ...mapped });
        if (res.report_id) {
          sessionStorage.setItem("uploaded_report_id", res.report_id);
        }
        setPdfSuccessBanner({
          filename: file.name,
          count: res.count,
          method: res.method === "openrouter" ? "OpenRouter" : res.method === "gemini_ai" ? "Gemini AI" : "Pattern Matching",
        });
        toast.success(`Extracted ${res.count} biomarkers from ${file.name}!`);
      }
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { error?: { message?: string } } } })
        ?.response?.data?.error?.message || "Failed to parse PDF report";
      toast.error(msg);
    } finally {
      setIsUploadingPdf(false);
    }
  }, [form, getToken]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      if (acceptedFiles[0]) handleInlinePdfUpload(acceptedFiles[0]);
    },
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
  });

  const handleNext = useCallback(async () => {
    if (step < 5) setStep((s) => s + 1);
  }, [step]);

  const handleBack = useCallback(() => {
    if (step > 1) setStep((s) => s - 1);
  }, [step]);

  const handleSubmit = useCallback(async () => {
    const values = form.getValues();

    // Build payload — convert string booleans to numbers
    const payload: Record<string, number | string | undefined> = {
      age: values.age,
      sex: values.sex ? parseInt(values.sex) : undefined,
      preg: values.preg,
      bmi: values.bmi,
      height_cm: values.height_cm,
      weight_kg: values.weight_kg,
      systolic_bp: values.systolic_bp,
      diastolic_bp: values.diastolic_bp,
      thalach: values.thalach,
      glucose: values.glucose,
      bgr: values.bgr,
      hba1c: values.hba1c,
      insulin: values.insulin,
      chol: values.chol,
      ldl: values.ldl,
      hdl: values.hdl,
      triglycerides: values.triglycerides,
      sc: values.sc,
      bu: values.bu,
      sod: values.sod,
      pot: values.pot,
      egfr: values.egfr,
      htn: values.htn != null ? parseInt(values.htn) : undefined,
      dm: values.dm != null ? parseInt(values.dm) : undefined,
      cad: values.cad != null ? parseInt(values.cad) : undefined,
      appet: values.appet != null ? parseInt(values.appet) : undefined,
      pe: values.pe != null ? parseInt(values.pe) : undefined,
      ane: values.ane != null ? parseInt(values.ane) : undefined,
      patient_name: values.patient_name,
    };

    // Remove undefined values
    const clean = Object.fromEntries(
      Object.entries(payload).filter(([, v]) => v !== undefined && v !== "")
    );

    if (Object.keys(clean).length < 2) {
      toast.error("Please fill in at least a few fields before submitting");
      return;
    }

    // Attach uploaded report linkage if present
    const uploadedReportId = typeof window !== "undefined" ? sessionStorage.getItem("uploaded_report_id") : null;
    if (uploadedReportId) {
      clean.report_id = uploadedReportId;
    }

    try {
      const result = await predict(clean);
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("uploaded_report_id");
      }
      toast.success(t("predictionForm.successMessage"));
      if (result.success && result.prediction_id) {
        router.push(`/history/${result.prediction_id}`);
      } else if (result.success) {
        sessionStorage.setItem("latest_prediction", JSON.stringify(result));
        router.push("/predictions/result");
      }
    } catch {
      // Error handled in hook
    }
  }, [form, predict, router, t]);

  const progress = (step / stepsConfig.length) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Integrated PDF Quick Upload Card */}
      {step === 1 && !pdfSuccessBanner && (
        <div
          {...getRootProps()}
          className={`p-4 rounded-xl border-2 border-dashed transition-all cursor-pointer ${
            isDragActive
              ? "border-blue-500 bg-blue-500/10"
              : "border-border/80 bg-muted/20 hover:border-blue-400 hover:bg-muted/40"
          }`}
        >
          <input {...getInputProps()} />
          <div className="flex items-center gap-3.5">
            <div className="h-10 w-10 rounded-xl bg-blue-600/10 flex items-center justify-center shrink-0">
              {isUploadingPdf ? (
                <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
              ) : (
                <Upload className="h-5 w-5 text-blue-600" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-foreground">
                {isUploadingPdf ? t("upload.extracting") : t("upload.dropPrompt")}
              </p>
              <p className="text-[11px] text-muted-foreground truncate">
                {t("upload.dropSubtext")}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isUploadingPdf}
              className="text-xs shrink-0"
            >
              PDF
            </Button>
          </div>
        </div>
      )}

      {/* PDF Success Banner */}
      {pdfSuccessBanner && (
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-300 dark:border-emerald-800 text-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>
              <strong>{t("upload.fieldsExtracted", { count: pdfSuccessBanner.count })}</strong>{" "}
              <span className="font-mono text-emerald-700 dark:text-emerald-400">
                {pdfSuccessBanner.filename}
              </span>{" "}
              ({pdfSuccessBanner.method})
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setPdfSuccessBanner(null)}
            className="h-6 w-6 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      )}

      {/* Progress Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {stepsConfig.map((s) => (
            <button
              key={s.id}
              onClick={() => s.id < step && setStep(s.id)}
              className={`flex flex-col items-center gap-1 group ${s.id <= step ? "cursor-pointer" : "cursor-default"}`}
            >
              <div
                className={`h-9 w-9 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  step === s.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : s.id < step
                    ? "bg-emerald-500 text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {s.id < step ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <s.icon className="h-4 w-4" />
                )}
              </div>
              <span className={`text-xs font-medium hidden sm:block transition-colors ${
                step === s.id ? "text-blue-600" : "text-muted-foreground"
              }`}>
                {s.title}
              </span>
            </button>
          ))}
        </div>
        <Progress value={progress} className="h-1.5" />
        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
          <span>
            {t("history.pageOf", { current: step, total: stepsConfig.length })}
          </span>
          <span>{stepsConfig[step - 1].description}</span>
        </div>
      </div>

      {/* Form Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {(() => {
              const S = stepsConfig[step - 1];
              return <S.icon className="h-5 w-5 text-blue-600" />;
            })()}
            {stepsConfig[step - 1].title}
          </CardTitle>
          <CardDescription>{stepsConfig[step - 1].description}</CardDescription>
        </CardHeader>
        <CardContent>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {step === 1 && <Step1 form={form} />}
              {step === 2 && <Step2 form={form} />}
              {step === 3 && <Step3 form={form} />}
              {step === 4 && <Step4 form={form} />}
              {step === 5 && (
                <Step5 form={form} onSubmit={handleSubmit} isLoading={isPending} />
              )}
            </motion.div>
          </AnimatePresence>

          {step < 5 && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                {t("common.back")}
              </Button>
              <Button onClick={handleNext}>
                {t("common.next")}
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
