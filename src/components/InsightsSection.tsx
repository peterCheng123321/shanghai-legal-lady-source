import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import { ctaLink, EditorialArrow, ARROW_CLS_SM } from "@/components/ui/cta";

const content = {
  cn: {
    sectionLabel: "06 — 专业洞察",
    heading1: "专业",
    heading2: "洞察",
    sub: "聚焦英中跨境法律实务，为您解析行业前沿法律议题与合规要点。",
    cta: "咨询相关问题",
    coming: "更多法律洞察文章即将发布 · More articles coming soon",
    articles: [
      {
        category: "英国劳动法", categoryEn: "UK Employment Law", date: "2025年3月",
        title: "英国雇佣合同中的3个常见陷阱",
        titleSub: "3 Common Pitfalls in UK Employment Contracts for Chinese Employers",
        desc: "许多中资企业在英国设立子公司时，直接沿用国内劳动合同模板，忽视了英国《就业权利法》中关于试用期、离职补偿及竞业禁止的特殊规定，由此引发大量不必要的劳动争议。",
        readTime: "5 min read",
      },
      {
        category: "跨境合规", categoryEn: "Cross-border Compliance", date: "2025年2月",
        title: "中国初创企业赴英运营的合规必修课",
        titleSub: "What Chinese Startups Must Know Before Operating in the UK",
        desc: "从公司注册、数据保护（UK GDPR）到知识产权归属，中英两国法律体系存在根本性差异。本文梳理赴英初创企业最容易忽视的6项合规要点，助您规避法律风险。",
        readTime: "7 min read",
      },
      {
        category: "非诉法律策略", categoryEn: "Non-litigation Strategy", date: "2025年1月",
        title: "诉讼之前：非诉手段如何最大化维权效果",
        titleSub: "Before Litigation: How Non-litigation Strategies Deliver Better Outcomes",
        desc: "研究表明，超过80%的商业纠纷可在诉讼前通过专业法律函件、调解及合同重谈得到解决，且成本仅为诉讼的5%至15%。了解非诉路径如何在保护权益的同时维系商业关系。",
        readTime: "6 min read",
      },
    ],
  },
  en: {
    sectionLabel: "06 — Insights",
    heading1: "Legal",
    heading2: "Insights",
    sub: "Focused analysis on UK-China cross-border legal practice — exploring frontier issues and compliance essentials for international businesses.",
    cta: "Ask us about this",
    coming: "More articles coming soon · 更多洞察文章即将发布",
    articles: [
      {
        category: "UK Employment Law", categoryEn: "英国劳动法", date: "March 2025",
        title: "3 Common Pitfalls in UK Employment Contracts for Chinese Employers",
        titleSub: "英国雇佣合同中的3个常见陷阱",
        desc: "Many Chinese companies setting up UK subsidiaries reuse domestic employment contract templates, overlooking the Employment Rights Act's specific provisions on probation periods, severance, and non-competes — leading to entirely avoidable disputes.",
        readTime: "5 min read",
      },
      {
        category: "Cross-border Compliance", categoryEn: "跨境合规", date: "February 2025",
        title: "What Chinese Startups Must Know Before Operating in the UK",
        titleSub: "中国初创企业赴英运营的合规必修课",
        desc: "From company registration and data protection (UK GDPR) to IP ownership, UK and Chinese legal systems differ fundamentally. This article covers the 6 compliance essentials most frequently overlooked by Chinese startups entering the UK market.",
        readTime: "7 min read",
      },
      {
        category: "Non-litigation Strategy", categoryEn: "非诉法律策略", date: "January 2025",
        title: "Before Litigation: How Non-litigation Strategies Deliver Better Outcomes",
        titleSub: "诉讼之前：非诉手段如何最大化维权效果",
        desc: "Over 80% of commercial disputes can be resolved pre-litigation through professional legal letters, mediation, and contract renegotiation — at 5–15% of litigation costs. Here's how non-litigation protects your rights while preserving business relationships.",
        readTime: "6 min read",
      },
    ],
  },
} as const;

const InsightsSection = () => {
  const sectionRef = useScrollAnimation();
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="insights" className="py-32 bg-background overflow-hidden border-t border-border" ref={sectionRef}>
      <div className="container mx-auto px-8">

        <div className="scroll-reveal flex items-center gap-5 mb-24">
          <span className="section-label">{t.sectionLabel}</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="scroll-reveal flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <h2 className="font-display text-foreground leading-none tracking-tight font-medium">
            <span className="block text-5xl xl:text-6xl">{t.heading1}</span>
            <span className="block text-5xl xl:text-6xl text-gradient-gold">{t.heading2}</span>
          </h2>
          <p className="font-body text-foreground/55 text-sm max-w-xs leading-relaxed">{t.sub}</p>
        </div>

        <div className="grid lg:grid-cols-3 border-t border-l border-border">
          {t.articles.map((article, index) => (
            <div
              key={index}
              className={`scroll-reveal stagger-${index + 1} group border-r border-b border-border p-8 hover:bg-foreground/[0.02] transition-colors duration-300 flex flex-col`}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="font-body text-[10px] text-foreground/70 font-medium tracking-[0.18em] uppercase">{article.category}</span>
                  <p className="font-display italic text-[11px] text-foreground/40 mt-0.5">{article.categoryEn}</p>
                </div>
                <span className="font-body text-[10px] text-foreground/45">{article.date}</span>
              </div>
              <div className="w-6 h-px bg-foreground/40 mb-6" />
              <h3 className="font-display text-xl text-foreground leading-snug mb-1">{article.title}</h3>
              <p className="font-display italic text-[12px] text-foreground/45 mb-5">{article.titleSub}</p>
              <p className="font-body text-sm text-foreground/60 leading-relaxed flex-1">{article.desc}</p>
              <div className="mt-8 pt-5 border-t border-border flex items-center justify-between">
                <span className="font-body text-[10px] text-foreground/45">{article.readTime}</span>
                <a href="#contact" className={ctaLink}>
                  {t.cta}
                  <EditorialArrow className={ARROW_CLS_SM} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="scroll-reveal mt-10 font-display italic text-[13px] text-foreground/45 text-center">{t.coming}</p>
      </div>
    </section>
  );
};

export default InsightsSection;
