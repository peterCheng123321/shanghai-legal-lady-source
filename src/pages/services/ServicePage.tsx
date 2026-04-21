import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { Scale, Shield, Gavel, Briefcase, Globe, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getServiceBySlug } from "@/data/services.data";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const iconMap: Record<string, React.ElementType> = {
  Scale, Shield, Gavel, Briefcase, Globe, Users,
};

const ServicePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();
  const bodyRef = useScrollAnimation();

  const service = getServiceBySlug(slug ?? "");
  if (!service) return <Navigate to="/" replace />;

  const t = service[lang];
  const Icon = iconMap[service.iconName] ?? Scale;

  const otherServices = [
    { slug: "civil",           cn: "民事法律咨询",    en: "Civil Legal" },
    { slug: "criminal",        cn: "刑事法律咨询",    en: "Criminal Legal" },
    { slug: "labor",           cn: "劳动争议咨询",    en: "Labor Dispute" },
    { slug: "corporate",       cn: "企业法务外包",    en: "Corporate Legal" },
    { slug: "uk-international",cn: "英国国际案件咨询", en: "UK International" },
    { slug: "non-litigation",  cn: "综合非诉服务",    en: "Non-litigation" },
  ].filter((s) => s.slug !== slug);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative min-h-[55vh] flex items-end pb-0 bg-[#0D0D0D] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_20%_50%,hsl(222_65%_14%/0.55),transparent)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="container relative z-10 mx-auto px-8 pt-36 pb-16">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-10" style={{ animation: "fadeUp 0.6s ease-out both" }}>
            <Link to="/" className="font-body text-xs text-white/30 hover:text-white/60 transition-colors">
              {lang === "cn" ? "首页" : "Home"}
            </Link>
            <span className="text-white/20 text-xs">/</span>
            <span className="font-body text-xs text-white/30">
              {lang === "cn" ? "服务领域" : "Services"}
            </span>
            <span className="text-white/20 text-xs">/</span>
            <span className="font-body text-xs text-accent/80">{t.title}</span>
          </div>

          <div className="max-w-3xl">
            {/* Service number + icon */}
            <div className="flex items-center gap-4 mb-8" style={{ animation: "fadeUp 0.6s ease-out 0.05s both" }}>
              <div className="w-12 h-12 border border-accent/30 bg-accent/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <span className="font-body text-[10px] text-white/30 tracking-[0.18em] uppercase block">
                  {service.num} — {lang === "cn" ? "服务领域" : "Service Area"}
                </span>
                <span className="font-body text-xs text-accent/60 tracking-wide">{t.tagline}</span>
              </div>
            </div>

            {/* Title */}
            <h1
              className="font-display font-bold text-white leading-[1.06] tracking-tight mb-6"
              style={{ animation: "fadeUp 0.6s ease-out 0.1s both" }}
            >
              <span className="block text-5xl lg:text-6xl xl:text-7xl">{t.title}</span>
            </h1>

            {/* Hero desc */}
            <p
              className="font-body text-white/55 text-lg leading-relaxed max-w-2xl"
              style={{ animation: "fadeUp 0.6s ease-out 0.15s both" }}
            >
              {t.heroDesc}
            </p>
          </div>

          {/* Bottom tab */}
          <div className="mt-14 border-t border-white/10" />
        </div>
      </section>

      {/* ── Body ── */}
      <div ref={bodyRef}>
        {/* What & Offer */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-8">
            <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-start">

              {/* What */}
              <div className="scroll-reveal space-y-7">
                <div>
                  <span className="section-label">
                    {lang === "cn" ? "服务概述" : "Overview"}
                  </span>
                  <h2 className="font-display text-3xl xl:text-4xl font-bold text-foreground mt-4 leading-tight">
                    {lang === "cn" ? "我们能帮您解决什么？" : "What We Can Help You With"}
                  </h2>
                </div>
                <div className="w-8 h-px bg-accent" />
                <p className="font-body text-muted-foreground leading-relaxed text-[0.9375rem]">
                  {t.what}
                </p>

                {/* CTA */}
                <div className="pt-4">
                  <Link
                    to="/#contact"
                    className="group inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-white font-body font-medium text-sm rounded-full hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 btn-shimmer"
                  >
                    {lang === "cn"
                      ? "预约30分钟免费评估"
                      : "Book a 30-min Free Evaluation"}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <p className="font-body text-xs text-muted-foreground/60 mt-3 italic">
                    {lang === "cn"
                      ? "30分钟免费案情评估，了解您的法律选项，无任何义务。"
                      : "30-minute complimentary case evaluation. We review your situation and outline your options — zero obligation."}
                  </p>
                </div>
              </div>

              {/* Offer */}
              <div className="scroll-reveal stagger-1 space-y-5">
                <span className="section-label">
                  {lang === "cn" ? "服务内容" : "What's Included"}
                </span>
                <div className="space-y-3 mt-4">
                  {t.offer.map((item) => (
                    <div key={item} className="flex items-start gap-3 p-4 border border-border bg-card hover:border-accent/30 transition-colors">
                      <CheckCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="font-body text-sm text-foreground/80 leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-24 bg-secondary">
          <div className="container mx-auto px-8">
            <div className="scroll-reveal mb-14">
              <span className="section-label">{lang === "cn" ? "服务流程" : "How It Works"}</span>
              <h2 className="font-display text-3xl xl:text-4xl font-bold text-foreground mt-4">
                {lang === "cn" ? "四步服务流程" : "A Clear Four-Step Process"}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.process.map((step, index) => (
                <div
                  key={step.step}
                  className={`scroll-reveal stagger-${index + 1} p-7 border border-border bg-card hover:border-accent/30 transition-colors group`}
                >
                  <span className="font-display text-4xl font-bold text-accent/20 group-hover:text-accent/35 transition-colors block leading-none mb-5">
                    {step.step}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-20 bg-[#0D0D0D] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

          <div className="container mx-auto px-8 relative z-10">
            <div className="scroll-reveal max-w-2xl">
              <h2 className="font-display font-bold text-white text-3xl xl:text-4xl leading-tight mb-4">
                {lang === "cn"
                  ? "立即开始您的免费法律评估"
                  : "Start Your Complimentary Legal Evaluation Today"}
              </h2>
              <p className="font-body text-white/40 text-sm mb-8 max-w-lg leading-relaxed">
                {lang === "cn"
                  ? "30分钟案情评估，我们将回顾您的情况，梳理法律选项，提供清晰的行动建议——完全无附加义务。"
                  : "In 30 minutes, we'll review your situation, outline your legal options, and provide a clear roadmap — with zero obligation to proceed."}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/#contact"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-white font-body font-medium text-sm rounded-full hover:bg-accent/90 hover:shadow-xl hover:shadow-accent/25 transition-all duration-300 btn-shimmer"
                >
                  {lang === "cn" ? "预约免费评估" : "Book Free Evaluation"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/15 text-white/70 font-body font-medium text-sm rounded-full hover:border-white/30 hover:text-white transition-all duration-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {lang === "cn" ? "返回首页" : "Back to Home"}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Other services */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-8">
            <div className="scroll-reveal mb-10">
              <span className="section-label">
                {lang === "cn" ? "其他服务领域" : "Other Service Areas"}
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherServices.map((s, i) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className={`scroll-reveal stagger-${i + 1} group flex items-center justify-between p-5 border border-border hover:border-accent/40 bg-card transition-all duration-300 hover:-translate-y-0.5`}
                >
                  <span className="font-body text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                    {lang === "cn" ? s.cn : s.en}
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default ServicePage;
