
"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Cloud,
  Database,
  Gauge,
  Headphones,
  Menu,
  Server,
  ShieldCheck,
  ShoppingCart,
  X,
  Zap,
  Network,
  Globe,
  Cpu,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "سرعت و عملکرد بالا",
    description: "زیرساخت قدرتمند برای اجرای سریع و بدون وقفه پروژه‌های شما.",
  },
  {
    icon: ShieldCheck,
    title: "امنیت قابل اعتماد",
    description: "محافظت از اطلاعات و سرویس‌های شما با زیرساخت امن.",
  },
  {
    icon: Headphones,
    title: "پشتیبانی تخصصی",
    description: "همراه شما هستیم تا مشکلات فنی را سریع‌تر حل کنیم.",
  },
  {
    icon: Gauge,
    title: "منابع منعطف",
    description: "منابع سرور خود را متناسب با نیاز پروژه مدیریت کنید.",
  },
];

const services = [
  {
    icon: Server,
    title: "سرور مجازی",
    description: "سرور مجازی قدرتمند با منابع اختصاصی برای پروژه‌های شما.",
    tag: "VPS",
  },
  {
    icon: Database,
    title: "سرور اختصاصی",
    description: "قدرت پردازشی و منابع اختصاصی برای کسب‌وکارهای حرفه‌ای.",
    tag: "Dedicated",
  },
  {
    icon: Cloud,
    title: "سرور ابری",
    description: "زیرساخت ابری منعطف و مقیاس‌پذیر برای رشد کسب‌وکار شما.",
    tag: "Cloud",
  },
];

const steps = [
  {
    number: "۰۱",
    icon: ShoppingCart,
    title: "انتخاب سرویس",
    description: "سرویس متناسب با نیاز و بودجه خود را انتخاب کنید.",
  },
  {
    number: "۰۲",
    icon: Network,
    title: "ثبت سفارش",
    description: "مشخصات سرویس را انتخاب کرده و سفارش خود را ثبت کنید.",
  },
  {
    number: "۰۳",
    icon: Zap,
    title: "شروع فعالیت",
    description: "سرویس خود را دریافت کنید و پروژه‌تان را راه‌اندازی کنید.",
  },
];

