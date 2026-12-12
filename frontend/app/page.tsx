"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { Heart, Brain, Activity, ArrowRight, Shield, Zap, BarChart3, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/providers/language-provider";
import { LanguageToggle } from "@/components/shared/language-toggle";

export default function LandingPage() {
  const { isSignedIn } = useUser();
  const { t, translations } = useLanguage();

  const features = [
    {
      icon: Heart,
      title: t("landing.heartTitle"),
      description: t("landing.heartDesc"),
      color: "text-red-500",
      bg: "bg-red-500/10",
    },
    {
      icon: Activity,
      title: t("landing.diabetesTitle"),
      description: t("landing.diabetesDesc"),
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      icon: Brain,
      title: t("landing.kidneyTitle"),
      description: t("landing.kidneyDesc"),
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
  ];

  const benefits = translations.landing.benefitsList;

  const howItWorks = [
    {
      step: "01",
      icon: Zap,
      title: t("landing.step1Title"),
      desc: t("landing.step1Desc"),
    },
    {
      step: "02",
      icon: Brain,
      title: t("landing.step2Title"),
      desc: t("landing.step2Desc"),
    },
    {
      step: "03",
      icon: BarChart3,
      title: t("landing.step3Title"),
      desc: t("landing.step3Desc"),
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
              <Activity className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">MDRP</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Bilingual Language Switcher */}
            <LanguageToggle />

            {isSignedIn ? (
              <Link href="/dashboard">
                <Button size="sm">{t("nav.dashboard")}</Button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">{t("nav.signIn")}</Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">{t("nav.getStarted")}</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="container pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm text-blue-700 dark:border-blue-800/50 dark:bg-blue-900/20 dark:text-blue-400 mb-8">
          <Shield className="h-3.5 w-3.5" />
          <span>{t("landing.heroBadge")}</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
          {t("landing.heroTitlePrefix")}{" "}
          <span className="gradient-text">{t("landing.heroTitleHighlight")}</span>
          <br />
          {t("landing.heroTitleSuffix")}
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          {t("landing.heroSubtitle")}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          {isSignedIn ? (
            <Link href="/dashboard">
              <Button size="xl" className="group">
                {t("landing.goToDashboard")}
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/register">
                <Button size="xl" className="group">
                  {t("landing.startAssessment")}
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="xl" variant="outline">
                  {t("landing.viewDemo")}
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { value: t("landing.statDiseaseModels"), label: t("landing.statDiseaseModelsLabel") },
            { value: t("landing.statClinicalMarkers"), label: t("landing.statClinicalMarkersLabel") },
            { value: t("landing.statPdfParsing"), label: t("landing.statPdfParsingLabel") },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-blue-600">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container pb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">{t("landing.featuresTitle")}</h2>
          <p className="text-muted-foreground">{t("landing.featuresSubtitle")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border/50 bg-card p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg} mb-5`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="container pb-20">
        <div className="rounded-2xl bg-gradient-to-br from-blue-600/10 to-emerald-500/10 border border-blue-200/50 dark:border-blue-800/30 p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="default" className="mb-4">{t("landing.benefitsBadge")}</Badge>
              <h2 className="text-3xl font-bold mb-4">
                {t("landing.benefitsTitle")}
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {t("landing.benefitsDesc")}
              </p>
              {isSignedIn ? (
                <Link href="/dashboard">
                  <Button className="group">
                    {t("landing.goToDashboard")}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              ) : (
                <Link href="/register">
                  <Button className="group">
                    {t("nav.getStarted")}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              )}
            </div>
            <div className="grid grid-cols-1 gap-3">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                  <span className="text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container pb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">{t("landing.howItWorksTitle")}</h2>
          <p className="text-muted-foreground">{t("landing.howItWorksSubtitle")}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {howItWorks.map((item) => (
            <div key={item.step} className="text-center">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/10 mb-5">
                <item.icon className="h-7 w-7 text-blue-600" />
              </div>
              <div className="text-xs font-bold text-blue-600 mb-2 tracking-widest uppercase">{item.step}</div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-8">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
              <Activity className="h-3 w-3 text-white" />
            </div>
            <span className="font-semibold text-sm">MDRP</span>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            {t("landing.footerCopyright")}
          </p>
          <p className="text-xs text-muted-foreground">
            {t("landing.footerDisclaimer")}
          </p>
        </div>
      </footer>
    </main>
  );
}
