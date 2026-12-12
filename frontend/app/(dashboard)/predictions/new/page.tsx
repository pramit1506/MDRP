"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PlusCircle, FileText, Loader2 } from "lucide-react";
import { PredictionForm } from "@/features/prediction/prediction-form";
import type { ParsedPdfFields } from "@/types";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/providers/language-provider";

function PredictionPageContent() {
  const searchParams = useSearchParams();
  const source = searchParams.get("source");
  const [prefillData, setPrefillData] = useState<ParsedPdfFields | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (source === "pdf") {
      const stored = sessionStorage.getItem("pdf_prefill");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setPrefillData(parsed);
          sessionStorage.removeItem("pdf_prefill");
        } catch {
          // Ignore
        }
      }
    }
  }, [source]);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <PlusCircle className="h-5 w-5 text-blue-600" />
          <h1 className="text-2xl font-bold tracking-tight">{t("predictionForm.title")}</h1>
          {prefillData && (
            <Badge variant="success" className="flex items-center gap-1">
              <FileText className="h-3 w-3" />
              {t("predictionForm.prefillBadge")}
            </Badge>
          )}
        </div>
        <p className="text-muted-foreground">
          {prefillData
            ? t("predictionForm.prefillNote")
            : t("predictionForm.subtitle")}
        </p>
      </div>
      <PredictionForm prefillData={prefillData ?? undefined} />
    </div>
  );
}

export default function NewPredictionPage() {
  return (
    <Suspense 
      fallback={
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      }
    >
      <PredictionPageContent />
    </Suspense>
  );
}