function ServerIllustration() {
  return (
    <div className="server-scene">
      <div className="scene-glow" />

      <div className="floating-cloud">
        <Cloud size={105} strokeWidth={1.2} />
      </div>

      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />

      <div className="server-group">
        {[0, 1, 2].map((rack) => (
          <div className={`server-rack rack-${rack}`} key={rack}>
            <div className="rack-top">
              <span />
              <span />
              <span />
            </div>

            {[0, 1, 2, 3].map((unit) => (
              <div className="server-unit" key={unit}>
                <div className="unit-lights">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="unit-lines">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="unit-power" />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="floating-card card-top">
        <span className="status-dot" />
        <span>عملکرد پایدار</span>
        <strong>99.9%</strong>
      </div>

      <div className="floating-card card-bottom">
        <Gauge size={20} />
        <span>عملکرد قدرتمند</span>
      </div>

      <div className="scene-floor" />
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      {/* NAVBAR */}
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#home" className="logo" onClick={closeMenu}>
            <span className="logo-icon">
              <Cloud size={29} />
            </span>
            <span>Daalops</span>
          </a>

          <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            <a href="#home" onClick={closeMenu}>صفحه اصلی</a>
            <a href="#services" onClick={closeMenu}>سرویس‌ها</a>
            <a href="#features" onClick={closeMenu}>ویژگی‌ها</a>
            <a href="#about" onClick={closeMenu}>درباره ما</a>
            <a href="#contact" onClick={closeMenu}>تماس با ما</a>
          </nav>

          <a href="#services" className="nav-button">
            ورود به پنل کاربری
            <ArrowLeft size={17} />
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero container" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-icon">
              <Zap size={14} fill="currentColor" />
            </span>
            زیرساختی قدرتمند برای آینده دیجیتال
          </div>

          <h1>
            قدرت اجرای ایده‌هایتان
            <br />
            با <span>Daalops</span>
          </h1>

          <p className="hero-description">
            با سرویس‌های میزبانی و سرور دال  اپس، کسب‌وکار
            خود را با سرعت، امنیت و پایداری بیشتری توسعه دهید.
          </p>

          <div className="hero-actions">
            <a href="#services" className="primary-button">
              مشاهده سرویس‌ها
              <ArrowLeft size={19} />
            </a>

            <a href="#about" className="secondary-button">
              بیشتر بدانید
              <ArrowUpLeft size={18} />
            </a>
          </div>

          <div className="hero-trust">
            <span className="trust-dot" />
            زیرساخت مطمئن برای رشد پروژه‌های شما
          </div>
        </div>

        <div className="hero-visual">
          <ServerIllustration />
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section container" id="features">
        <div className="features-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">
                  <Icon size={27} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section section-padding" id="services">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">Daalops services</span>
            <h2>
              زیرساخت مناسب برای
              <span> رشد پروژه های شما</span>
            </h2>
            <p>
              مجموعه‌ای از سرویس‌های میزبانی و سرور برای نیازهای
              مختلف شما.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article className="service-card" key={service.title}>
                  <div className="service-card-top">
                    <div className="service-icon">
                      <Icon size={30} />
                    </div>
                    <span className="service-tag">{service.tag}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a href="#contact" className="service-link">
                    مشاهده جزئیات
                    <ArrowLeft size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section container" id="about">
        <div className="about-visual">
          <div className="about-main-card">
            <div className="about-card-header">
              <span className="status-dot" />
              زیرساخت دال اپس
            </div>

            <div className="about-icon">
              <Cloud size={75} />
            </div>

            <h3>همه چیز برای یک شروع قدرتمند</h3>
            <p>زیرساختی متناسب با نیازهای دنیای دیجیتال</p>

            <div className="about-stats">
              <div>
                <Server size={21} />
                <span>سرور</span>
              </div>
              <div>
                <Globe size={21} />
                <span>شبکه</span>
              </div>
              <div>
                <Cpu size={21} />
                <span>پردازش</span>
              </div>
            </div>
          </div>
        </div>

        <div className="about-content">
          <span className="section-label">چرا دال اپس؟</span>
          <h2>
            بیشتر از یک سرویس،
            <span> یک زیرساخت مطمئن.</span>
          </h2>
          <p>
            ما در گروه دال تلاش می‌کنیم زیرساختی قابل اعتماد
            برای میزبانی و اجرای پروژه‌های دیجیتال فراهم کنیم.
            هدف ما ساده است: کمک به شما برای تمرکز روی رشد
            کسب‌وکارتان، بدون نگرانی از زیرساخت.
          </p>

          <a href="#contact" className="primary-button">
            ارتباط با ما
            <ArrowLeft size={18} />
          </a>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="steps-section section-padding">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">شروع آسان</span>
            <h2>
              فقط در سه مرحله
              <span> شروع کنید</span>
            </h2>
            <p>شروع کار با زیرساخت دال اپس ساده است.</p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article className="step-card" key={step.number}>
                  <div className="step-top">
                    <span className="step-number">{step.number}</span>
                    <Icon size={29} />
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section container" id="contact">
        <div className="cta-content">
          <span className="section-label">آماده شروع هستید؟</span>
          <h2>ایده‌هایتان را به واقعیت تبدیل کنید.</h2>
          <p>
            با زیرساخت دال اپس، قدم بعدی کسب‌وکارتان را محکم‌تر بردارید.
          </p>
        </div>

        <a href="#services" className="primary-button">
          شروع کنید
          <ArrowLeft size={19} />
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <a href="#home" className="logo">
              <span className="logo-icon">
                <Cloud size={27} />
              </span>
              <span>Daalops</span>
            </a>

            <p>
              زیرساختی قدرتمند برای دنیای دیجیتال.
            </p>
          </div>

          <div className="footer-links">
            <a href="#home">صفحه اصلی</a>
            <a href="#services">سرویس‌ها</a>
            <a href="#about">درباره ما</a>
            <a href="#contact">تماس با ما</a>
          </div>

          <div className="footer-copy">
            © تمامی حقوق برای شرکت Daalops محفوظ است.
          </div>
        </div>
      </footer>
    </main>
  );
}
