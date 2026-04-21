import { Scale, Shield, Briefcase, Users, Globe, Gavel } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import { ctaLink, EditorialArrow, ARROW_CLS_SM } from "@/components/ui/cta";

const services = [
  {
    slug: "civil",
    icon: Scale,
    num: "01",
    cn: { title: "民事法律咨询", sub: "Civil Legal Consulting", desc: "合同纠纷、财产争议、侵权责任等民事法律事务的专业咨询，提供法律分析与解决方案。" },
    en: { title: "Civil Legal Consulting", sub: "民事法律咨询", desc: "Expert consulting on contract disputes, property rights, and tort liability — protecting your civil interests without going to court." },
  },
  {
    slug: "criminal",
    icon: Shield,
    num: "02",
    cn: { title: "刑事法律咨询", sub: "Criminal Legal Consulting", desc: "刑事案件相关法律咨询，协助当事人了解权利义务，提供专业法律意见与风险评估。" },
    en: { title: "Criminal Legal Consulting", sub: "刑事法律咨询", desc: "Guidance on criminal investigations and charges — understand your rights, assess your risks, and build a strategic response." },
  },
  {
    slug: "labor",
    icon: Gavel,
    num: "03",
    cn: { title: "劳动争议咨询", sub: "Labor Dispute Consulting", desc: "劳动纠纷法律咨询，帮助劳动者与企业厘清权益，提供调解方案与仲裁前指导。" },
    en: { title: "Labor Dispute Consulting", sub: "劳动争议咨询", desc: "Pre-arbitration guidance for employees and employers — clarify entitlements, develop a strategy, and reach faster settlements." },
  },
  {
    slug: "corporate",
    icon: Briefcase,
    num: "04",
    cn: { title: "企业法务外包", sub: "Corporate Legal Outsourcing", desc: "为企业提供日常法务支持，包括合同审查、合规建议、法律风控，降低运营成本。" },
    en: { title: "Corporate Legal Outsourcing", sub: "企业法务外包", desc: "Year-round legal support for SMEs — contract review, compliance, and risk management at a fraction of in-house counsel costs." },
  },
  {
    slug: "uk-international",
    icon: Globe,
    num: "05",
    cn: { title: "英国国际案件咨询", sub: "UK International Case Consulting", desc: "精通英国法律体系，提供跨境法律咨询、国际商事纠纷分析及英国相关案件指导。" },
    en: { title: "UK International Case Consulting", sub: "英国国际案件咨询", desc: "Dual UK-China legal expertise in one team — cross-border disputes, UK contracts, compliance, and international commercial matters." },
  },
  {
    slug: "non-litigation",
    icon: Users,
    num: "06",
    cn: { title: "综合非诉服务", sub: "Non-litigation Services", desc: "法律风险评估、合同起草与审查、法律意见书、尽职调查等全面非诉法律支持。" },
    en: { title: "Non-litigation Services", sub: "综合非诉服务", desc: "Proactive legal protection — risk assessments, contract drafting, due diligence, and legal opinions to prevent problems before they arise." },
  },
];

const content = {
  cn: {
    sectionLabel: "02 — 服务领域",
    heading1: "服务",
    heading2: "领域",
    sub: "专注非诉阶段法律咨询，不出庭、不代理诉讼，为您提供专业的法律分析与解决方案。",
    learnMore: "了解详情",
  },
  en: {
    sectionLabel: "02 — Services",
    heading1: "Service",
    heading2: "Areas",
    sub: "We specialise exclusively in the pre-litigation advisory phase — no courtroom representation, just expert legal analysis and strategic solutions.",
    learnMore: "Learn More",
  },
} as const;

const ServicesSection = () => {
  const sectionRef = useScrollAnimation();
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="services" className="py-32 bg-background overflow-hidden border-t border-border" ref={sectionRef}>
      <div className="container mx-auto px-8">

        {/* Section label */}
        <div className="scroll-reveal flex items-center gap-5 mb-24">
          <span className="section-label">{t.sectionLabel}</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid lg:grid-cols-[240px_1fr] xl:grid-cols-[280px_1fr] gap-16 xl:gap-24">

          {/* Left — sticky heading */}
          <div className="scroll-reveal-left">
            <div className="lg:sticky lg:top-28 space-y-6">
              <h2 className="font-display text-foreground leading-[1.02] tracking-tight font-medium">
                <span className="block text-5xl xl:text-6xl">{t.heading1}</span>
                <span className="block text-5xl xl:text-6xl text-gradient-gold">{t.heading2}</span>
              </h2>
              <div className="w-8 h-px bg-foreground/40" />
              <p className="font-body text-foreground/55 text-sm leading-relaxed">{t.sub}</p>
            </div>
          </div>

          {/* Right — services list */}
          <div>
            <div className="border-t border-border" />
            {services.map((service, index) => {
              const s = service[lang];
              return (
                <div
                  key={service.slug}
                  className={`scroll-reveal stagger-${Math.min(index + 1, 6)} group border-b border-border py-8 flex gap-7 items-start hover:bg-foreground/[0.02] transition-colors duration-300 px-2 -mx-2`}
                >
                  {/* Number */}
                  <span className="font-display italic text-lg text-foreground/35 pt-1 w-7 shrink-0 select-none">
                    {service.num}
                  </span>

                  {/* Icon */}
                  <div className="w-10 h-10 shrink-0 border border-border group-hover:border-foreground/50 flex items-center justify-center transition-all duration-300 mt-0.5">
                    <service.icon className="w-[18px] h-[18px] text-foreground/50 group-hover:text-foreground transition-colors duration-300" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1 flex-1 min-w-0">
                        <h3 className="font-display text-[1.5rem] font-medium text-foreground leading-tight">
                          {s.title}
                        </h3>
                        <p className="font-body text-[10px] text-foreground/45 tracking-[0.18em] uppercase">
                          {s.sub}
                        </p>
                        <p className="font-body text-foreground/60 text-[0.875rem] leading-relaxed pt-2 max-w-xl">
                          {s.desc}
                        </p>
                      </div>
                      {/* Link */}
                      <Link to={`/services/${service.slug}`} className={`shrink-0 mt-1 ${ctaLink}`}>
                        {t.learnMore}
                        <EditorialArrow className={ARROW_CLS_SM} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
