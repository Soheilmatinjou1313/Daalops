
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  UserRound,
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
  Activity,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "سرعت و عملکرد بالا",
    description: "زیرساخت قدرتمند برای اجرای سریع و روان پروژه‌های شما.",
  },
  {
    icon: ShieldCheck,
    title: "امنیت قابل اعتماد",
    description: "تمرکز بر امنیت اطلاعات و پایداری سرویس‌های شما.",
  },
  {
    icon: Headphones,
    title: "پشتیبانی تخصصی",
    description: "برای انتخاب و مدیریت زیرساخت، همراه شما هستیم.",
  },
  {
    icon: Gauge,
    title: "منابع منعطف",
    description: "متناسب با نیاز پروژه، منابع مناسب را انتخاب کنید.",
  },
];

const services = [
  {
    icon: Server,
    title: "سرور مجازی",
    description: "سرور مجازی برای میزبانی وب‌سایت‌ها، اپلیکیشن‌ها و سرویس‌های آنلاین.",
    tag: "VPS",
    number: "01",
  },
  {
    icon: Database,
    title: "سرور اختصاصی",
    description: "منابع سخت‌افزاری اختصاصی برای بارهای کاری و پروژه‌های حرفه‌ای.",
    tag: "DEDICATED",
    number: "02",
  },
  {
    icon: Cloud,
    title: "هاست",
    description: "فضایی مطمئن برای میزبانی وب‌سایت و اپلیکیشن شما.",
    tag: "host",
    number: "03",
  },
];

const steps = [
  {
    number: "۰۱",
    icon: ShoppingCart,
    title: "انتخاب سرویس",
    description: "سرویس متناسب با نیاز و بودجه پروژه‌تان را انتخاب کنید.",
  },
  {
    number: "۰۲",
    icon: Network,
    title: "ثبت سفارش",
    description: "مشخصات موردنیاز را انتخاب و سفارش خود را ثبت کنید.",
  },
  {
    number: "۰۳",
    icon: Zap,
    title: "شروع فعالیت",
    description: "پس از آماده‌سازی سرویس، پروژه خود را راه‌اندازی کنید.",
  },
];

