"use client";

import Link from "next/link";
import {
  ArrowRight, ShieldCheck, CheckCircle2,
  Lock, Database, Server, Award, ExternalLink,
  Cpu, Briefcase, Sparkles, Network, Terminal, Code2, Users2, Building2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-grid relative pb-24 selection:bg-primary/30">

      {/* SECTION 1: HERO ENTERPRISE */}
      <section className="relative pt-20 pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] bg-primary/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center relative z-10">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-300 text-[11px] sm:text-xs font-mono font-medium mb-6 sm:mb-8 backdrop-blur-md shadow-inner max-w-full text-left sm:text-center">
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping shrink-0" />
            <span className="truncate sm:whitespace-normal">{t('hero.badge')}</span>
          </div>

          {/* H1 */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-headline font-extrabold tracking-tight mb-6 leading-[1.15] sm:leading-[1.1] text-white">
            {t('hero.title1')} <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
              {t('hero.title2')}
            </span>
            <br />
            <span className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-muted-foreground block mt-2">
              {t('hero.titleSub')}
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed px-2">
            {t('hero.desc')}
          </p>

          {/* Dual CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 max-w-full">
            <Link href="/calificar" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto h-auto min-h-12 sm:min-h-14 py-3.5 px-6 sm:px-8 text-sm sm:text-base bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-full font-bold shadow-xl shadow-orange-500/25 transition-all group whitespace-normal leading-snug text-center max-w-full">
                {t('hero.ctaPrimary')}
                <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5 group-hover:translate-x-1 transition-transform inline-block shrink-0" />
              </Button>
            </Link>
            <a href="#productos-flagship" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-auto min-h-12 sm:min-h-14 py-3.5 px-6 sm:px-8 text-sm sm:text-base border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10 rounded-full font-bold whitespace-normal leading-snug text-center max-w-full">
                {t('hero.ctaSecondary')}
              </Button>
            </a>
          </div>

          {/* Compatibility logos */}
          <div className="pt-8 border-t border-white/5 max-w-4xl mx-auto">
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 sm:mb-6">
              {t('hero.compatibility')}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 md:gap-6 text-xs sm:text-sm font-mono text-muted-foreground">
              {['AWS / GCP Enterprise', 'FastAPI & Python 3.14', 'Next.js 15+ App Router', 'LangGraph Multi-Agent', 'Pinecone Vector DB', 'Model Context Protocol (MCP)'].map((platform) => (
                <span key={platform} className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/[0.03] border border-white/10 text-white font-medium shadow-sm hover:border-cyan-500/40 transition-colors">
                  ⚡ {platform}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: FLAGSHIP PRODUCTS IN PRODUCTION (B2B & B2G) */}
      <section id="productos-flagship" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-t border-white/5">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
            {t('products.badge')}
          </span>
          <h2 className="text-2xl sm:text-4xl font-headline font-bold text-white mt-4 mb-3 sm:mb-4">
            {t('products.title')}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            {t('products.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          
          {/* Card 1: Aikrofy (B2B) */}
          <div className="glass p-6 sm:p-8 rounded-3xl border-cyan-500/30 hover:border-cyan-400/60 transition-all flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Building2 className="w-32 h-32 text-cyan-400" />
            </div>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-semibold">
                  {t('products.liveStatus')}
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  {t('products.aikrofy.tag')}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-headline font-bold text-white mb-2 flex items-center gap-3">
                {t('products.aikrofy.name')}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {t('products.aikrofy.desc')}
              </p>

              <div className="space-y-2.5 mb-8 text-xs sm:text-sm text-slate-300 font-mono">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>Junta Directiva LangGraph: 7 Chiefs con Copiloto Krof</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>Capa de Aceleración: $<span className="text-cyan-300">&lt;0.1ms</span> en estructuras de datos en memoria</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>Omnicanal: WhatsApp nativo, Webchat y LiveKit/Twilio Voice</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <a
                href="https://aikrofy.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-block"
              >
                <Button className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-full gap-2 text-xs sm:text-sm px-6">
                  {t('products.visit')}
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
              <span className="text-xs font-mono text-muted-foreground text-center sm:text-right">
                aikrofy.com ↗
              </span>
            </div>
          </div>

          {/* Card 2: AI GovCoreX (B2G) */}
          <div className="glass p-6 sm:p-8 rounded-3xl border-blue-500/30 hover:border-blue-400/60 transition-all flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <ShieldCheck className="w-32 h-32 text-blue-400" />
            </div>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 font-mono text-xs font-semibold">
                  {t('products.govStatus')}
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  {t('products.govcorex.tag')}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-headline font-bold text-white mb-2 flex items-center gap-3">
                {t('products.govcorex.name')}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {t('products.govcorex.desc')}
              </p>

              <div className="space-y-2.5 mb-8 text-xs sm:text-sm text-slate-300 font-mono">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>Ingesta por voz: WhatsApp Voice Notes procesadas en campo</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>Auditoría en tiempo real: Trazabilidad inalterable de fondos</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0" />
                  <span>Multi-Actor: Organismos multilaterales, ministerios y GADs</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <a
                href="https://aigovcorex.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-block"
              >
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full gap-2 text-xs sm:text-sm px-6 shadow-lg shadow-blue-600/30">
                  {t('products.visit')}
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
              <span className="text-xs font-mono text-muted-foreground text-center sm:text-right">
                aigovcorex.com ↗
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: APPLIED R&D & B2C SPECIAL INITIATIVES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-white/5">
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            {t('rd.badge')}
          </span>
          <h2 className="text-2xl sm:text-3xl font-headline font-bold text-white mt-4 mb-3">
            {t('rd.title')}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            {t('rd.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card: LeFriApp */}
          <div className="glass p-6 sm:p-7 rounded-2xl border-white/10 hover:border-amber-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-amber-400 font-bold">[ LEGALTECH B2C ]</span>
                <span className="text-xs text-muted-foreground font-mono">{t('rd.lefri.tag')}</span>
              </div>
              <h3 className="text-xl font-headline font-bold text-white mb-2">
                {t('rd.lefri.name')}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                {t('rd.lefri.desc')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/5 text-[11px] font-mono text-slate-400">
              <span className="px-2.5 py-1 rounded-md bg-white/5">Google Gemini AI</span>
              <span className="px-2.5 py-1 rounded-md bg-white/5">Node.js + MongoDB</span>
              <span className="px-2.5 py-1 rounded-md bg-white/5">Triaje Anti-UPL</span>
            </div>
          </div>

          {/* Card: Proyecto Éxito */}
          <div className="glass p-6 sm:p-7 rounded-2xl border-white/10 hover:border-amber-500/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-amber-400 font-bold">[ IMPACTO SOCIAL & BIENESTAR ]</span>
                <span className="text-xs text-muted-foreground font-mono">{t('rd.exito.tag')}</span>
              </div>
              <h3 className="text-xl font-headline font-bold text-white mb-2">
                {t('rd.exito.name')}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                {t('rd.exito.desc')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/5 text-[11px] font-mono text-slate-400">
              <span className="px-2.5 py-1 rounded-md bg-white/5">Análisis Predictivo</span>
              <span className="px-2.5 py-1 rounded-md bg-white/5">Desarrollo Comunitario</span>
              <span className="px-2.5 py-1 rounded-md bg-white/5">Nutrición & Productividad</span>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 4: ENTERPRISE API & MCP RESOURCE MESH */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-white/5">
        <div className="glass p-6 sm:p-10 rounded-3xl border-cyan-500/25 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-white/10 pb-8">
            <div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 uppercase tracking-widest">
                {t('mesh.badge')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-headline font-bold text-white mt-3 mb-2">
                {t('mesh.title')}
              </h2>
              <p className="text-sm text-muted-foreground max-w-2xl">
                {t('mesh.desc')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-cyan-300 shrink-0">
                ⚡ REST v1 + HTTP/SSE MCP
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="flex items-center gap-2 mb-2 text-cyan-400 text-sm font-bold font-mono">
                <Code2 className="h-4 w-4" /> {t('mesh.macro.title')}
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3">
                {t('mesh.macro.desc')}
              </p>
              <div className="text-[11px] font-mono text-slate-400 space-y-1">
                <div>• Endpoint: <code className="text-cyan-300">/v1/agents/invoke</code></div>
                <div>• Generación de medios: <code className="text-cyan-300">MediaSuite 2.0 (Remotion + Celery)</code></div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="flex items-center gap-2 mb-2 text-blue-400 text-sm font-bold font-mono">
                <Network className="h-4 w-4" /> {t('mesh.micro.title')}
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3">
                {t('mesh.micro.desc')}
              </p>
              <div className="text-[11px] font-mono text-slate-400 space-y-1">
                <div>• Servidor MCP: <code className="text-blue-300">/api/companies/&#123;id&#125;/mcp</code></div>
                <div>• Ingesta y Vector DB: <code className="text-blue-300">/v1/knowledge/ingest (Pinecone)</code></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: ENTERPRISE PAIN POINTS & VALUE PROPOSITION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-t border-white/5">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-4xl font-headline font-bold text-white mb-3 sm:mb-4">
            {t('pain.title')}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            {t('pain.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {[
            { icon: Award, titleKey: 'pain.item1.title', descKey: 'pain.item1.desc', border: 'hover:border-amber-500/40', bg: 'bg-amber-500/10', color: 'text-amber-400' },
            { icon: Lock, titleKey: 'pain.item2.title', descKey: 'pain.item2.desc', border: 'hover:border-cyan-500/40', bg: 'bg-cyan-500/10', color: 'text-cyan-400' },
            { icon: Server, titleKey: 'pain.item3.title', descKey: 'pain.item3.desc', border: 'hover:border-blue-500/40', bg: 'bg-blue-500/10', color: 'text-blue-400' },
            { icon: ShieldCheck, titleKey: 'pain.item4.title', descKey: 'pain.item4.desc', border: 'hover:border-emerald-500/40', bg: 'bg-emerald-500/10', color: 'text-emerald-400' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className={`glass p-6 rounded-2xl border-white/5 ${item.border} transition-all group flex flex-col justify-between`}>
                <div>
                  <div className={`w-12 h-12 rounded-xl ${item.bg} border border-white/10 flex items-center justify-center ${item.color} mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base sm:text-lg font-headline font-bold text-white mb-2">{t(item.titleKey)}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{t(item.descKey)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: FORWARD DEPLOYED METHODOLOGY & LAB SYNERGY */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-t border-white/5">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
            {t('dual.fdeMethod.badge')}
          </span>
          <h2 className="text-2xl sm:text-4xl font-headline font-bold text-white mt-4 mb-3">
            {t('dual.fdeMethod.title')}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl mx-auto">
            {t('dual.fdeMethod.desc')}
          </p>
        </div>

        {/* 3 Pasos FDE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass p-6 sm:p-8 rounded-3xl border-blue-500/20 hover:border-blue-500/40 transition-all">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold mb-4 font-mono">01</div>
            <h3 className="text-lg sm:text-xl font-headline font-bold text-white mb-2">
              {t('dual.fde.step1.title')}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {t('dual.fde.step1.desc')}
            </p>
          </div>

          <div className="glass p-6 sm:p-8 rounded-3xl border-cyan-500/20 hover:border-cyan-500/40 transition-all">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold mb-4 font-mono">02</div>
            <h3 className="text-lg sm:text-xl font-headline font-bold text-white mb-2">
              {t('dual.fde.step2.title')}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {t('dual.fde.step2.desc')}
            </p>
          </div>

          <div className="glass p-6 sm:p-8 rounded-3xl border-indigo-500/20 hover:border-indigo-500/40 transition-all">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold mb-4 font-mono">03</div>
            <h3 className="text-lg sm:text-xl font-headline font-bold text-white mb-2">
              {t('dual.fde.step3.title')}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {t('dual.fde.step3.desc')}
            </p>
          </div>
        </div>

        {/* Estándares Técnicos */}
        <div className="glass p-6 sm:p-8 rounded-3xl border-white/10 mb-12">
          <h3 className="text-lg sm:text-xl font-headline font-bold text-white text-center mb-6">
            {t('dual.standards.title')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center sm:text-left">
              <h4 className="text-sm sm:text-base font-bold text-cyan-300 mb-1">
                ✓ {t('dual.standards.item1.title')}
              </h4>
              <p className="text-xs text-muted-foreground">
                {t('dual.standards.item1.desc')}
              </p>
            </div>
            <div className="text-center sm:text-left">
              <h4 className="text-sm sm:text-base font-bold text-blue-300 mb-1">
                ✓ {t('dual.standards.item2.title')}
              </h4>
              <p className="text-xs text-muted-foreground">
                {t('dual.standards.item2.desc')}
              </p>
            </div>
            <div className="text-center sm:text-left">
              <h4 className="text-sm sm:text-base font-bold text-indigo-300 mb-1">
                ✓ {t('dual.standards.item3.title')}
              </h4>
              <p className="text-xs text-muted-foreground">
                {t('dual.standards.item3.desc')}
              </p>
            </div>
          </div>
        </div>

        {/* Dual Cards: Lab vs Agency */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="glass p-6 sm:p-8 rounded-3xl border-cyan-500/20 hover:border-cyan-500/50 transition-all flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                {t('dual.labs.badge')}
              </span>
              <h3 className="text-xl sm:text-2xl font-headline font-bold text-white mt-4 mb-3">{t('dual.labs.title')}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">{t('dual.labs.desc')}</p>
            </div>
            <Link href="/lab">
              <Button variant="outline" className="w-full border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10 rounded-full font-bold text-xs sm:text-sm">
                {t('dual.labs.cta')}
              </Button>
            </Link>
          </div>

          <div className="glass p-6 sm:p-8 rounded-3xl border-blue-500/20 hover:border-blue-500/50 transition-all flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                {t('dual.agency.badge')}
              </span>
              <h3 className="text-xl sm:text-2xl font-headline font-bold text-white mt-4 mb-3">{t('dual.agency.title')}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">{t('dual.agency.desc')}</p>
            </div>
            <Link href="/agency">
              <Button variant="outline" className="w-full border-blue-500/40 text-blue-300 hover:bg-blue-500/10 rounded-full font-bold text-xs sm:text-sm">
                {t('dual.agency.cta')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7: SECURITY & COMPLIANCE SHIELD */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-white/5">
        <div className="glass p-6 sm:p-10 rounded-3xl border-cyan-500/20">
          <div className="max-w-3xl">
            <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 uppercase tracking-widest">
              {t('security.badge')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-headline font-bold text-white mt-4 mb-3">
              {t('security.title')}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mb-6 sm:mb-8">{t('security.desc')}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm text-cyan-100">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>{t(`security.item${n}`)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: SOCIAL PROOF */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-white/5">
        <div className="glass p-6 sm:p-10 rounded-3xl border-orange-500/20 bg-gradient-to-br from-orange-500/5 via-transparent to-transparent">
          <div className="flex items-center gap-2 text-orange-400 text-xs font-mono uppercase tracking-widest mb-4">
            <Award className="h-4 w-4" /> {t('social.badge')}
          </div>
          <blockquote className="text-lg sm:text-2xl font-headline italic text-white mb-6 leading-relaxed">
            {t('social.quote')}
          </blockquote>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center font-bold text-orange-400 text-sm">
              SM
            </div>
            <div>
              <div className="font-bold text-white text-sm sm:text-base">{t('social.author')}</div>
              <div className="text-xs text-muted-foreground">{t('social.role')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL PERSUASIVE CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-headline font-extrabold text-white mb-4 sm:mb-6">
          {t('cta.title')}
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground mb-8 sm:mb-10 max-w-2xl mx-auto px-2">
          {t('cta.desc')}
        </p>
        <Link href="/calificar" className="inline-block max-w-full w-full sm:w-auto">
          <Button size="lg" className="w-full sm:w-auto h-auto min-h-14 sm:min-h-16 py-3.5 px-6 sm:px-10 text-sm sm:text-base md:text-lg bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-full font-bold shadow-2xl shadow-orange-500/30 transition-all whitespace-normal leading-snug text-center max-w-full">
            {t('cta.button')}
          </Button>
        </Link>
      </section>

    </main>
  );
}

