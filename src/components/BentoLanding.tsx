"use client";

import React from "react";
import { motion } from "framer-motion";
import { getWhatsAppUrl } from "../utils/whatsapp";

interface BentoLandingProps {
  email: string;
}

const EMIL_EASE = [0.23, 1, 0.32, 1] as const;

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.45, ease: EMIL_EASE },
};

const SERVICES = [
  {
    num: "01",
    span: "svc-span-7",
    badge: "ENTREGA 72H",
    accent: true,
    title: "Webs Corporativas & Landings",
    desc: "Sitios rápidos sin plantillas pesadas de WordPress. Diseñados para convertir visitas en mensajes de WhatsApp con SEO técnico y PageSpeed 99/100.",
    image: "/images/clay-mockups/plan_clay_web.jpg",
    alt: "Web Corporativa LimaSync",
    tags: ["Astro 5", "PageSpeed 99/100", "Dominio .com + SSL"],
    price: "S/ 499",
    msg: "Hola LimaSync, quiero cotizar el Plan Web Corporativa (S/ 499).",
  },
  {
    num: "02",
    span: "svc-span-5",
    badge: "VENTAS 24/7",
    accent: false,
    title: "Tiendas Online & E-commerce",
    desc: "Catálogo dinámico con tallas, colores, control de stock en tiempo real y pedidos directo a tu WhatsApp o pasarela de pagos.",
    image: "/images/clay-mockups/plan_clay_tienda.jpg",
    alt: "Tienda Online LimaSync",
    tags: ["Stock en Vivo", "Checkout WhatsApp", "Panel Admin"],
    price: "S/ 990",
    msg: "Hola LimaSync, quiero cotizar el Plan Tienda Online (S/ 990).",
  },
  {
    num: "03",
    span: "svc-span-4",
    badge: "MULTIALMACÉN",
    accent: false,
    title: "Sistemas ERP & CRM",
    desc: "Centraliza inventarios, sedes, clientes y cotizaciones PDF en 1 clic. Reemplaza hojas de Excel frágiles.",
    image: "/images/clay-mockups/plan_clay_erp.jpg",
    alt: "Sistema ERP CRM LimaSync",
    tags: ["PostgreSQL", "Roles", "PDF 1-Clic"],
    price: "Desde S/ 1,890",
    msg: "Hola LimaSync, quiero cotizar un Sistema ERP / CRM (Desde S/ 1,890).",
  },
  {
    num: "04",
    span: "svc-span-4",
    badge: "60 FPS NATIVO",
    accent: false,
    title: "Apps Móviles iOS & Android",
    desc: "Una sola arquitectura en Flutter o React Native con escáner QR, GPS y sincronización offline para campo.",
    image: "/images/clay-mockups/plan_clay_mobile.jpg",
    alt: "App Móvil LimaSync",
    tags: ["Flutter / RN", "Offline Sync", "App Store & Play"],
    price: "A cotización",
    msg: "Hola LimaSync, quiero cotizar una App Móvil para iOS y Android.",
  },
  {
    num: "05",
    span: "svc-span-4",
    badge: "CLOUD & IA",
    accent: false,
    title: "Software a Medida",
    desc: "Microservicios, automatizaciones con IA e integraciones API con propiedad 100% del código fuente.",
    image: "/images/clay-mockups/clay_mockup_custom.jpg",
    alt: "Software a Medida LimaSync",
    tags: ["APIs & Bots", "Docker Cloud", "IP 100% Cliente"],
    price: "Presupuesto cerrado",
    msg: "Hola LimaSync, quiero solicitar un diagnóstico técnico para Software a Medida.",
  },
];

const PROCESS_STEPS = [
  {
    num: "01 / DÍA 0",
    title: "Diagnóstico en 15 min",
    desc: "Definimos alcance, objetivos comerciales y precio cerrado sin rodeos ni letras pequeñas.",
  },
  {
    num: "02 / 24 HORAS",
    title: "Prototipo navegable",
    desc: "Validas la estructura real y jerarquía visual antes de pasar a código de producción.",
  },
  {
    num: "03 / 48–72 HORAS",
    title: "Ingeniería 99/100",
    desc: "Construimos con Astro 5, React 19 y TypeScript para carga sub-segundo y SEO técnico.",
  },
  {
    num: "04 / PRODUCCIÓN",
    title: "Entrega & Saldo 50/50",
    desc: "Publicamos en tu dominio con SSL y pagas el 50% restante solo contra conformidad total.",
  },
];