function ServerIllustration() {
  return (
    <div className="server-scene" aria-label="تصویر گرافیکی زیرساخت سرور">
      <div className="scene-grid" />
      <div className="scene-glow scene-glow-one" />
      <div className="scene-glow scene-glow-two" />
      <div className="scene-ring ring-one" />
      <div className="scene-ring ring-two" />
      <div className="scene-ring ring-three" />

      <div className="floating-cloud">
        <Cloud size={92} strokeWidth={1.25} />
        <span className="cloud-core" />
      </div>

      <div className="server-group">
        {[0, 1, 2].map((rack) => (
          <div className={`server-rack rack-${rack}`} key={rack}>
            <div className="rack-top">
              <span />
              <span />
              <span />
              <i>DAALOPS NODE 0{rack + 1}</i>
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
        <span>زیرساخت آماده توسعه</span>
        <strong>LIVE</strong>
      </div>
      <div className="floating-card card-bottom">
        <Activity size={19} />
        <span>عملکرد زیرساخت</span>
        <div className="mini-bars"><i /><i /><i /><i /><i /><i /><i /></div>
      </div>
      <div className="floating-chip chip-left"><Sparkles size={14} /> CLOUD SYSTEM</div>
      <div className="scene-floor" />
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#home" className="logo" onClick={closeMenu}>
            <span className="logo-icon"><Cloud size={27} /></span>
            <span>Daalops<span className="logo-period">.</span></span>
          </a>

          <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            <a href="#home" onClick={closeMenu}>صفحه اصلی</a>
            <Link href="/services" onClick={closeMenu}>سرویس‌ها</Link>            
            <a href="#features" onClick={closeMenu}>ویژگی‌ها</a>
            <a href="#about" onClick={closeMenu}>درباره ما</a>
            <a href="#contact" onClick={closeMenu}>تماس با ما</a>
          </nav>

          <a href="/login" className="nav-button">
            ورود و ثبت نام <ArrowLeft size={17} />
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <section className="hero container" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-pulse"><Zap size={13} fill="currentColor" /></span>
            نسل تازه زیرساخت و میزبانی
          </div>
          <h1>
            زیرساختی برای
            <br />
            <span className="gradient-text">فراتر رفتن</span> از محدودیت‌ها
          </h1>
          <p className="hero-description">
            با زیرساخت‌های میزبانی و سرور دالاپس، ایده‌های دیجیتال خود را
            با آزادی عمل بیشتر توسعه دهید.
          </p>
          <div className="hero-actions">
            <a href="#services" className="primary-button">
               سرویس‌ها <ArrowLeft size={18} />
            </a>
            <a href="#about" className="secondary-button">
              آشنایی با دال اپس <ArrowUpLeft size={17} />
            </a>
          </div>
          <div className="hero-trust">
            <span className="trust-line" />
            <span>زیرساخت مناسب برای قدم بعدی شما</span>
          </div>
        </div>

        <div className="hero-visual">
          <ServerIllustration />
        </div>

        <div className="hero-bottom-line">
          <span>INFRASTRUCTURE</span><span className="hero-bottom-dot" /><span>BUILT FOR WHAT&apos;S NEXT</span>
        </div>
      </section>

      <section className="features-section container" id="features">
        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article className="feature-card" key={feature.title}>
                <span className="feature-index">0{index + 1}</span>
                <div className="feature-icon"><Icon size={25} /></div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="services-section section-padding" id="services">
        <div className="container">
          <div className="section-heading">
            <span className="section-label"><span /> Daalops sevices </span>
            <h2>زیرساخت مناسب برای <span className="gradient-text">رشد شما</span></h2>
            <p>برای هر مرحله از مسیر توسعه، یک انتخاب متناسب داشته باشید.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.title}>
                  <div className="service-card-top">
                    <div className="service-icon"><Icon size={28} /></div>
                    <span className="service-number">{service.number}</span>
                  </div>
                  <span className="service-tag">{service.tag}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contact" className="service-link">
                    جزئیات بیشتر <ArrowLeft size={17} />
                  </a>
                  <div className="service-card-glow" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-section container" id="about">
        <div className="about-visual">
          <div className="about-orbit orbit-a" />
          <div className="about-orbit orbit-b" />
          <div className="about-main-card">
            <div className="about-card-header">
              <span className="status-dot" /> DAALOPS INFRASTRUCTURE
            </div>
            <div className="about-icon"><Cloud size={69} /></div>
            <h3>مرکز اجرای ایده‌های شما</h3>
            <p>یک نقطه شروع برای ساختن، توسعه دادن و رشد کردن</p>
            <div className="about-stats">
              <div><Server size={20} /><span>سرور</span></div>
              <div><Globe size={20} /><span>شبکه</span></div>
              <div><Cpu size={20} /><span>پردازش</span></div>
            </div>
          </div>
        </div>
        <div className="about-content">
          <span className="section-label"><span /> درباره دالاپس</span>
          <h2>فناوری باید مسیر شما را <span className="gradient-text">هموارتر کند.</span></h2>
          <p>
            دالاپس با تمرکز بر خدمات میزبانی و زیرساخت سرور، تلاش می‌کند
            ابزارهای لازم برای اجرای پروژه‌های دیجیتال را در اختیار شما قرار دهد.
            ما می‌خواهیم شما بیشتر روی ساختن تمرکز کنید.
          </p>
          <a href="#contact" className="primary-button">
            با ما در ارتباط باشید <ArrowLeft size={18} />
          </a>
        </div>
      </section>

      <section className="steps-section section-padding">
        <div className="container">
          <div className="section-heading">
            <span className="section-label"><span /> شروع مسیر</span>
            <h2>از ایده تا اجرا، <span className="gradient-text">ساده و روشن</span></h2>
            <p>مسیر شروع کار با سرویس‌های دالاپس را در سه مرحله ببینید.</p>
          </div>
          <div className="steps-grid">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <article className="step-card" key={step.number}>
                  <div className="step-top">
                    <span className="step-number">{step.number}</span>
                    <div className="step-icon"><Icon size={25} /></div>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-section container" id="contact">
        <div className="cta-orb" />
        <div className="cta-content">
          <span className="section-label"><span /> قدم بعدی از اینجا شروع می‌شود</span>
          <h2>برای ساختن چیزهای بزرگ آماده‌اید؟</h2>
          <p>با دالاپس، زیرساخت موردنیاز ایده بعدی‌تان را پیدا کنید.</p>
        </div>
        <a href="#services" className="primary-button">
          انتخاب سرویس <ArrowLeft size={18} />
        </a>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <a href="#home" className="logo">
              <span className="logo-icon"><Cloud size={25} /></span>
              <span>Daalops<span className="logo-period">.</span></span>
            </a>
            <p>زیرساختی برای ایده‌هایی که آینده را می‌سازند.</p>
          </div>
          <div className="footer-links">
            <a href="#home">صفحه اصلی</a>
            <a href="#services">سرویس‌ها</a>
            <a href="#about">درباره ما</a>
            <a href="#contact">تماس با ما</a>
          </div>
          <div className="footer-copy">© تمامی حقوق برای Daalops محفوظ است.</div>
        </div>
      </footer>
    </main>
  );
}
