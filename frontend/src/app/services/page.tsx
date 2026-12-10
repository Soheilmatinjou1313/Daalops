import Link from "next/link";
import { Server, Database, Cloud, ArrowLeft } from "lucide-react";

const services = [
  {
    id: 1,
    icon: Server,
    title: "سرور مجازی",
    tag: "VPS",
    description: "سرور مجازی با منابع منعطف برای اجرای پروژه‌های شما.",
  },
  {
    id: 2,
    icon: Database,
    title: "سرور اختصاصی",
    tag: "DEDICATED",
    description: "سرور اختصاصی برای پروژه‌های حرفه‌ای و پردازش سنگین.",
  },
  {
    id: 3,
    icon: Cloud,
    title: "هاست",
    tag: "WEB HOSTING",
    description: "میزبانی وب‌سایت‌ها با سرعت و پایداری مناسب.",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="services-section section-padding">
        <div className="container">

          <Link href="/" className="secondary-button">
            بازگشت به صفحه اصلی
          </Link>

          <div className="section-heading">
            <span className="section-label">
              OUR SERVICES
            </span>

            <h2>
              سرویس‌های{" "}
              <span className="gradient-text">دالاپس</span>
            </h2>

            <p>
              سرویس مناسب کسب‌وکار خود را انتخاب کنید.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  className="service-card"
                  key={service.id}
                >
                  <div className="service-card-top">
                    <div className="service-icon">
                      <Icon size={28} />
                    </div>
                  </div>

                  <span className="service-tag">
                    {service.tag}
                  </span>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <span className="service-link">
                    به‌زودی
                    <ArrowLeft size={17} />
                  </span>
                </article>
              );
            })}
          </div>

        </div>
      </section>
    </main>
  );
}