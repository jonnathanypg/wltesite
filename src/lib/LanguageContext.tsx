"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

export type Language = 'es' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

export const DICTIONARY: Record<Language, Record<string, string>> = {
  es: {
    // ── Navigation ──────────────────────────────────────────
    'nav.home': 'Home',
    'nav.lab': 'Labs R&D',
    'nav.agency': 'Agencia FDE',
    'nav.services': 'Servicios',
    'nav.contact': 'Contacto',
    'nav.analyzeWeb': 'Analizar Web',
    'nav.requestAudit': 'Solicitar Auditoría',

    // ── Home Hero ────────────────────────────────────────────
    'hero.badge': '⚡ R&D LAB & FORWARD DEPLOYED ENGINEERING | ENTERPRISE AI ACCELERATION',
    'hero.title1': 'De la Visión Tecnológica a',
    'hero.title2': 'Sistemas en Producción.',
    'hero.titleSub': 'Ingeniería Agéntica e Infraestructura Alineada a su ROI Comercial.',
    'hero.desc': 'Diseñamos, blindamos y desplegamos ecosistemas de software inteligente y agentes autónomos de grado industrial. Fusionamos investigación de vanguardia con ejecución Forward Deployed para convertir la innovación en activos comerciales indestructibles.',
    'hero.ctaPrimary': 'Agendar Evaluación Técnica con un FDE →',
    'hero.ctaSecondary': 'Explorar Ecosistema de Productos',
    'hero.compatibility': 'Infraestructura soberana, orquestación agéntica y stacks compatibles con:',

    // ── Products Showcase (Flagship B2B & B2G) ────────────────
    'products.badge': 'ECOSISTEMA EN PRODUCCIÓN',
    'products.title': 'Tecnología Operando en Producción Real',
    'products.desc': 'Nuestras plataformas insignia resuelven problemas de misión crítica para corporaciones, holdings y entidades públicas en tiempo real.',
    'products.visit': 'Visitar Plataforma',
    'products.liveStatus': 'EN PRODUCCIÓN V3.0',
    'products.govStatus': 'INSTITUCIONAL COMPLIANCE',
    
    'products.aikrofy.name': 'Aikrofy OS',
    'products.aikrofy.tag': 'B2B Enterprise Autonomous Workforce',
    'products.aikrofy.desc': 'Plataforma B2B que despliega una Junta Directiva Virtual (C-Suite de 7 Chiefs con Krof) y fuerza laboral agéntica 360°. Gestiona ventas, finanzas, marketing y operaciones con aceleración de memoria a nivel microsegundo, WhatsApp nativo y servidores MCP.',
    
    'products.govcorex.name': 'AI GovCoreX OS',
    'products.govcorex.tag': 'B2G / GovTech Autonomous Compliance OS',
    'products.govcorex.desc': 'Sistema Operativo Agéntico para el sector público y multilateral. Convierte notas de voz de campo e interacciones comunitarias en registros inalterables y auditorías fiscales en tiempo real, con cumplimiento estricto para ministerios, ONGs y banca de desarrollo.',

    // ── R&D Initiatives (B2C & Socioeconomic) ─────────────────
    'rd.badge': 'WEBLIFETECH LABS · EXPERIMENTOS Y B2C',
    'rd.title': 'Investigación Aplicada y Proyectos Especiales',
    'rd.desc': 'Transferimos descubrimientos de nuestro laboratorio hacia soluciones de alto impacto ciudadano y social.',
    'rd.lefri.name': 'LeFriApp LegalTech',
    'rd.lefri.tag': 'B2C · Triaje Legal Inmediato con IA',
    'rd.lefri.desc': 'Democratización de la orientación jurídica de emergencia para ciudadanos. Triaje legal asistido por IA que estructura casos y conecta leads cualificados con firmas legales verificadas.',
    'rd.exito.name': 'Proyecto Éxito & Bienestar',
    'rd.exito.tag': 'B2C / Social Impact · Optimización Socioeconómica',
    'rd.exito.desc': 'Iniciativas y algoritmos de análisis predictivo orientados a la superación de brechas económicas, nutrición, formación ciudadana e impulso a la productividad de comunidades.',

    // ── API / MCP Resource Mesh ───────────────────────────────
    'mesh.badge': 'INFRAESTRUCTURA ENTERPRISE',
    'mesh.title': 'Protocolo MCP & API Mesh para Agentes de IA',
    'mesh.desc': 'Orquestamos un catálogo unificado de micro y macro operaciones para potenciar agentes de IA de terceros y flujos corporativos.',
    'mesh.macro.title': 'Macro Operaciones & Orquestadores',
    'mesh.macro.desc': 'Invocación de subgrafos cognitivos, simulación de debates C-Suite y generación programática multimedia con MediaSuite 2.0.',
    'mesh.micro.title': 'Micro Operaciones & RAG Soberano',
    'mesh.micro.desc': 'Ingesta RAG ultrarrápida, namespaces aislados por tenant, sincronización CRM y servidores Model Context Protocol (MCP) listos para Claude y asistentes empresariales.',

    // ── Pain Points (Value Proposition) ───────────────────────
    'pain.title': '¿Su empresa busca innovar con Inteligencia Artificial sin arriesgar la operación ni el presupuesto?',
    'pain.desc': 'La brecha entre experimentar con prototipos de IA y poner software rentable en producción es abismal. Resolvemos los cuatro cuellos de botella que frenan el crecimiento institucional:',
    'pain.item1.title': 'Alineación Estratégica & ROI',
    'pain.item1.desc': 'Desarrollamos tecnología diseñada desde el día uno para reducir costos operativos, aumentar conversión y maximizar el margen comercial.',
    'pain.item2.title': 'Ciberseguridad y Aislamiento',
    'pain.item2.desc': 'Cifrado de datos en reposo y tránsito (AES-256), RLS por tenant, resiliencia ante latencia LLM y cero exposición de credenciales.',
    'pain.item3.title': 'Rendimiento de Grado Industrial',
    'pain.item3.desc': 'Estructuras de datos algorítmicas de microsegundos, workers asíncronos y colas de procesamiento resistentes a alta concurrencia.',
    'pain.item4.title': 'Cumplimiento B2B & Licitaciones B2G',
    'pain.item4.desc': 'Arquitecturas preparadas para superar comités de auditoría institucional, normativas SOC2/ISO 27001 y requerimientos de gobierno.',

    // ── Duality Section (Lab + Agency FDE) ─────────────────────
    'dual.title': 'La Sinergia Perfecta: Investigación de Vanguardia y Despliegue en Terreno',
    'dual.subtitle': 'Un modelo único donde cada avance en nuestros laboratorios se traduce de inmediato en ventaja competitiva para su negocio.',
    'dual.fdeMethod.badge': 'FORWARD DEPLOYED METHODOLOGY',
    'dual.fdeMethod.title': '¿Por qué la Metodología FDE supera a las consultoras tradicionales?',
    'dual.fdeMethod.desc': 'No somos gestores de proyecto teóricos. Asignamos un Forward Deployed Engineer (FDE) senior que se integra a su stack y opera con mentalidad de socio técnico.',
    
    'dual.fde.step1.title': '01. Integración Profunda',
    'dual.fde.step1.desc': 'El FDE se conecta a sus canales de trabajo, audita la lógica existente y comprende sus objetivos comerciales de inmediato.',
    'dual.fde.step2.title': '02. Herramientas Agénticas Propietarias',
    'dual.fde.step2.desc': 'Inyectamos la suite de aceleración, RAG y pipelines optimizados desarrollados en WEBLIFETECH Labs para multiplicar la velocidad de entrega.',
    'dual.fde.step3.title': '03. Transferencia & SLAs del 99.9%',
    'dual.fde.step3.desc': 'Blindamos su infraestructura, entregamos código documentado sin vendor lock-in y aseguramos soporte y SLAs de grado enterprise.',

    'dual.standards.title': 'Estándares Técnicos No Negociables',
    'dual.standards.item1.title': 'Código Propio 100%',
    'dual.standards.item1.desc': 'La propiedad intelectual y repositorios pertenecen íntegramente a su empresa tras la liquidación del proyecto.',
    'dual.standards.item2.title': 'Cero Vendor Lock-In',
    'dual.standards.item2.desc': 'Desplegamos en sus propias cuentas de AWS, GCP, Vercel, Supabase o infraestructuras soberanas privadas.',
    'dual.standards.item3.title': 'Documentación & Auditoría',
    'dual.standards.item3.desc': 'Entregamos diagramas ERD, especificaciones OpenAPI/MCP y manuales operativos listos para comités de seguridad.',

    'dual.labs.badge': 'WEBLIFETECH LABS',
    'dual.labs.title': 'R&D Lab en Infraestructura y Agentes Autónomos',
    'dual.labs.desc': 'Desarrollamos internamente orquestadores de IA, sistemas multi-agente con LangGraph, canalizaciones RAG soberanas y modelos de optimización socioeconómica. Investigamos el estado del arte para construir nuestras propias patentes y aceleradores.',
    'dual.labs.cta': 'Explorar Investigaciones del Lab →',
    
    'dual.agency.badge': 'WEBLIFETECH AGENCY',
    'dual.agency.title': 'Forward Deployed Engineering para B2B, B2B2G y B2G',
    'dual.agency.desc': 'Desplegamos ingenieros senior que se integran a su flujo de trabajo. Transformamos proyectos tecnológicos y arquitecturas en plataformas comerciales blindadas, escalables y con soporte continuo bajo SLAs del 99.9%.',
    'dual.agency.cta': 'Conocer Servicios de Agencia →',

    // ── Security Shield ──────────────────────────────────────
    'security.badge': 'BLINDAJE INSTITUCIONAL',
    'security.title': 'Cumplimiento y Privacidad para Licitaciones Públicas y Grandes Corporaciones',
    'security.desc': 'Inyectamos la capa de infraestructura soberana que su organización necesita para superar cualquier comité técnico o regulatorio:',
    'security.item1': 'Cifrado Soberano: Datos protegidos (AES-256 / TLS 1.3)',
    'security.item2': 'Control de Acceso Granular (RBAC + RLS estricto)',
    'security.item3': 'Trazabilidad Inmutable (Structured Audit Logs)',
    'security.item4': 'Compatibilidad ISO/IEC 27001 y SOC2 Type II',

    // ── Social Proof ─────────────────────────────────────────
    'social.badge': 'CASO DE IMPACTO EMPRESARIAL',
    'social.quote': '"WEBLIFETECH transformó nuestra visión tecnológica en un ecosistema de software con arquitectura propia, CI/CD automatizado y un motor agéntico que opera de forma autónoma. No solo cumplieron los plazos, sino que elevaron radicalmente la valoración y solidez de nuestra plataforma."',
    'social.author': 'Sebastián Mora',
    'social.role': 'Emprendedor Serial & Co-fundador Tecnológico',

    // ── Final CTA ────────────────────────────────────────────
    'cta.title': '¿Listo para acelerar su ventaja tecnológica con ingeniería de clase mundial?',
    'cta.desc': 'Conecte con nuestro equipo directivo y reciba una evaluación técnica y estratégica de viabilidad sin costo para su próximo gran paso en IA.',
    'cta.button': 'Agendar Sesión Técnica con un FDE Senior →',

    // ── AuditWLT Tool ────────────────────────────────────────
    'audit.badge': '⚡ AGENTIC AUDIT ENGINE 2026 · AUDITWLT MODULE',
    'audit.title': 'Auditoría de Sitios Web, CMS & Rendimiento',
    'audit.desc': 'Inspección sintáctica y estructural profunda de HTML, CSS, JavaScript, tiempos de respuesta, vulnerabilidades OWASP y perfilamiento técnico para optimización de conversión y seguridad.',
    'audit.urlLabel': 'URL del Sitio Web a Auditar *',
    'audit.emailLabel': 'Email Profesional (para enviar reporte)',
    'audit.cta': 'EJECUTAR AGENTIC AUDIT 2026 NOW →',
    'audit.analyzing': 'Analizando arquitectura en tiempo real...',
  },

  en: {
    // ── Navigation ──────────────────────────────────────────
    'nav.home': 'Home',
    'nav.lab': 'Labs R&D',
    'nav.agency': 'FDE Agency',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.analyzeWeb': 'Analyze Website',
    'nav.requestAudit': 'Request Evaluation',

    // ── Home Hero ────────────────────────────────────────────
    'hero.badge': '⚡ R&D LAB & FORWARD DEPLOYED ENGINEERING | ENTERPRISE AI ACCELERATION',
    'hero.title1': 'From Technological Vision to',
    'hero.title2': 'Production Systems.',
    'hero.titleSub': 'Agentic Engineering & Infrastructure Aligned with Your Commercial ROI.',
    'hero.desc': 'We design, harden, and deploy intelligent software ecosystems and industrial-grade autonomous agents. We merge cutting-edge R&D with Forward Deployed execution to turn technological innovation into unbreakable commercial assets.',
    'hero.ctaPrimary': 'Schedule Technical Evaluation with an FDE →',
    'hero.ctaSecondary': 'Explore Product Ecosystem',
    'hero.compatibility': 'Sovereign infrastructure, agentic orchestration, and enterprise stacks supporting:',

    // ── Products Showcase (Flagship B2B & B2G) ────────────────
    'products.badge': 'LIVE PRODUCTION ECOSYSTEM',
    'products.title': 'Technology Operating in Real-World Production',
    'products.desc': 'Our flagship platforms solve mission-critical challenges for corporations, holdings, and public institutions in real-time.',
    'products.visit': 'Visit Platform',
    'products.liveStatus': 'PRODUCTION V3.0',
    'products.govStatus': 'INSTITUTIONAL COMPLIANCE',
    
    'products.aikrofy.name': 'Aikrofy OS',
    'products.aikrofy.tag': 'B2B Enterprise Autonomous Workforce',
    'products.aikrofy.desc': 'Enterprise B2B platform deploying a Virtual Board of Directors (7-Chief C-Suite powered by Krof) and 360° autonomous workforce. Manages sales, finance, marketing, and operations with sub-millisecond memory caching, native WhatsApp, and MCP servers.',
    
    'products.govcorex.name': 'AI GovCoreX OS',
    'products.govcorex.tag': 'B2G / GovTech Autonomous Compliance OS',
    'products.govcorex.desc': 'Autonomous Agentic Operating System for the public and multilateral sector. Converts field voice notes and community interactions into tamper-proof records and real-time fiscal audits for ministries, NGOs, and development banks.',

    // ── R&D Initiatives (B2C & Socioeconomic) ─────────────────
    'rd.badge': 'WEBLIFETECH LABS · EXPERIMENTS & B2C',
    'rd.title': 'Applied Research & Special Projects',
    'rd.desc': 'We transfer breakthrough discoveries from our lab into high-impact citizen and social solutions.',
    'rd.lefri.name': 'LeFriApp LegalTech',
    'rd.lefri.tag': 'B2C · Immediate AI-Powered Legal Triage',
    'rd.lefri.desc': 'Democratizing emergency legal guidance for everyday citizens. AI-assisted legal triage structuring cases and connecting qualified leads with vetted law firms.',
    'rd.exito.name': 'Project Éxito & Wellbeing',
    'rd.exito.tag': 'B2C / Social Impact · Socioeconomic Optimization',
    'rd.exito.desc': 'Predictive analysis algorithms and initiatives dedicated to bridging economic gaps, community nutrition, civic education, and productivity enhancement.',

    // ── API / MCP Resource Mesh ───────────────────────────────
    'mesh.badge': 'ENTERPRISE INFRASTRUCTURE',
    'mesh.title': 'MCP Protocol & API Mesh for AI Agents',
    'mesh.desc': 'We orchestrate a unified catalog of micro and macro operations to empower 3rd-party AI agents and corporate workflows.',
    'mesh.macro.title': 'Macro Operations & Orchestrators',
    'mesh.macro.desc': 'Cognitive subgraph invocation, C-Suite boardroom simulation, and programmatic multimedia generation powered by MediaSuite 2.0.',
    'mesh.micro.title': 'Micro Operations & Sovereign RAG',
    'mesh.micro.desc': 'High-velocity RAG ingestion, tenant-isolated namespaces, CRM synchronization, and Model Context Protocol (MCP) servers ready for Claude and enterprise assistants.',

    // ── Pain Points (Value Proposition) ───────────────────────
    'pain.title': 'Is your enterprise looking to innovate with AI without risking operations or capital?',
    'pain.desc': 'The chasm between experimenting with AI demos and shipping profitable production software is massive. We eliminate the four bottlenecks that hold institutions back:',
    'pain.item1.title': 'Strategic Alignment & ROI',
    'pain.item1.desc': 'We engineer technology designed from day one to slash operational overhead, lift conversion rates, and maximize commercial margins.',
    'pain.item2.title': 'Cybersecurity & Isolation',
    'pain.item2.desc': 'Data encryption at rest and transit (AES-256), tenant-strict RLS, resilience against LLM latency, and zero credential leakage.',
    'pain.item3.title': 'Industrial-Grade Performance',
    'pain.item3.desc': 'Sub-millisecond data structures, asynchronous Celery workers, and message queues engineered for sustained high-concurrency loads.',
    'pain.item4.title': 'B2B & B2G Institutional Compliance',
    'pain.item4.desc': 'Architectures designed to clear institutional audit committees, SOC2/ISO 27001 security reviews, and strict government procurement checks.',

    // ── Duality Section (Lab + Agency FDE) ─────────────────────
    'dual.title': 'The Perfect Synergy: Pioneering Research and On-the-Ground Deployment',
    'dual.subtitle': 'A unique model where every scientific breakthrough in our lab turns immediately into a commercial moat for your business.',
    'dual.fdeMethod.badge': 'FORWARD DEPLOYED METHODOLOGY',
    'dual.fdeMethod.title': 'Why Does the FDE Methodology Outperform Traditional Consultancies?',
    'dual.fdeMethod.desc': 'We are not theoretical project managers. We deploy a senior Forward Deployed Engineer (FDE) who embeds into your stack and operates with the ownership of a technical co-founder.',
    
    'dual.fde.step1.title': '01. Deep Integration',
    'dual.fde.step1.desc': 'The FDE joins your development channels, audits existing architecture, and aligns directly with your commercial targets.',
    'dual.fde.step2.title': '02. Proprietary Agentic Tooling',
    'dual.fde.step2.desc': 'We inject the acceleration suite, sovereign RAG, and optimized pipelines developed in WEBLIFETECH Labs to multiply development velocity.',
    'dual.fde.step3.title': '03. Handoff & 99.9% SLAs',
    'dual.fde.step3.desc': 'We harden your infrastructure, transfer fully documented code without vendor lock-in, and provide enterprise SLAs.',

    'dual.standards.title': 'Non-Negotiable Engineering Standards',
    'dual.standards.item1.title': '100% Client-Owned Code',
    'dual.standards.item1.desc': 'All intellectual property, repositories, and configurations belong entirely to your company upon project settlement.',
    'dual.standards.item2.title': 'Zero Vendor Lock-In',
    'dual.standards.item2.desc': 'We deploy directly to your own cloud infrastructure in AWS, GCP, Vercel, Supabase, or private sovereign servers.',
    'dual.standards.item3.title': 'Executive Documentation & Audits',
    'dual.standards.item3.desc': 'We deliver detailed ERD diagrams, OpenAPI/MCP schemas, and operations manuals ready for corporate security review boards.',

    'dual.labs.badge': 'WEBLIFETECH LABS',
    'dual.labs.title': 'R&D Lab in Infrastructure and Autonomous Agents',
    'dual.labs.desc': 'We internally develop AI orchestrators, LangGraph multi-agent systems, sovereign RAG pipelines, and socioeconomic optimization models. We investigate the state of the art to produce our own patents and accelerators.',
    'dual.labs.cta': 'Explore Lab Research →',
    
    'dual.agency.badge': 'WEBLIFETECH AGENCY',
    'dual.agency.title': 'Forward Deployed Engineering for B2B, B2B2G and B2G',
    'dual.agency.desc': 'We deploy senior engineers who integrate into your workflow. We transform technology initiatives into hardened, scalable commercial platforms backed by 99.9% SLAs.',
    'dual.agency.cta': 'Explore Agency Services →',

    // ── Security Shield ──────────────────────────────────────
    'security.badge': 'INSTITUTIONAL HARDENING',
    'security.title': 'Compliance & Privacy for Public Bids and Global Enterprises',
    'security.desc': 'We inject the sovereign infrastructure layer required to clear any enterprise technical or regulatory security committee:',
    'security.item1': 'Sovereign Encryption: Data protected with AES-256 and TLS 1.3',
    'security.item2': 'Granular Access Control (Strict RBAC + RLS isolation)',
    'security.item3': 'Immutable Traceability (Structured Audit Logs)',
    'security.item4': 'ISO/IEC 27001 & SOC2 Type II Compatibility',

    // ── Social Proof ─────────────────────────────────────────
    'social.badge': 'FEATURED BUSINESS IMPACT',
    'social.quote': '"WEBLIFETECH transformed our technological vision into a proprietary software ecosystem with automated CI/CD and an autonomous agentic engine. They not only delivered on schedule, but fundamentally elevated the valuation and robustness of our platform."',
    'social.author': 'Sebastián Mora',
    'social.role': 'Serial Entrepreneur & Tech Co-founder',

    // ── Final CTA ────────────────────────────────────────────
    'cta.title': 'Ready to accelerate your technological edge with world-class engineering?',
    'cta.desc': 'Connect with our leadership team and receive a complimentary technical and strategic feasibility evaluation for your next leap in AI.',
    'cta.button': 'Schedule Technical Session with a Senior FDE →',

    // ── AuditWLT Tool ────────────────────────────────────────
    'audit.badge': '⚡ AGENTIC AUDIT ENGINE 2026 · AUDITWLT MODULE',
    'audit.title': 'Website, CMS & Performance Audit Engine',
    'audit.desc': 'Deep syntactic and structural inspection of HTML, CSS, JavaScript, latency thresholds, OWASP vulnerabilities, and technical profiling for conversion and security optimization.',
    'audit.urlLabel': 'Target Website URL *',
    'audit.emailLabel': 'Business Email (to send report)',
    'audit.cta': 'EXECUTE AGENTIC AUDIT 2026 NOW →',
    'audit.analyzing': 'Analyzing architecture in real-time...',
  }
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'es',
  setLang: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('es');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('wlt_lang') as Language;
      if (saved === 'es' || saved === 'en') {
        setLangState(saved);
      }
    } catch (e) {
      // Ignore SSR / localStorage errors
    }

    const handleExternalLang = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent?.detail?.lang && (customEvent.detail.lang === 'es' || customEvent.detail.lang === 'en')) {
        setLangState(customEvent.detail.lang);
      }
    };

    window.addEventListener('wlt:lang-changed', handleExternalLang);
    return () => {
      window.removeEventListener('wlt:lang-changed', handleExternalLang);
    };
  }, []);

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('wlt_lang', newLang);
    } catch (e) {}
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('wlt:lang-changed', { detail: { lang: newLang } }));
    }
  }, []);

  const t = useCallback((key: string): string => {
    const currentPack = DICTIONARY[lang] || DICTIONARY['es'];
    return currentPack[key] || DICTIONARY['es'][key] || key;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
