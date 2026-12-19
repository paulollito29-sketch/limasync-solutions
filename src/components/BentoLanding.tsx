"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getWhatsAppUrl } from "../utils/whatsapp";
import GlassRings3D from "./GlassRings3D";
import IsometricAutomation3D from "./IsometricAutomation3D";
import CatalogPhone3D from "./CatalogPhone3D";
import WebScreen3D from "./WebScreen3D";
import WhatsAppConnect3D from "./WhatsAppConnect3D";
import CrmGlassRings3D from "./CrmGlassRings3D";

interface BentoLandingProps {
  email: string;
}

const EMIL_EASE = [0.23, 1, 0.32, 1] as const;

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.5, ease: EMIL_EASE },
};

const METHODOLOGY = [
  {
    num: "01/",
    title: "Descubrimiento",
    desc: "Definimos objetivos comerciales, alcance y presupuesto cerrado en una reunión directa de 15 minutos.",
  },
  {
    num: "02/",
    title: "Diseño y UX",
    desc: "Creamos un prototipo interactivo con foco en conversión móvil y estética de clase mundial en 24 horas.",
  },
  {
    num: "03/",
    title: "Desarrollo",
    desc: "Ingeniería limpia en Astro 5, React 19 y TypeScript con PageSpeed 99/100 y SEO/IA desde el día uno.",
  },
  {
    num: "04/",
    title: "Lanzamiento",
    desc: "Publicamos en tu dominio con SSL, capacitación incluida y saldo 50/50 solo contra conformidad total.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "“Cumplieron la entrega en 72 horas exactas y nuestra web ahora carga al instante con 99/100 en Google.”",
    name: "Carlos M.",
    role: "Fundador de ArteSano",
    initials: "CM",
    color: "#0ea5e9",
  },
  {
    quote:
      "“El sistema ERP y cotizador automático nos ahorra más de 12 horas semanales en control de inventario.”",
    name: "Valeria P.",
    role: "Directora en ModaLima",
    initials: "VP",
    color: "#ec4899",
  },
  {
    quote:
      "“El trato directo con ingenieros y el pago 50/50 contra entrega nos dio total confianza desde el inicio.”",
    name: "Diego S.",
    role: "Gerente en Clínica Nova",
    initials: "DS",
    color: "#10b981",
  },
  {
    quote:
      "“Nuestro catálogo integrado con WhatsApp multiplicó los pedidos diarios desde la primera semana.”",
    name: "Sofía L.",
    role: "Directora en Café Origen",
    initials: "SL",
    color: "#6366f1",
  },
];

function TypewriterTestimonialCard({
  t,
}: {
  t: (typeof TESTIMONIALS)[number];
}) {
  const [typedCount, setTypedCount] = useState(t.quote.length);
  const [isTyping, setIsTyping] = useState(false);
  const timerRef = useRef<number | null>(null);

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    setTypedCount(t.quote.length);
    setIsTyping(false);
    return stopTimer;
  }, [t.quote]);

  const handleMouseEnter = () => {
    stopTimer();
    setIsTyping(true);
    setTypedCount(0);
    let idx = 0;
    timerRef.current = window.setInterval(() => {
      idx += 2;
      if (idx >= t.quote.length) {
        setTypedCount(t.quote.length);
        setIsTyping(false);
        stopTimer();
      } else {
        setTypedCount(idx);
      }
    }, 18);
  };

  const handleMouseLeave = () => {
    stopTimer();
    setTypedCount(t.quote.length);
    setIsTyping(false);
  };

  return (
    <article
      className="ls-testi-card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div>
        <div className="ls-stars" aria-label="5 estrellas">★★★★★</div>
        <div className="ls-typewriter-wrap" style={{ marginTop: "10px" }}>
          {/* Hidden ghost copy locks card height so zero layout shift happens while typing */}
          <p className="ls-testi-quote ls-typewriter-ghost" aria-hidden="true">
            {t.quote}
          </p>
          <p className="ls-testi-quote ls-typewriter-live">
            {t.quote.slice(0, typedCount)}
            {isTyping && <span className="ls-type-cursor" aria-hidden="true">|</span>}
          </p>
        </div>
      </div>
      <div className="ls-testi-author">
        <span
          className="ls-testi-avatar"
          style={{ background: t.color }}
          aria-hidden="true"
        >
          {t.initials}
        </span>
        <div>
          <div className="ls-testi-name">{t.name}</div>
          <div className="ls-testi-role">{t.role}</div>
        </div>
      </div>
    </article>
  );
}

