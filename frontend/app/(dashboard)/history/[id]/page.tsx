"use client";

import { use } from "react";
import { useHistoryDetail } from "@/hooks/use-predictions";
import { PredictionResultView } from "@/features/prediction/prediction-result";
import { SkeletonCard } from "@/components/ui/skeleton";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

import { useLanguage } from "@/providers/language-provider";

export default function HistoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data, isLoading, isError } = useHistoryDetail(id);
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="h-16 w-16 rounded-2xl bg-red-500/10 flex items-center justify-center mb-4">
          <AlertTriangle className="h-8 w-8 text-red-500" />
        </div>
        <h2 className="text-xl font-bold mb-2">{t("history.notFoundTitle")}</h2>
        <p className="text-muted-foreground mb-6">
          {t("history.notFoundDesc")}
        </p>
        <Link href="/history">
          <Button>{t("nav.history")}</Button>
        </Link>
      </div>
    );
  }

  return (
    <PredictionResultView
      result={{
        ...data,
        heart: data.heart_risk,
        diabetes: data.diabetes_risk,
        kidney: data.kidney_risk,
      }}
      backHref="/history"
    />
  );
}
