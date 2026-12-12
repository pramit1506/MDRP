"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCcw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { logger } from "@/lib/logger";
import { useLanguage } from "@/providers/language-provider";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLanguage();

  useEffect(() => {
    // Log the error to our custom logger
    logger.error(error, { digest: error.digest, source: 'error.tsx boundary' });
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-64 py-20 text-center">
      <div className="h-16 w-16 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6">
        <AlertTriangle className="h-8 w-8 text-red-500" />
      </div>
      <h2 className="text-xl font-bold mb-2">{t("errors.boundaryTitle")}</h2>
      <p className="text-muted-foreground text-sm mb-2 max-w-sm">
        {error.message || t("errors.boundaryDesc")}
      </p>
      {error.digest && (
        <p className="text-xs text-muted-foreground mb-6 font-mono">Error ID: {error.digest}</p>
      )}
      <div className="flex gap-3">
        <Button onClick={reset}>
          <RefreshCcw className="h-4 w-4 mr-2" />
          {t("errors.tryAgain")}
        </Button>
        <Link href="/dashboard">
          <Button variant="outline">
            <Home className="h-4 w-4 mr-2" />
            {t("nav.dashboard")}
          </Button>
        </Link>
      </div>
    </div>
  );
}
