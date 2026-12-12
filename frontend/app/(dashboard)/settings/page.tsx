"use client";

import React from "react";
import { useTheme } from "@/providers/theme-provider";
import { useLanguage } from "@/providers/language-provider";
import { Monitor, Moon, Sun, Settings2, Server, Shield, Bell, Languages } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useHealthCheck } from "@/hooks/use-health";
import { cn } from "@/lib/utils";

function OptionCard({
  value,
  current,
  icon: Icon,
  label,
  subtitle,
  onClick,
}: {
  value: string;
  current: string | undefined;
  icon: React.ElementType;
  label: string;
  subtitle?: string;
  onClick: () => void;
}) {
  const isActive = current === value;
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 flex-1 text-center cursor-pointer",
        isActive
          ? "border-blue-500 bg-blue-600/10 text-blue-600 dark:text-blue-400"
          : "border-border hover:border-blue-300 text-muted-foreground hover:bg-muted/30"
      )}
      role="radio"
      aria-checked={isActive}
    >
      <Icon className="h-6 w-6" />
      <span className="text-sm font-semibold">{label}</span>
      {subtitle && <span className="text-xs text-muted-foreground">{subtitle}</span>}
    </button>
  );
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { data: health, isError } = useHealthCheck();

  const isHealthy = health?.status === "healthy" && health?.models_loaded;

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Settings2 className="h-6 w-6 text-blue-600" />
          {t("settings.title")}
        </h1>
        <p className="text-muted-foreground mt-1">{t("settings.subtitle")}</p>
      </div>

      {/* Language Preference */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Languages className="h-4 w-4 text-blue-600" />
            {t("settings.languageTitle")}
          </CardTitle>
          <CardDescription>{t("settings.languageDesc")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <OptionCard
              value="en"
              current={language}
              icon={Languages}
              label={t("settings.languageEnglish")}
              subtitle="Default"
              onClick={() => setLanguage("en")}
            />
            <OptionCard
              value="hi"
              current={language}
              icon={Languages}
              label={t("settings.languageHindi")}
              subtitle="देवनागरी"
              onClick={() => setLanguage("hi")}
            />
          </div>
        </CardContent>
      </Card>

      {/* Theme */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("settings.appearanceTitle")}</CardTitle>
          <CardDescription>{t("settings.appearanceDesc")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <OptionCard
              value="light"
              current={theme}
              icon={Sun}
              label={t("settings.themeLight")}
              onClick={() => setTheme("light")}
            />
            <OptionCard
              value="dark"
              current={theme}
              icon={Moon}
              label={t("settings.themeDark")}
              onClick={() => setTheme("dark")}
            />
            <OptionCard
              value="system"
              current={theme}
              icon={Monitor}
              label={t("settings.themeSystem")}
              onClick={() => setTheme("system")}
            />
          </div>
        </CardContent>
      </Card>

      {/* API Status */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Server className="h-4 w-4 text-blue-600" />
            {t("settings.backendTitle")}
          </CardTitle>
          <CardDescription>{t("settings.backendDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "h-3 w-3 rounded-full",
                  isError ? "bg-red-500" : isHealthy ? "bg-emerald-500" : "bg-amber-500 animate-pulse"
                )}
              />
              <div>
                <p className="text-sm font-medium">
                  {isError ? t("nav.apiOffline") : isHealthy ? t("nav.apiOnline") : t("nav.apiConnecting")}
                </p>
                {health && (
                  <p className="text-xs text-muted-foreground">
                    {t("settings.uptime")}: {Math.floor(health.uptime / 60)}m · v{health.version}
                  </p>
                )}
              </div>
            </div>
            <Badge variant={isError ? "destructive" : isHealthy ? "success" : "warning"}>
              {isError ? t("nav.apiOffline") : isHealthy ? t("settings.ready") : t("common.loading")}
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">{t("settings.modelsLoaded")}</p>
              <p className="text-xs text-muted-foreground">{t("settings.modelsStatus")}</p>
            </div>
            <Badge variant={health?.models_loaded ? "success" : "secondary"}>
              {health?.models_loaded ? t("settings.ready") : t("settings.notReady")}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Bell className="h-4 w-4 text-blue-600" />
            {t("settings.notificationsTitle")}
          </CardTitle>
          <CardDescription>{t("settings.notificationsDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            {
              id: "prediction-complete",
              label: t("settings.notifPredictionComplete"),
              desc: t("settings.notifPredictionDesc"),
            },
            {
              id: "pdf-parsed",
              label: t("settings.notifPdfParsed"),
              desc: t("settings.notifPdfDesc"),
            },
            {
              id: "risk-alerts",
              label: t("settings.notifRiskAlerts"),
              desc: t("settings.notifRiskDesc"),
            },
          ].map((item) => {
            const storageKey = `mdrp_notif_${item.id}`;
            const [checked, setChecked] = React.useState<boolean>(() => {
              if (typeof window !== "undefined") {
                const val = localStorage.getItem(storageKey);
                return val !== null ? val === "true" : true;
              }
              return true;
            });

            const handleChange = (val: boolean) => {
              setChecked(val);
              if (typeof window !== "undefined") {
                localStorage.setItem(storageKey, String(val));
              }
            };

            return (
              <div key={item.id} className="flex items-center justify-between">
                <div>
                  <Label htmlFor={item.id} className="text-sm cursor-pointer">
                    {item.label}
                  </Label>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch id={item.id} checked={checked} onCheckedChange={handleChange} />
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Privacy */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Shield className="h-4 w-4 text-blue-600" />
            {t("settings.privacyTitle")}
          </CardTitle>
          <CardDescription>{t("settings.privacyDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">{t("settings.storeHistory")}</p>
              <p className="text-xs text-muted-foreground">{t("settings.storeHistoryDesc")}</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div>
            <p className="text-sm font-medium mb-1">{t("settings.disclaimerTitle")}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {t("settings.disclaimerText")}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