const PLANS = [
  {
    num: "01",
    badge: "★ POPULAR 72H",
    popular: true,
    name: "Web Corporativa",
    price: "S/ 499",
    features: [
      "Entrega verificada en máximo 72h",
      "Diseño editorial a medida",
      "Dominio .com propio y SSL",
      "PageSpeed 99/100 garantizado",
    ],
    cta: "Iniciar con S/ 249.50",
    msg: "Hola LimaSync, quiero iniciar el Plan Web Corporativa (S/ 499).",
  },
  {
    num: "02",
    badge: "VENTAS 24/7",
    popular: false,
    name: "Tienda Online",
    price: "S/ 990",
    features: [
      "Catálogo dinámico con variantes",
      "Pedidos directos a WhatsApp",
      "Control de stock en tiempo real",
      "Panel autogestionable ligero",
    ],
    cta: "Iniciar con S/ 495.00",
    msg: "Hola LimaSync, quiero iniciar el Plan Tienda Online (S/ 990).",
  },
  {
    num: "03",
    badge: "MULTIALMACÉN",
    popular: false,
    name: "Sistemas ERP / CRM",
    price: "S/ 1,890",
    features: [
      "Control de stock multialmacén",
      "Cotizaciones PDF al instante",
      "CRM comercial y roles",
      "PostgreSQL + export Excel",
    ],
    cta: "Iniciar con S/ 945.00",
    msg: "Hola LimaSync, quiero cotizar el Sistema ERP / CRM (Desde S/ 1,890).",
  },
  {
    num: "04",
    badge: "A MEDIDA",
    popular: false,
    name: "Software & Apps",
    price: "A medida",
    features: [
      "Arquitectura con ingenieros",
      "Prototipo interactivo en Figma",
      "Apps iOS y Android en Flutter",
      "Código fuente 100% a tu nombre",
    ],
    cta: "Solicitar cotización",
    msg: "Hola LimaSync, quiero solicitar una cotización técnica para Software & Apps a Medida.",
  },
];

const FAQS = [
  {
    q: "¿Qué incluye exactamente el plan de S/ 499?",
    a: "Incluye diseño editorial a medida, desarrollo en Astro 5 (carga en menos de 0.6s), dominio .com, certificado SSL, integración directa a WhatsApp Business y optimización SEO + IA.",
  },
  {
    q: "¿Cómo funciona la garantía de pago 50/50?",
    a: "Abonas 50% al aprobar el alcance para iniciar el proyecto y el 50% restante únicamente cuando ves tu web o sistema publicado en tu dominio y funcionando al 100%.",
  },
  {
    q: "¿El código fuente y dominio quedan a mi nombre?",
    a: "Sí. Transferimos el 100% de la propiedad intelectual, repositorio y accesos de dominio sin candados ni mensualidades obligatorias.",
  },
  {
    q: "¿Pueden integrar automatizaciones o bots con IA?",
    a: "Sí. Conectamos formularios, catálogos, ERP/CRM y flujos de WhatsApp con APIs modernas e inteligencia artificial según la operación de tu negocio.",
  },
];