const PLANS = [
  {
    name: "Plan Landing",
    price: "S/ 499",
    sub: "Entrega en 72h · 99/100 PageSpeed",
    featured: false,
    badge: "",
    features: [
      "Diseño editorial a medida",
      "Dominio .com propio y SSL",
      "Integración directa a WhatsApp",
      "Optimizado para SEO e IA",
      "Garantía de pago 50/50",
    ],
    cta: "Empezar Ahora",
    msg: "Hola LimaSync, quiero empezar el Plan Landing / Web Corporativa (S/ 499).",
  },
  {
    name: "Plan E-Commerce Pro",
    price: "S/ 990",
    sub: "⚡ 99/100 PageSpeed · Ventas 24/7",
    featured: true,
    badge: "Recomendado",
    features: [
      "Catálogo dinámico con variantes",
      "Pedidos automáticos a WhatsApp",
      "Control de stock en tiempo real",
      "Panel autogestionable ligero",
      "Optimizado para SEO y Google",
    ],
    cta: "Empezar Ahora",
    msg: "Hola LimaSync, quiero empezar el Plan E-Commerce Pro (S/ 990).",
  },
  {
    name: "Plan Enterprise Custom",
    price: "S/ 1,890",
    sub: "Desde S/ 1,890 · Sprints quincenales",
    featured: false,
    badge: "",
    features: [
      "Sistema ERP / CRM multialmacén",
      "Cotizaciones PDF en 1 clic",
      "Automatizaciones y Bots con IA",
      "Base PostgreSQL + Cloud dedicado",
      "Código fuente 100% a tu nombre",
    ],
    cta: "Empezar Ahora",
    msg: "Hola LimaSync, quiero cotizar el Plan Enterprise Custom / ERP (Desde S/ 1,890).",
  },
];

