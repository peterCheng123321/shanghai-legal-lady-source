import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import { User, Zap, Globe, Target, Eye } from "lucide-react";

const content = {
  cn: {
    sectionLabel: "03 — 为何选择我们",
    heading1: "精品所",
    heading2: "核心优势",
    subtitle: "您本可以选择一家大型跨国律所。以下是为什么专注、精品的汉律堂是更明智的选择。",
    items: [
      {
        icon: User,
        title: "直达创始人",
        desc: "每一位客户的案件均由创始人秦童律师亲自负责跟进，而非转交初级助理。您付出的每一分钱，都换来最高层级的专业服务。",
        tag: "Direct Founder Access",
      },
      {
        icon: Target,
        title: "非诉专注，成本更低",
        desc: "我们专注于非诉讼阶段的法律咨询。非诉手段处理法律争议的成本，通常仅为正式诉讼的5%至15%，且周期更短、关系损耗更小。",
        tag: "5–15% of Litigation Cost",
      },
      {
        icon: Globe,
        title: "英中双轨，一站搞定",
        desc: "汉律堂同时精通英国法律与中国法律体系，无需协调两家律所、两种语言。一个团队，覆盖您所有的跨境法律需求。",
        tag: "UK + China Expertise",
      },
      {
        icon: Zap,
        title: "精品所的灵活效率",
        desc: "我们没有大型律所的官僚流程。响应迅速、沟通直接、方案定制——在您最需要的时候，第一时间为您提供专业支持。",
        tag: "Agile & Responsive",
      },
      {
        icon: Eye,
        title: "透明定价，零隐性收费",
        desc: "所有服务费用结构清晰透明，无隐性附加费。我们相信公平定价是信任关系的基础，让您在预算可控的前提下获得专业保障。",
        tag: "Clear Pricing",
      },
    ],
  },
  en: {
    sectionLabel: "03 — Why Choose Us",
    heading1: "The Boutique",
    heading2: "Advantage",
    subtitle:
      "You could go to a large multinational firm. Here is why Justice Bridge — focused, specialised, and boutique — is the smarter choice.",
    items: [
      {
        icon: User,
        title: "Direct Founder Access",
        desc: "Every client works directly with founder Qin Tong, not a junior associate. The fee you pay reflects the seniority of the person working your case.",
        tag: "直达创始人",
      },
      {
        icon: Target,
        title: "Non-litigation Focus Costs Less",
        desc: "We specialise in the pre-litigation phase. Resolving legal disputes without going to court typically costs just 5–15% of litigation — faster, cheaper, and less damaging to business relationships.",
        tag: "成本仅为诉讼的5–15%",
      },
      {
        icon: Globe,
        title: "UK + China: One Team, Two Systems",
        desc: "Justice Bridge has deep expertise in both UK and Chinese law. No need to coordinate two separate firms across two languages — one team handles the entire cross-border picture.",
        tag: "英中双轨专家",
      },
      {
        icon: Zap,
        title: "Boutique Agility",
        desc: "We operate without the bureaucracy of large firms. Expect fast responses, direct communication, and bespoke solutions — exactly when you need them most.",
        tag: "灵活高效",
      },
      {
        icon: Eye,
        title: "Transparent Pricing",
        desc: "All fees are clearly structured with no hidden charges. We believe honest pricing is the foundation of a trusted client relationship.",
        tag: "透明定价",
      },
    ],
  },
} as const;

const WhyUsSection = () => {
  const sectionRef = useScrollAnimation();
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="why-us" className="py-32 bg-[#0D0D0D] overflow-hidden" ref={sectionRef}>
      <div className="container mx-auto px-8">

        {/* Section label */}
        <div className="scroll-reveal flex items-center gap-5 mb-24">
          <span className="section-label-dark">{t.sectionLabel}</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <div className="grid lg:grid-cols-[300px_1fr] xl:grid-cols-[340px_1fr] gap-16 xl:gap-24">

          {/* Left — Heading */}
          <div className="scroll-reveal-left">
            <div className="lg:sticky lg:top-28 space-y-6">
              <h2 className="font-display font-bold text-white leading-[1.06] tracking-tight">
                <span className="block text-5xl xl:text-6xl">{t.heading1}</span>
                <span className="block text-5xl xl:text-6xl text-gradient-gold">{t.heading2}</span>
              </h2>
              <div className="w-8 h-px bg-accent/50" />
              <p className="font-body text-white/35 text-sm leading-relaxed">
                {t.subtitle}
              </p>
            </div>
          </div>

          {/* Right — Advantage items */}
          <div className="space-y-0">
            <div className="border-t border-white/10" />
            {t.items.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`scroll-reveal stagger-${index + 1} group border-b border-white/10 py-8 flex gap-7 items-start hover:bg-white/[0.025] transition-colors duration-300 px-2 -mx-2`}
                >
                  {/* Icon */}
                  <div className="w-10 h-10 shrink-0 border border-white/10 group-hover:border-accent/40 bg-white/[0.04] group-hover:bg-accent/10 flex items-center justify-center transition-all duration-300 mt-0.5">
                    <Icon className="w-[18px] h-[18px] text-white/35 group-hover:text-accent transition-colors duration-300" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-display text-[1.35rem] font-semibold text-white leading-tight">
                        {item.title}
                      </h3>
                      <span className="font-body text-[10px] text-accent/60 tracking-[0.12em] uppercase border border-accent/20 px-2 py-0.5">
                        {item.tag}
                      </span>
                    </div>
                    <p className="font-body text-white/45 text-[0.8375rem] leading-relaxed max-w-lg">
                      {item.desc}
                    </p>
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

export default WhyUsSection;