export default function BentoLanding({ email }: BentoLandingProps) {
  const heroWaMsg =
    "Hola LimaSync Solutions, quiero cotizar un proyecto web o de software con entrega ágil y modelo 50/50.";

  return (
    <div className="bento-page">
      {/* 1. HERO BENTO */}
      <section className="hero-bento-section" aria-label="Presentación">
        <div className="bento-wrap">
          <div className="hero-bento-grid">
            <motion.div
              className="hero-main-cell"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EMIL_EASE }}
            >
              <span className="bento-cross tl" aria-hidden="true">+</span>
              <span className="bento-cross tr" aria-hidden="true">+</span>
              <span className="bento-cross bl" aria-hidden="true">+</span>
              <span className="bento-cross br" aria-hidden="true">+</span>

              <div>
                <div className="bento-kicker">
                  <span className="bento-live-dot" aria-hidden="true" />
                  <span>LIMA, PERÚ · INGENIERÍA DE SOFTWARE EN 72H</span>
                </div>
                <h1 className="hero-h1">
                  Webs y software que{" "}
                  <span className="hero-h1-accent">convierten</span>, sin
                  plantillas lentas.
                </h1>
                <p className="hero-lead">
                  Diseñamos y programamos webs corporativas en 72 horas, tiendas
                  online, sistemas ERP/CRM y apps móviles a medida. Pagas 50% al
                  iniciar y 50% al ver tu proyecto en producción.
                </p>
              </div>

              <div className="hero-cta-row">
                <a
                  href={getWhatsAppUrl(heroWaMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-btn-primary"
                >
                  <span>Cotizar por WhatsApp</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a href="#precios" className="bento-btn-secondary">
                  <span>Ver planes desde S/ 499</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              className="hero-side-stack"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EMIL_EASE }}
            >
              <div className="bento-card hero-visual-cell">
                <div className="hero-visual-frame">
                  <img
                    src="/images/hero_web_showcase.webp"
                    alt="Muestra de interfaz web de alto rendimiento LimaSync Solutions"
                    className="hero-visual-img"
                    width="640"
                    height="400"
                  />
                </div>
                <div className="hero-visual-meta">
                  <span>ASTRO 5 · REACT 19 · TYPESCRIPT</span>
                  <span>99/100 PAGESPEED</span>
                </div>
              </div>

              <div className="hero-metrics-cell">
                <div className="hero-metric-item">
                  <span className="hero-metric-val">72h</span>
                  <span className="hero-metric-label">Entrega Web</span>
                </div>
                <div className="hero-metric-item">
                  <span className="hero-metric-val">50/50</span>
                  <span className="hero-metric-label">Garantía Pago</span>
                </div>
                <div className="hero-metric-item">
                  <span className="hero-metric-val">0.6s</span>
                  <span className="hero-metric-label">Carga Media</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES BENTO MATRIX */}
      <section id="servicios" className="bento-section" aria-label="Servicios">
        <div className="bento-wrap">
          <motion.div className="bento-section-head" {...reveal}>
            <div>
              <div className="bento-kicker">01 / CAPACIDADES</div>
              <h2 className="bento-h2">
                Ingeniería enfocada en vender y automatizar.
              </h2>
            </div>
            <p className="bento-sub-note">
              Cada módulo se construye a medida con código limpio, arquitectura
              escalable y conexión directa a WhatsApp Business.
            </p>
          </motion.div>

          <div className="services-bento-grid">
            {SERVICES.map((svc, idx) => (
              <motion.article
                key={svc.num}
                className={`bento-card ${svc.span}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EMIL_EASE }}
              >
                <span className="bento-cross tl" aria-hidden="true">+</span>
                <span className="bento-cross tr" aria-hidden="true">+</span>

                <div>
                  <div className="svc-card-top">
                    <span className="svc-num">({svc.num})</span>
                    <span
                      className={`svc-badge ${svc.accent ? "svc-badge-accent" : ""}`}
                    >
                      {svc.badge}
                    </span>
                  </div>
                  <h3 className="svc-title">{svc.title}</h3>
                  <p className="svc-desc">{svc.desc}</p>
                  <div className="svc-thumb">
                    <img
                      src={svc.image}
                      alt={svc.alt}
                      loading="lazy"
                      width="640"
                      height="360"
                    />
                  </div>
                </div>

                <div>
                  <div className="svc-tags">
                    {svc.tags.map((t) => (
                      <span key={t} className="svc-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="svc-footer">
                    <span className="svc-price">{svc.price}</span>
                    <a
                      href={getWhatsAppUrl(svc.msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="svc-link"
                    >
                      Cotizar ↗
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROCESS HAIRLINE GRID */}
      <section id="proceso" className="bento-section" aria-label="Cómo trabajamos">
        <div className="bento-wrap">
          <motion.div className="bento-section-head" {...reveal}>
            <div>
              <div className="bento-kicker">02 / METODOLOGÍA</div>
              <h2 className="bento-h2">
                Del primer mensaje a producción, sin fricción.
              </h2>
            </div>
            <p className="bento-sub-note">
              Trato directo con ingenieros. Sin intermediarios ni meses de
              espera.
            </p>
          </motion.div>

          <motion.div className="process-hairline-grid" {...reveal}>
            {PROCESS_STEPS.map((step) => (
              <div key={step.num} className="process-cell">
                <span className="process-step-num">{step.num}</span>
                <h3 className="process-step-title">{step.title}</h3>
                <p className="process-step-desc">{step.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. PRICING BENTO DECK */}
      <section id="precios" className="bento-section" aria-label="Planes y Precios">
        <div className="bento-wrap">
          <motion.div className="bento-section-head" {...reveal}>
            <div>
              <div className="bento-kicker">03 / INVERSIÓN TRANSPARENTE</div>
              <h2 className="bento-h2">Planes claros. Cero costos ocultos.</h2>
            </div>
            <p className="bento-sub-note">
              Precios en soles (PEN). Pago 50% al iniciar y 50% contra entrega
              verificada.
            </p>
          </motion.div>

          <div className="pricing-bento-grid">
            {PLANS.map((plan, idx) => (
              <motion.div
                key={plan.num}
                className={`bento-card pricing-bento-card ${
                  plan.popular ? "is-popular" : ""
                }`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EMIL_EASE }}
              >
                <span className="bento-cross tl" aria-hidden="true">+</span>
                <span className="bento-cross tr" aria-hidden="true">+</span>

                <div>
                  <div className="svc-card-top">
                    <span className="svc-num">({plan.num})</span>
                    <span
                      className={`svc-badge ${plan.popular ? "svc-badge-accent" : ""}`}
                    >
                      {plan.badge}
                    </span>
                  </div>
                  <h3 className="svc-title">{plan.name}</h3>
                  <div className="pricing-bento-price">{plan.price}</div>
                  <ul className="pricing-bento-list">
                    {plan.features.map((f) => (
                      <li key={f}>
                        <span className="pricing-check" aria-hidden="true">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={getWhatsAppUrl(plan.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pricing-bento-btn"
                >
                  <span>{plan.cta}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </motion.div>
            ))}
          </div>

          <motion.div className="pricing-guarantee-bar" {...reveal}>
            <span>
              <strong>GARANTÍA 50/50 LIMASYNC:</strong> 50% al iniciar · 50%
              cuando verificas tu proyecto funcionando en tu dominio.
            </span>
            <a href="/faq" className="svc-link">
              Ver preguntas frecuentes ↗
            </a>
          </motion.div>
        </div>
      </section>

      {/* 5. FAQ + DARK CTA BENTO */}
      <section className="bento-section" aria-label="Preguntas y Contacto">
        <div className="bento-wrap">
          <div className="closing-bento-grid">
            <motion.div className="faq-bento-cell" {...reveal}>
              <div className="bento-kicker">04 / DUDAS FRECUENTES</div>
              {FAQS.map((item, idx) => (
                <details
                  key={item.q}
                  className="faq-bento-item"
                  open={idx === 0}
                >
                  <summary>
                    <span>{item.q}</span>
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </motion.div>

            <motion.div className="cta-dark-bento-cell" {...reveal}>
              <div>
                <div className="bento-kicker" style={{ color: "#38bdf8" }}>
                  05 / INICIA HOY
                </div>
                <h2 className="cta-dark-title">
                  ¿Listo para lanzar tu web o sistema en 72 horas?
                </h2>
                <p className="cta-dark-desc" style={{ marginTop: "14px" }}>
                  Cuéntanos qué necesita tu negocio por WhatsApp y recibe una
                  propuesta técnica clara con precio cerrado hoy mismo.
                </p>
              </div>

              <div className="cta-dark-actions">
                <a
                  href={getWhatsAppUrl(heroWaMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-dark-btn"
                >
                  <span>Hablar con un ingeniero</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a href={`mailto:${email}`} className="cta-dark-mail">
                  {email}
                </a>
              </div>

              <div className="cta-dark-footer-meta">
                <span>LIMASYNC SOLUTIONS · LIMA, PERÚ</span>
                <span>ASTRO 5 · REACT 19 · POSTGRESQL</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