function TechBrandIcon({ id }: { id: string }) {
  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
          <circle cx="18" cy="18" r="3.2" fill="#38bdf8" />
          <ellipse cx="18" cy="18" rx="14" ry="5.6" stroke="#38bdf8" strokeWidth="1.9" />
          <ellipse cx="18" cy="18" rx="14" ry="5.6" stroke="#38bdf8" strokeWidth="1.9" transform="rotate(60 18 18)" />
          <ellipse cx="18" cy="18" rx="14" ry="5.6" stroke="#38bdf8" strokeWidth="1.9" transform="rotate(120 18 18)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
          <circle cx="18" cy="18" r="14" fill="#0f172a" stroke="#ffffff" strokeWidth="1.8" />
          <path d="M12.5 24V12l12.8 15.6" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23.5 12v8.5" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case "astro":
      return (
        <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
          <path d="M18 5L27 27H22L19.8 21.5H16.2L14 27H9L18 5Z" fill="url(#astroGrad)" />
          <path d="M14.5 26.5c1.5 3 5.5 3.5 7 0.5-1.5 1.2-3.5 1.2-5 0.3-1-.6-1.5-1.3-2-.8Z" fill="#fb923c" />
          <defs>
            <linearGradient id="astroGrad" x1="9" y1="5" x2="27" y2="27">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#fb923c" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "angular":
      return (
        <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
          <path d="M18 4L30 8.5L28 24.5L18 32L8 24.5L6 8.5L18 4Z" fill="url(#angGrad)" />
          <path d="M18 9.5L24.5 24H21.6L20.3 20.8H15.7L14.4 24H11.5L18 9.5ZM18 14.4L16.5 18.2H19.5L18 14.4Z" fill="#ffffff" />
          <defs>
            <linearGradient id="angGrad" x1="6" y1="4" x2="30" y2="32">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
          <path d="M18 4L30 11V25L18 32L6 25V11L18 4Z" fill="rgba(34,197,94,0.2)" stroke="#4ade80" strokeWidth="2.1" />
          <text x="18" y="22.5" textAnchor="middle" fill="#4ade80" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">JS</text>
        </svg>
      );
    case "spring":
      return (
        <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
          <path d="M29 8C29 19 23.5 29 13.5 29C9.5 29 7 27 7 24C7 15 16 10 29 8Z" fill="url(#sprGrad)" />
          <path d="M11 24.5C15 21 20 17.5 25.5 13" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <defs>
            <linearGradient id="sprGrad" x1="7" y1="8" x2="29" y2="29">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
          <path d="M18 6c-5 0-5.5 2.2-5.5 4.5V14h8v1.5H10c-2.5 0-4.5 2-4.5 5.5s1.8 5.5 4.5 5.5h2.5v-3.5c0-2.8 2.2-5 5-5h6c2.2 0 4-1.8 4-4V10.5C27.5 7.8 24.5 6 18 6Z" fill="#38bdf8" />
          <path d="M18 30c5 0 5.5-2.2 5.5-4.5V22h-8v-1.5H26c2.5 0 4.5-2 4.5-5.5s-1.8-5.5-4.5-5.5h-2.5V13c0 2.8-2.2 5-5 5h-6c-2.2 0-4 1.8-4 4v3.5C8.5 28.2 11.5 30 18 30Z" fill="#facc15" />
          <circle cx="15.2" cy="10" r="1.4" fill="#0f172a" />
          <circle cx="20.8" cy="26" r="1.4" fill="#0f172a" />
        </svg>
      );
    case "postgres":
      return (
        <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
          <ellipse cx="18" cy="10" rx="11" ry="4.5" fill="#60a5fa" />
          <path d="M7 10v8c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5v-8" stroke="#60a5fa" strokeWidth="2.2" fill="rgba(96,165,250,0.22)" />
          <path d="M7 18v8c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5v-8" stroke="#3b82f6" strokeWidth="2.2" fill="rgba(59,130,246,0.28)" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
          <path d="M10.5 16c1-4 3.5-6 7.5-6 4.8 0 5.6 3.5 8 4 1.6.4 3-.2 4.2-1.8-1 4-3.5 6-7.5 6-4.8 0-5.6-3.5-8-4-1.6-.4-3 .2-4.2 1.8ZM5.8 23.5c1-4 3.5-6 7.5-6 4.8 0 5.6 3.5 8 4 1.6.4 3-.2 4.2-1.8-1 4-3.5 6-7.5 6-4.8 0-5.6-3.5-8-4-1.6-.4-3 .2-4.2 1.8Z" fill="#38bdf8" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
          <rect x="8" y="14" width="4.5" height="4" rx="1" fill="#38bdf8" />
          <rect x="13.5" y="14" width="4.5" height="4" rx="1" fill="#38bdf8" />
          <rect x="19" y="14" width="4.5" height="4" rx="1" fill="#38bdf8" />
          <rect x="13.5" y="9" width="4.5" height="4" rx="1" fill="#60a5fa" />
          <rect x="19" y="9" width="4.5" height="4" rx="1" fill="#60a5fa" />
          <path d="M5 19.5h22c2 0 4-.8 4.8-2.2-.8-1.5-2.6-1.8-3.8-1.2-.3-1.2-1-2.2-2-2.8-1 1.2-1.2 3-.6 4.2H5c0 6.5 4.2 10.5 11.5 10.5 7 0 12.2-3.5 14-8.5" stroke="#38bdf8" strokeWidth="2.1" fill="rgba(56,189,248,0.2)" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "openai":
      return (
        <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
          <circle cx="18" cy="18" r="12" stroke="url(#aiGrad)" strokeWidth="2.1" strokeDasharray="6 3" />
          <path d="M18 8.5L20.5 15.5L27.5 18L20.5 20.5L18 27.5L15.5 20.5L8.5 18L15.5 15.5L18 8.5Z" fill="url(#aiGrad)" />
          <defs>
            <linearGradient id="aiGrad" x1="6" y1="6" x2="30" y2="30">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
          <circle cx="18" cy="18" r="13.5" fill="url(#waTechGrad)" />
          <path d="M18 10.5c-4.1 0-7.5 3.3-7.5 7.4 0 1.3.35 2.6 1 3.7L10.5 25.5l4-1c1.1.6 2.3.9 3.5.9 4.1 0 7.5-3.3 7.5-7.5 0-4.1-3.4-7.4-7.5-7.4zm4.3 10.5c-.2.5-1.1 1-1.5 1-.4.1-.9.1-1.4-.1-.3-.1-.7-.2-1.3-.5-2.2-1-3.7-3.2-3.8-3.4-.1-.2-.9-1.2-.9-2.3 0-1.1.6-1.6.8-1.9.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4.2.4.6 1.5.7 1.6.1.1.1.2 0 .4l-.2.4-.3.4c-.1.1-.2.2-.1.5.1.2.6 1 1.2 1.5.8.8 1.6 1 1.8 1.1.2.1.4.1.5-.1.1-.1.6-.6.7-.9.2-.2.3-.2.5-.1.2.1 1.3.6 1.5.7.2.1.4.2.4.3.1.1.1.6-.1 1.1z" fill="#ffffff" />
          <defs>
            <linearGradient id="waTechGrad" x1="6" y1="6" x2="30" y2="30">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
          </defs>
        </svg>
      );
  }
}

export default function BentoLanding({ email }: BentoLandingProps) {
  const [scrolled, setScrolled] = useState(false);
  const [testiIdx, setTestiIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const heroWaMsg =
    "Hola LimaSync Solutions, quiero cotizar un proyecto web o sistema a medida con entrega ágil y garantía 50/50.";

  const visibleTestimonials = [
    TESTIMONIALS[testiIdx % TESTIMONIALS.length],
    TESTIMONIALS[(testiIdx + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(testiIdx + 2) % TESTIMONIALS.length],
  ];

  const prevTesti = () =>
    setTestiIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextTesti = () => setTestiIdx((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <div className="ls-page">
      {/* STICKY GLASS NAVBAR */}
      <header className={`ls-sticky-nav ${scrolled ? "is-scrolled" : ""}`} role="banner">
        <div className="ls-nav-inner">
          <a href="#top" className="ls-brand">
            <svg viewBox="0 0 32 32" width="28" height="28" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="navLogoA" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#c4b5fd" />
                  <stop offset="50%" stopColor="#818cf8" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
                <linearGradient id="navLogoB" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f472b6" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
              </defs>
              <rect x="4" y="9" width="15" height="14" rx="7" transform="rotate(-32 11.5 16)" stroke="url(#navLogoA)" strokeWidth="3.2" />
              <rect x="13" y="9" width="15" height="14" rx="7" transform="rotate(-32 20.5 16)" stroke="url(#navLogoB)" strokeWidth="3.2" />
            </svg>
            <span>LimaSync</span>
          </a>

          <nav className="ls-nav-links" aria-label="Navegación principal">
            <a href="#servicios">Servicios</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#metodologia">Metodología</a>
            <a href="#precios">Precios</a>
            <a href="#nosotros">Nosotros</a>
            <span className="ls-peru-badge">
              <span className="ls-peru-dot" aria-hidden="true" />
              Perú
            </span>
          </nav>

          <div className="ls-nav-actions">
            <a href="#proyectos" className="ls-nav-ghost">
              Ver casos
            </a>
            <a
              href={getWhatsAppUrl(heroWaMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="ls-pill-dark"
            >
              <span>Cotizar proyecto</span>
              <span className="ls-pill-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </header>

      {/* ================================================================
          1. IRIDESCENT HERO + THREE.JS 3D GLASS RINGS + FLOATING WIDGETS
         ================================================================ */}
      <section className="ls-hero-band" aria-label="Presentación">
        <div className="ls-wrap">
          <div className="ls-hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EMIL_EASE }}
            >
              <div className="ls-kicker-pill">
                <span aria-hidden="true">✦</span>
                <span>ESTUDIO DIGITAL • DISEÑO &amp; SOFTWARE</span>
              </div>

              <h1 className="ls-hero-h1">
                Webs y sistemas que hacen despegar tu negocio
              </h1>

              <p className="ls-hero-lead">
                Desarrollamos experiencias web de alta conversión, catálogos
                integrados con WhatsApp y sistemas automatizados que aceleran tu
                crecimiento.
              </p>

              <div className="ls-hero-ctas">
                <a
                  href={getWhatsAppUrl(heroWaMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ls-pill-dark ls-pill-lg"
                >
                  <span>Cotizar proyecto</span>
                  <span className="ls-pill-arrow" aria-hidden="true">→</span>
                </a>
                <a href="#proyectos" className="ls-pill-glass">
                  Ver portafolio
                </a>
              </div>

              <div className="ls-trust-row">
                <span>✦ 99/100 PageSpeed</span>
                <span>✦ Soporte 24/7</span>
                <span>✦ +120 pymes impulsadas</span>
              </div>
            </motion.div>

            {/* Right 3D Glass Rings + Animated Floating Glass Cards */}
            <motion.div
              className="ls-hero-stage"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EMIL_EASE }}
            >
              <div className="ls-stage-glow" aria-hidden="true" />
              <GlassRings3D />

              {/* Floating Card 1: Pedido por WhatsApp */}
              <div className="ls-float-card ls-float-wa">
                <div className="ls-float-wa-head">
                  <span className="ls-wa-badge-sm" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="11" height="11" fill="#ffffff">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.81 2.03.96.3.15.5.22.57.35.08.13.08.73-.16 1.41z" />
                    </svg>
                  </span>
                  <span>Pedido por WhatsApp</span>
                </div>
                <div className="ls-float-wa-row">
                  <div className="ls-wa-thumb-box" aria-hidden="true">
                    <svg viewBox="0 0 36 36" width="26" height="26" fill="none">
                      <path d="M13 9a5 5 0 0 1 10 0" stroke="#784421" strokeWidth="2.2" strokeLinecap="round" />
                      <rect x="8" y="9" width="20" height="21" rx="6" fill="#9c6644" />
                      <rect x="10.5" y="10.5" width="15" height="9" rx="3.5" fill="#b07d56" />
                      <rect x="11" y="21" width="14" height="7" rx="2.5" fill="#7f4f24" />
                      <rect x="16" y="18.5" width="4" height="2.8" rx="1" fill="#e6ccb2" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ opacity: 0.82 }}>Nuevo pedido:</div>
                    <strong>Catálogo #042</strong>
                  </div>
                </div>
                <a
                  href={getWhatsAppUrl("Hola LimaSync, quiero un catálogo integrado con WhatsApp.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ls-float-wa-btn"
                >
                  Enviar a WhatsApp
                </a>
              </div>

              {/* Floating Speed Pills */}
              <div className="ls-float-pills">
                <div className="ls-mini-pill">⚡ 0.4s Carga</div>
                <div className="ls-mini-pill">100% Optimizado</div>
              </div>

              {/* Floating Card 2: CRM Ventas with Animated Path */}
              <div className="ls-float-card ls-float-crm">
                <div style={{ fontSize: "0.8rem", fontWeight: 700, marginBottom: "6px" }}>
                  CRM Ventas
                </div>
                <svg viewBox="0 0 210 74" width="100%" height="66" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="heroCrmFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M8 62 C38 58, 62 54, 92 52 C124 50, 148 34, 194 16 L194 66 L8 66 Z"
                    fill="url(#heroCrmFill)"
                  />
                  <motion.path
                    d="M8 62 C38 58, 62 54, 92 52 C124 50, 148 34, 194 16"
                    stroke="#34d399"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.3, delay: 0.35, ease: EMIL_EASE }}
                  />
                  <circle cx="56" cy="55" r="4" fill="#34d399" stroke="#ffffff" strokeWidth="1.8" />
                  <circle cx="104" cy="50" r="4" fill="#34d399" stroke="#ffffff" strokeWidth="1.8" />
                  <circle cx="148" cy="37" r="4" fill="#34d399" stroke="#ffffff" strokeWidth="1.8" />
                  <circle cx="194" cy="16" r="4.5" fill="#4ade80" stroke="#ffffff" strokeWidth="2" />
                  <g transform="translate(47, 32)">
                    <rect width="18" height="16" rx="5" fill="rgba(255,255,255,0.28)" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
                    <path d="M9 4.5v7M5.5 8h7" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
                  </g>
                  <g transform="translate(95, 27)">
                    <rect width="18" height="16" rx="5" fill="rgba(255,255,255,0.28)" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
                    <path d="M9 4.5v7M5.5 8h7" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
                  </g>
                  <g transform="translate(139, 13)">
                    <rect width="18" height="16" rx="5" fill="rgba(255,255,255,0.28)" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
                    <path d="M9 4.5v7M5.5 8h7" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
                  </g>
                </svg>
                <div className="ls-crm-metrics">
                  <div>
                    <div className="ls-crm-val">+184%</div>
                    <div className="ls-crm-lbl">Crecimiento</div>
                  </div>
                  <div>
                    <div className="ls-crm-val">Activamente</div>
                    <div className="ls-crm-lbl">Ventas activas</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. BENTO GRID: NUESTROS SERVICIOS DE ALTO IMPACTO (Video 00:02)
         ================================================================ */}
      <section id="servicios" className="ls-dark-sec" aria-label="Servicios de Alto Impacto">
        <div className="ls-wrap">
          <motion.div className="ls-center-head" {...fadeUp}>
            <div className="ls-center-kicker">BENTO GRID</div>
            <h2 className="ls-center-h2">Nuestros Servicios de Alto Impacto</h2>
          </motion.div>

          <div className="vid-bento-grid">
            {/* LEFT TALL CARD: WEBS CORPORATIVAS WITH 3D STUDIO DISPLAY SCREEN */}
            <motion.a
              href={getWhatsAppUrl("Hola LimaSync, quiero cotizar una Web Corporativa (S/ 499).")}
              target="_blank"
              rel="noopener noreferrer"
              className="vid-bento-card vid-card-webs"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: EMIL_EASE }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="vid-bento-title">Webs Corporativas</span>
                <span className="vid-glass-pill">⚡ 99/100 PageSpeed</span>
              </div>

              <WebScreen3D />

              <div className="vid-webs-foot-pills">
                <span className="vid-glass-pill vid-white-pill">✓ Optimizado para SEO</span>
                <span className="vid-cta-hover-btn">
                  <span>Cotizar Web</span>
                  <span className="ls-pill-arrow" aria-hidden="true">→</span>
                </span>
              </div>
            </motion.a>

            {/* MIDDLE TOP CARD: INTEGRACIÓN A WHATSAPP WITH FULL 3D FLOATING CHAT + WA BADGE */}
            <motion.a
              href={getWhatsAppUrl("Hola LimaSync, quiero integrar automatización con WhatsApp.")}
              target="_blank"
              rel="noopener noreferrer"
              className="vid-bento-card vid-card-wa-mini"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EMIL_EASE }}
            >
              <span className="vid-bento-title">
                Conexión a<br />WhatsApp
              </span>
              <WhatsAppConnect3D />
              <span className="vid-cta-hover-btn" style={{ width: "fit-content" }}>
                <span>Conectar</span>
                <span className="ls-pill-arrow" aria-hidden="true">→</span>
              </span>
            </motion.a>

            {/* MIDDLE BOTTOM CARD: CRM & ERP WITH TRANSPARENT 3D CRYSTAL RINGS */}
            <motion.a
              href={getWhatsAppUrl("Hola LimaSync, quiero cotizar un CRM o sistema ERP.")}
              target="_blank"
              rel="noopener noreferrer"
              className="vid-bento-card vid-card-crm-mini"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EMIL_EASE }}
            >
              <span className="vid-bento-title">CRM &amp; ERP</span>
              <CrmGlassRings3D />
              <span className="vid-cta-hover-btn" style={{ width: "fit-content" }}>
                <span>🚀 Lanzamiento</span>
                <span className="ls-pill-arrow" aria-hidden="true">→</span>
              </span>
            </motion.a>

            {/* RIGHT TALL CARD: CATÁLOGOS WHATSAPP WITH REAL THREE.JS 3D PHONE */}
            <motion.a
              href={getWhatsAppUrl("Hola LimaSync, quiero cotizar un Catálogo Online con WhatsApp (S/ 990).")}
              target="_blank"
              rel="noopener noreferrer"
              className="vid-bento-card vid-card-catalog"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EMIL_EASE }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" }}>
                <span className="vid-bento-title">
                  Catálogos<br />WhatsApp
                </span>
                <span className="vid-cta-hover-btn">
                  <span>Cotizar</span>
                  <span className="ls-pill-arrow" aria-hidden="true">→</span>
                </span>
              </div>

              <CatalogPhone3D />
            </motion.a>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. ISOMETRIC AUTOMATION + ANALYTICS TABLET + 4-STEP METHODOLOGY
             (Video 00:03 - 00:04)
         ================================================================ */}
      <section id="proyectos" className="ls-dark-sec" style={{ paddingTop: "1rem" }} aria-label="Automatización y Metodología">
        <div className="ls-wrap">
          <div className="ls-showcase-grid">
            {/* LEFT: Interactive 3D Three.js Isometric Connected System */}
            <motion.div className="ls-iso-stage" {...fadeUp}>
              <IsometricAutomation3D />
            </motion.div>

            {/* RIGHT: Sleek 3D-Angled iPad Pro CRM Dashboard + Animated Circular +184% Gauge */}
            <motion.div className="ls-tablet-wrap" {...fadeUp}>
              <div className="ls-tablet-frame">
                <span className="ls-tablet-camera" aria-hidden="true" />
                <div className="ls-tablet-screen">
                  <div className="ls-tab-head">
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span
                        style={{
                          width: "22px",
                          height: "22px",
                          borderRadius: "6px",
                          background: "linear-gradient(135deg, #4f46e5, #38bdf8)",
                          display: "grid",
                          placeItems: "center",
                          color: "#fff",
                          fontSize: "0.7rem",
                          fontWeight: 800,
                        }}
                      >
                        L
                      </span>
                      <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "0.86rem" }}>
                        LimaSync · Panel Ejecutivo
                      </span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span className="ls-tab-live-pill">● Sincronizado en vivo</span>
                    </div>
                  </div>

                  <div className="ls-tab-kpis">
                    <div className="ls-tab-kpi">
                      <div className="ls-tab-kpi-lbl">Crecimiento</div>
                      <div className="ls-tab-kpi-val" style={{ color: "#16a34a" }}>+184%</div>
                      <div className="ls-tab-kpi-bar"><span style={{ width: "86%", background: "#22c55e" }} /></div>
                    </div>
                    <div className="ls-tab-kpi">
                      <div className="ls-tab-kpi-lbl">Pedidos WA</div>
                      <div className="ls-tab-kpi-val" style={{ color: "#0284c7" }}>1,420</div>
                      <div className="ls-tab-kpi-bar"><span style={{ width: "74%", background: "#38bdf8" }} /></div>
                    </div>
                    <div className="ls-tab-kpi">
                      <div className="ls-tab-kpi-lbl">PageSpeed</div>
                      <div className="ls-tab-kpi-val" style={{ color: "#4f46e5" }}>99/100</div>
                      <div className="ls-tab-kpi-bar"><span style={{ width: "99%", background: "#6366f1" }} /></div>
                    </div>
                    <div className="ls-tab-kpi">
                      <div className="ls-tab-kpi-lbl">Facturado</div>
                      <div className="ls-tab-kpi-val" style={{ color: "#ea580c" }}>S/ 48.2k</div>
                      <div className="ls-tab-kpi-bar"><span style={{ width: "82%", background: "#fb923c" }} /></div>
                    </div>
                  </div>

                  <div className="ls-tab-charts">
                    <div className="ls-tab-panel">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                        <span style={{ fontSize: "0.72rem", fontWeight: 700 }}>Ventas Mensuales</span>
                        <span style={{ fontSize: "0.64rem", color: "#16a34a", fontWeight: 700, background: "#dcfce7", padding: "2px 7px", borderRadius: "99px" }}>
                          +34.8% mes
                        </span>
                      </div>
                      <svg viewBox="0 0 220 92" width="100%" height="90" fill="none">
                        <defs>
                          <linearGradient id="tabArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.34" />
                            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <line x1="4" y1="28" x2="214" y2="28" stroke="#f1f5f9" strokeWidth="1" />
                        <line x1="4" y1="56" x2="214" y2="56" stroke="#f1f5f9" strokeWidth="1" />
                        <path d="M4 78 C36 66, 58 58, 92 48 C128 38, 158 24, 212 10 L212 86 L4 86 Z" fill="url(#tabArea)" />
                        <motion.path
                          d="M4 78 C36 66, 58 58, 92 48 C128 38, 158 24, 212 10"
                          stroke="#4f46e5"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: EMIL_EASE }}
                        />
                        <circle cx="92" cy="48" r="3.5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
                        <circle cx="156" cy="25" r="3.5" fill="#a855f7" stroke="#ffffff" strokeWidth="1.5" />
                        <circle cx="210" cy="10.5" r="4.5" fill="#4f46e5" stroke="#ffffff" strokeWidth="2" />
                      </svg>
                    </div>

                    <div className="ls-tab-panel" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ fontSize: "0.72rem", fontWeight: 700, marginBottom: "6px" }}>
                        Canales Activos
                      </div>
                      <svg viewBox="0 0 88 88" width="84" height="84">
                        <circle cx="44" cy="44" r="30" stroke="#e2e8f0" strokeWidth="10" fill="none" />
                        {/* Multi-color segmented donut matching video 00:03-00:04 */}
                        <circle cx="44" cy="44" r="30" stroke="#6366f1" strokeWidth="10" fill="none" strokeDasharray="86 189" transform="rotate(-90 44 44)" />
                        <circle cx="44" cy="44" r="30" stroke="#38bdf8" strokeWidth="10" fill="none" strokeDasharray="52 189" strokeDashoffset="-88" transform="rotate(-90 44 44)" />
                        <circle cx="44" cy="44" r="30" stroke="#fb923c" strokeWidth="10" fill="none" strokeDasharray="34 189" strokeDashoffset="-142" transform="rotate(-90 44 44)" />
                        <text x="44" y="48" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="800">
                          92%
                        </text>
                      </svg>
                    </div>
                  </div>

                  {/* Mini Live Activity Footer Strip inside Tablet */}
                  <div className="ls-tab-activity">
                    <span>✓ Pedido #042 · WhatsApp Bot · S/ 298</span>
                    <span style={{ color: "#16a34a", fontWeight: 700 }}>Automático</span>
                  </div>
                </div>
              </div>

              {/* Floating Frosted Circular Gauge with Animated Green Arc (Video 00:03-00:04) */}
              <div className="ls-floating-gauge" aria-hidden="true">
                <svg viewBox="0 0 100 100" className="ls-gauge-ring">
                  <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.16)" strokeWidth="6" fill="none" />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="42"
                    stroke="#4ade80"
                    strokeWidth="6"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="264"
                    initial={{ strokeDashoffset: 264 }}
                    whileInView={{ strokeDashoffset: 48 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.3, ease: EMIL_EASE }}
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <span className="ls-gauge-val">+184%</span>
                <span className="ls-gauge-lbl">Crecimiento</span>
              </div>
            </motion.div>
          </div>

          {/* 4-STEP METHODOLOGY CARDS (Video 00:04) */}
          <div id="metodologia" className="ls-method-grid">
            {METHODOLOGY.map((step, idx) => (
              <motion.article
                key={step.num}
                className="ls-method-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: EMIL_EASE }}
              >
                <span className="ls-method-num">{step.num}</span>
                <h3 className="ls-method-title">{step.title}</h3>
                <p className="ls-method-desc">{step.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          4. LIGHT SECTION: TESTIMONIALS CAROUSEL (Video 00:05)
         ================================================================ */}
      <section id="testimonios" className="ls-light-sec" aria-label="Testimonios">
        <div className="ls-wrap">
          <motion.div className="ls-center-head" {...fadeUp}>
            <span className="ls-testi-pill">★ Testimonios reales</span>
            <h2 className="ls-center-h2" style={{ color: "#0f172a" }}>
              Lo que dicen nuestros clientes
            </h2>
          </motion.div>

          <div className="ls-testi-carousel">
            <button
              type="button"
              onClick={prevTesti}
              className="ls-carousel-btn"
              aria-label="Testimonio anterior"
            >
              ‹
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={testiIdx}
                className="ls-testi-grid"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.28, ease: EMIL_EASE }}
              >
                {visibleTestimonials.map((t) => (
                  <TypewriterTestimonialCard key={t.name} t={t} />
                ))}
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={nextTesti}
              className="ls-carousel-btn"
              aria-label="Siguiente testimonio"
            >
              ›
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================
          5. DARK TECH STACK GRID ("Tecnologías que utilizamos" — Video 00:06)
         ================================================================ */}
      <section className="ls-dark-sec" aria-label="Tecnologías">
        <div className="ls-wrap">
          <motion.div className="ls-center-head" {...fadeUp}>
            <h2 className="ls-center-h2">Tecnologías que utilizamos</h2>
          </motion.div>

          <div className="ls-tech-grid">
            {[
              { idx: "01.", id: "react", label: "React 19", tag: "Frontend", glow: "rgba(56,189,248,0.22)" },
              { idx: "02.", id: "nextjs", label: "Next.js", tag: "Fullstack", glow: "rgba(255,255,255,0.16)" },
              { idx: "03.", id: "astro", label: "Astro 5", tag: "SSG / SSR", glow: "rgba(251,146,60,0.22)" },
              { idx: "04.", id: "angular", label: "Angular", tag: "Enterprise", glow: "rgba(244,63,94,0.22)" },
              { idx: "05.", id: "nodejs", label: "Node.js", tag: "Backend", glow: "rgba(74,222,128,0.22)" },
              { idx: "06.", id: "spring", label: "Spring Boot", tag: "Java Backend", glow: "rgba(34,197,94,0.22)" },
              { idx: "07.", id: "python", label: "Python / API", tag: "Backend & IA", glow: "rgba(250,204,21,0.2)" },
              { idx: "08.", id: "postgres", label: "PostgreSQL", tag: "Database", glow: "rgba(96,165,250,0.22)" },
              { idx: "09.", id: "tailwind", label: "Tailwind CSS", tag: "UI System", glow: "rgba(56,189,248,0.22)" },
              { idx: "10.", id: "docker", label: "Docker & Cloud", tag: "DevOps", glow: "rgba(56,189,248,0.22)" },
              { idx: "11.", id: "openai", label: "OpenAI & IA", tag: "Agentes IA", glow: "rgba(192,132,252,0.24)" },
              { idx: "12.", id: "whatsapp", label: "WhatsApp API", tag: "Automatización", glow: "rgba(37,211,102,0.24)" },
            ].map((tech, i) => (
              <motion.div
                key={tech.idx}
                className="ls-tech-tile"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: i * 0.035, ease: EMIL_EASE }}
              >
                <span className="ls-tech-idx">{tech.idx}</span>
                <span className="ls-tech-tag">{tech.tag}</span>
                <span
                  className="ls-tech-icon-badge"
                  style={{ background: tech.glow }}
                  aria-hidden="true"
                >
                  <TechBrandIcon id={tech.id} />
                </span>
                <span className="ls-tech-label">{tech.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          6. PRICING ("Planes a tu Medida" — White Cards on Dark — Video 00:08)
         ================================================================ */}
      <section id="precios" className="ls-dark-sec" style={{ paddingTop: "1.5rem" }} aria-label="Planes a tu Medida">
        <div className="ls-wrap">
          <motion.div className="ls-center-head" {...fadeUp}>
            <h2 className="ls-center-h2">Planes a tu Medida</h2>
          </motion.div>

          <div className="ls-pricing-grid">
            {PLANS.map((plan, idx) => (
              <motion.div
                key={plan.name}
                className={`ls-plan-card ${plan.featured ? "ls-plan-featured" : ""}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: idx * 0.08, ease: EMIL_EASE }}
              >
                {plan.badge && <span className="ls-plan-badge">{plan.badge}</span>}

                <div>
                  <h3 className="ls-plan-name">{plan.name}</h3>
                  <div className="ls-plan-price">{plan.price}</div>
                  <div className="ls-plan-sub">{plan.sub}</div>

                  <ul className="ls-plan-list">
                    {plan.features.map((f) => (
                      <li key={f}>
                        <span className="ls-plan-check" aria-hidden="true">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsAppUrl(plan.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ls-plan-cta"
                >
                  <span>{plan.cta}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          7. FOOTER + GRADIENT CTA CARD (Video 00:08)
         ================================================================ */}
      <footer id="nosotros" className="ls-footer-sec">
        <div className="ls-wrap">
          <div className="ls-footer-grid">
            <div>
              <div className="ls-brand" style={{ marginBottom: "12px" }}>
                <svg viewBox="0 0 32 32" width="26" height="26" fill="none" aria-hidden="true">
                  <rect x="4" y="9" width="15" height="14" rx="7" transform="rotate(-32 11.5 16)" stroke="#818cf8" strokeWidth="3.2" />
                  <rect x="13" y="9" width="15" height="14" rx="7" transform="rotate(-32 20.5 16)" stroke="#f472b6" strokeWidth="3.2" />
                </svg>
                <span>LimaSync Studio</span>
              </div>
              <p style={{ fontSize: "0.84rem", color: "#94a3b8", lineHeight: 1.55, maxWidth: "28ch" }}>
                Ingeniería de software, diseño web y automatización desde Lima,
                Perú para negocios que buscan crecer.
              </p>
              <a
                href={`mailto:${email}`}
                style={{ display: "inline-block", marginTop: "10px", fontSize: "0.8rem", color: "#38bdf8" }}
              >
                {email}
              </a>
            </div>

            <div>
              <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "0.9rem", marginBottom: "12px" }}>
                Sitemap
              </div>
              <div className="ls-footer-links">
                <a href="#servicios">Servicios</a>
                <a href="#proyectos">Proyectos</a>
                <a href="#metodologia">Metodología</a>
                <a href="#testimonios">Testimonios</a>
                <a href="#precios">Precios</a>
              </div>
            </div>

            {/* Vibrant Purple-Pink Gradient CTA Banner (Exact Video 00:08) */}
            <motion.div className="ls-cta-banner" {...fadeUp}>
              <div>
                <h3 className="ls-cta-banner-h3">
                  ¿Listo para transformar tu negocio?
                </h3>
                <a
                  href={getWhatsAppUrl(heroWaMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ls-cta-white-btn"
                >
                  <span>Cotizar Proyecto</span>
                  <span className="ls-pill-arrow" aria-hidden="true">→</span>
                </a>
              </div>

              {/* Mini Laptop Analytics Illustration */}
              <div
                style={{
                  background: "rgba(255,255,255,0.16)",
                  border: "1px solid rgba(255,255,255,0.34)",
                  borderRadius: "14px",
                  padding: "10px",
                  backdropFilter: "blur(12px)",
                }}
                aria-hidden="true"
              >
                <div style={{ background: "#ffffff", borderRadius: "8px", padding: "10px", color: "#0f172a" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.62rem", fontWeight: 700, marginBottom: "6px" }}>
                    <span>LimaSync Live</span>
                    <span style={{ color: "#16a34a" }}>+184%</span>
                  </div>
                  <svg viewBox="0 0 140 50" width="100%" height="46" fill="none">
                    <rect x="6" y="28" width="16" height="18" rx="3" fill="#c7d2fe" />
                    <rect x="28" y="20" width="16" height="26" rx="3" fill="#818cf8" />
                    <rect x="50" y="14" width="16" height="32" rx="3" fill="#6366f1" />
                    <path d="M76 38 C92 34, 104 20, 134 10" stroke="#10b981" strokeWidth="2.8" strokeLinecap="round" />
                    <circle cx="133" cy="10.5" r="3.5" fill="#10b981" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="ls-footer-copy">
            © 2026 LimaSync Solutions. Todos los derechos reservados. Diseñado con ❤️ en Perú
          </div>
        </div>
      </footer>
    </div>
  );
}
