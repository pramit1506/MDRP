"use client";

import Link from "next/link";
import { Activity, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/providers/language-provider";
import { LanguageToggle } from "@/components/shared/language-toggle";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-8 text-center relative">
      <div className="absolute top-4 right-4">
        <LanguageToggle />
      </div>
      <div className="mb-8">
        <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 flex items-center justify-center mx-auto mb-6">
          <Activity className="h-12 w-12 text-blue-600" />
        </div>
        <h1 className="text-7xl font-bold gradient-text mb-4">{t("errors.notFoundCode")}</h1>
        <h2 className="text-2xl font-bold mb-2">{t("errors.notFoundTitle")}</h2>
        <p className="text-muted-foreground max-w-sm mx-auto">
          {t("errors.notFoundDesc")}
        </p>
      </div>
      <div className="flex gap-3">
        <Link href="/dashboard">
          <Button>
            <Home className="h-4 w-4 mr-2" />
            {t("errors.goHome")}
          </Button>
        </Link>
        <Button variant="outline" onClick={() => history.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          {t("errors.goBack")}
        </Button>
      </div>
    </div>
  );
}
