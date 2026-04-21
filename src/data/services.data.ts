export type ServiceData = {
  slug: string;
  num: string;
  iconName: string;
  cn: {
    title: string;
    tagline: string;
    heroDesc: string;
    what: string;
    offer: string[];
    process: { step: string; title: string; desc: string }[];
    metaDesc: string;
  };
  en: {
    title: string;
    tagline: string;
    heroDesc: string;
    what: string;
    offer: string[];
    process: { step: string; title: string; desc: string }[];
    metaDesc: string;
  };
};

export const servicesData: ServiceData[] = [
  {
    slug: "civil",
    num: "01",
    iconName: "Scale",
    cn: {
      title: "民事法律咨询",
      tagline: "合同 · 财产 · 侵权",
      heroDesc: "专业处理各类民事纠纷，在诉讼之前为您提供系统的法律分析与解决方案，有效降低争议成本。",
      what:
        "民事纠纷在日常生活与商业经营中极为普遍。无论是合同违约、财产权益争议，还是人身伤害侵权，专业的非诉法律咨询往往能够在诉讼之前有效化解矛盾。研究表明，超过80%的民事纠纷可在诉前解决，且成本仅为诉讼的5%至15%。",
      offer: [
        "合同纠纷法律分析与谈判支持",
        "财产归属与权益争议咨询",
        "侵权责任认定与索赔方案制定",
        "调解与谈判策略支持",
        "法律意见书与风险评估报告",
        "诉前证据梳理与策略建议",
      ],
      process: [
        { step: "01", title: "情况梳理", desc: "深度了解您的案情，梳理关键事实与证据链" },
        { step: "02", title: "法律分析", desc: "对争议焦点进行专业分析，明确双方权利义务" },
        { step: "03", title: "方案制定", desc: "提供多套解决路径，评估各方案的风险与收益" },
        { step: "04", title: "全程支持", desc: "协助推进谈判、调解或协议签署，全程陪伴" },
      ],
      metaDesc: "汉律堂提供专业民事法律咨询，涵盖合同纠纷、财产争议及侵权责任，非诉解决节省时间与成本。",
    },
    en: {
      title: "Civil Legal Consulting",
      tagline: "Contracts · Property · Liability",
      heroDesc:
        "Expert pre-litigation guidance on civil disputes — from contract breaches to property rights and tort claims — resolving conflicts faster and at a fraction of court costs.",
      what:
        "Civil disputes are among the most common legal challenges facing individuals and businesses alike. Whether dealing with a contract breach, a property rights disagreement, or a personal injury claim, professional non-litigation consulting can resolve conflicts faster and at a fraction of the cost of going to court. Studies show that over 80% of civil disputes can be resolved pre-litigation for 5–15% of the cost.",
      offer: [
        "Contract dispute analysis & negotiation strategy",
        "Property rights and ownership consulting",
        "Tort liability assessment and claim strategy",
        "Mediation and negotiation support",
        "Legal opinion letters and risk assessment reports",
        "Pre-litigation evidence review and strategy",
      ],
      process: [
        { step: "01", title: "Case Review", desc: "We conduct a thorough assessment of the facts, evidence, and timeline" },
        { step: "02", title: "Legal Analysis", desc: "We identify key legal issues, applicable law, and each party's rights" },
        { step: "03", title: "Strategy", desc: "We develop multiple resolution paths with clear risk and benefit analysis" },
        { step: "04", title: "Execution", desc: "We support you through negotiation, mediation, or settlement" },
      ],
      metaDesc:
        "Justice Bridge offers professional civil legal consulting in Shanghai, covering contract disputes, property rights, and tort liability — non-litigation solutions that save time and cost.",
    },
  },
  {
    slug: "criminal",
    num: "02",
    iconName: "Shield",
    cn: {
      title: "刑事法律咨询",
      tagline: "权利 · 程序 · 风险防控",
      heroDesc: "面对刑事调查或指控，专业的法律咨询能够帮助您清晰了解自身权利，制定科学的应对策略。",
      what:
        "刑事案件对当事人及家属的影响深远，且程序复杂、时效性强。无论是面临调查、被问询还是已被指控，尽早获得专业法律意见都至关重要。我们专注于刑事案件的非诉讼咨询阶段，帮助您理清权利与义务，评估法律风险，制定最优应对方案。",
      offer: [
        "刑事程序与权利义务详解",
        "刑事风险评估与预警",
        "应对问询及配合调查的法律建议",
        "辩护策略与应对思路梳理",
        "家属及相关方法律指导",
        "刑事与民事交叉案件分析",
      ],
      process: [
        { step: "01", title: "紧急评估", desc: "第一时间了解案情，判断紧迫程度与法律风险" },
        { step: "02", title: "权利告知", desc: "向当事人详细说明其在刑事程序中的合法权利" },
        { step: "03", title: "策略制定", desc: "根据证据与事实，研究最优应对方案" },
        { step: "04", title: "跟进指导", desc: "在案件推进过程中提供持续的法律支持" },
      ],
      metaDesc: "汉律堂提供刑事法律咨询，帮助当事人了解自身权利，评估法律风险，制定科学应对策略。",
    },
    en: {
      title: "Criminal Legal Consulting",
      tagline: "Rights · Procedure · Risk Management",
      heroDesc:
        "When facing a criminal investigation or charge, understanding your legal rights from day one can make the difference. We provide expert guidance to help you navigate the process strategically.",
      what:
        "Criminal matters are among the most high-stakes legal situations anyone can face. The procedures are complex, time-sensitive, and the consequences far-reaching. Whether you are under investigation, being questioned, or have been formally charged, obtaining qualified legal advice as early as possible is critical. We focus on the pre-litigation advisory stage, helping clients understand their rights, assess risks, and develop informed response strategies.",
      offer: [
        "Explanation of criminal procedure and legal rights",
        "Criminal risk assessment and early warning",
        "Guidance on responding to police questioning and investigations",
        "Defense strategy analysis and options review",
        "Legal guidance for family members and associates",
        "Analysis of cases involving criminal and civil crossover",
      ],
      process: [
        { step: "01", title: "Urgent Assessment", desc: "Immediate case review to assess the severity and urgency of your situation" },
        { step: "02", title: "Rights Briefing", desc: "We clearly explain your legal rights at every stage of the criminal process" },
        { step: "03", title: "Strategy", desc: "We analyse evidence and facts to develop your optimal response strategy" },
        { step: "04", title: "Ongoing Support", desc: "We provide continued legal guidance as the case develops" },
      ],
      metaDesc:
        "Justice Bridge provides criminal legal consulting, helping individuals understand their rights, assess risks, and develop a strategic response to investigations and charges.",
    },
  },
  {
    slug: "labor",
    num: "03",
    iconName: "Gavel",
    cn: {
      title: "劳动争议咨询",
      tagline: "劳动关系 · 仲裁前指导 · 权益保护",
      heroDesc: "无论您是劳动者还是企业主，专业的劳动争议咨询能够帮助您在仲裁前厘清权责，争取最优结果。",
      what:
        "劳动争议是中国最常见的法律纠纷类型之一。从工资拖欠、非法解雇到竞业禁止协议纠纷，劳动争议处理的时效与策略直接影响最终结果。我们为劳动者与企业双方提供仲裁前专业咨询，帮助双方以最低成本、最短周期达成合理解决方案。",
      offer: [
        "劳动合同审查与合规分析",
        "工资、加班费及经济补偿金计算",
        "非法解雇认定与索赔方案",
        "竞业禁止与保密协议咨询",
        "劳动仲裁前策略制定",
        "集体劳动争议处理方案",
      ],
      process: [
        { step: "01", title: "证据收集", desc: "梳理劳动合同、工资记录及往来沟通等关键证据" },
        { step: "02", title: "权益分析", desc: "依据劳动法规，精确计算您的合法权益" },
        { step: "03", title: "谈判方案", desc: "制定谈判底线与策略，为双方争取最优和解空间" },
        { step: "04", title: "协议落地", desc: "协助起草和解协议，确保条款保护您的长期利益" },
      ],
      metaDesc: "汉律堂提供专业劳动争议咨询，涵盖非法解雇、工资纠纷及仲裁前指导，为劳动者与企业提供高效解决方案。",
    },
    en: {
      title: "Labor Dispute Consulting",
      tagline: "Employment Rights · Pre-arbitration · Settlements",
      heroDesc:
        "Whether you are an employee or employer, professional labor dispute consulting helps you clarify rights and obligations before arbitration — leading to faster, more cost-effective outcomes.",
      what:
        "Labor disputes are one of the most frequently encountered legal issues in China. From unpaid wages and wrongful dismissal to non-compete agreement breaches, the way you handle a labor dispute — and how quickly — directly impacts the outcome. We provide expert pre-arbitration consulting for both employees and employers, helping both sides reach fair settlements efficiently.",
      offer: [
        "Employment contract review and compliance analysis",
        "Wages, overtime, and severance calculation",
        "Wrongful dismissal claims and strategy",
        "Non-compete and confidentiality agreement consulting",
        "Pre-arbitration strategy and negotiation support",
        "Collective labor dispute resolution",
      ],
      process: [
        { step: "01", title: "Evidence Review", desc: "We analyse employment contracts, pay records, and key communications" },
        { step: "02", title: "Rights Analysis", desc: "We calculate your legal entitlements based on applicable labor law" },
        { step: "03", title: "Negotiation Strategy", desc: "We define your negotiating floor and build a path to optimal settlement" },
        { step: "04", title: "Settlement", desc: "We assist in drafting the final agreement to protect your long-term interests" },
      ],
      metaDesc:
        "Justice Bridge provides labor dispute consulting in Shanghai, covering wrongful dismissal, unpaid wages, and pre-arbitration guidance for both employees and employers.",
    },
  },
  {
    slug: "corporate",
    num: "04",
    iconName: "Briefcase",
    cn: {
      title: "企业法务外包",
      tagline: "合同审查 · 合规 · 风险管理",
      heroDesc: "以自建法务团队十分之一的成本，获得全年专业法务支持。专注风险防控，让您专注核心业务。",
      what:
        "对于中小企业而言，建立内部法务团队成本高昂，但缺乏法律支持又会使企业在合同、合规与商业决策中面临巨大风险敞口。汉律堂的企业法务外包服务以灵活的费用结构，为企业提供覆盖全年的专业法务支持，显著降低法律风险，节省运营成本。",
      offer: [
        "商业合同起草、审查与谈判",
        "供应商与合作协议标准化",
        "企业合规制度建设",
        "法律风险识别与预警",
        "股权、融资及企业架构咨询",
        "日常法律问题咨询通道",
      ],
      process: [
        { step: "01", title: "需求评估", desc: "深入了解企业规模、行业特点与法务需求痛点" },
        { step: "02", title: "方案定制", desc: "制定适配企业的法务支持方案与服务范围" },
        { step: "03", title: "全年服务", desc: "提供持续的合同审查、合规咨询与风险预警" },
        { step: "04", title: "定期复盘", desc: "每季度汇报法务风险状况，动态优化服务重点" },
      ],
      metaDesc: "汉律堂企业法务外包服务，为中小企业提供合同审查、合规建设及全年法律风险管理，成本低效率高。",
    },
    en: {
      title: "Corporate Legal Outsourcing",
      tagline: "Contract Review · Compliance · Risk Management",
      heroDesc:
        "Get year-round professional legal support at a fraction of the cost of an in-house team. We handle the legal complexity so you can focus on growing your business.",
      what:
        "For small and medium-sized enterprises, building an in-house legal team is often prohibitively expensive — yet operating without legal support exposes the business to significant contractual, compliance, and commercial risks. Justice Bridge's corporate legal outsourcing service provides comprehensive, year-round legal support on a flexible fee structure, dramatically reducing your legal risk exposure and operational costs.",
      offer: [
        "Commercial contract drafting, review, and negotiation",
        "Supplier and partnership agreement standardisation",
        "Corporate compliance framework development",
        "Legal risk identification and early warning",
        "Equity, financing, and corporate structure consulting",
        "On-demand legal advice channel for day-to-day queries",
      ],
      process: [
        { step: "01", title: "Needs Assessment", desc: "We understand your business model, industry, and key legal pain points" },
        { step: "02", title: "Custom Plan", desc: "We design a tailored legal support structure and define the service scope" },
        { step: "03", title: "Year-round Service", desc: "Continuous contract review, compliance advice, and risk monitoring" },
        { step: "04", title: "Quarterly Review", desc: "Regular reporting on legal risk status and service optimisation" },
      ],
      metaDesc:
        "Justice Bridge's corporate legal outsourcing provides SMEs with contract review, compliance support, and year-round risk management at a fraction of in-house counsel costs.",
    },
  },
  {
    slug: "uk-international",
    num: "05",
    iconName: "Globe",
    cn: {
      title: "英国国际案件咨询",
      tagline: "英国法律 · 跨境纠纷 · 跨文化沟通",
      heroDesc: "中英双轨法律专业，一站式处理涉英跨境法律问题，无需两家律所协作，沟通零障碍。",
      what:
        "涉及英国的跨境法律事务需要同时精通两种截然不同的法律体系——中国法与英国法。语言障碍、法律文化差异和时区协调问题，往往使跨境纠纷处理代价高昂且耗时漫长。汉律堂由精通英国法律体系的中英双语顾问主导，为涉英法律事务提供一站式咨询服务，是您沟通中英两地的最短路径。",
      offer: [
        "英国合同法与商事法律分析",
        "跨境合同纠纷策略咨询",
        "英国劳动法与就业问题解析",
        "中英两地公司架构与合规咨询",
        "英国知识产权基础咨询",
        "涉英证据收集与程序指导",
      ],
      process: [
        { step: "01", title: "案情诊断", desc: "识别涉英法律要素，判断适用的英国法律框架" },
        { step: "02", title: "双轨分析", desc: "同时在中英两国法律视角下分析您的权利与风险" },
        { step: "03", title: "策略制定", desc: "制定考虑两国法律差异的综合解决方案" },
        { step: "04", title: "落地执行", desc: "协助推进跨境谈判或对接英国当地专业资源" },
      ],
      metaDesc: "汉律堂提供英国国际案件咨询，精通中英双轨法律，为跨境商事纠纷、英国合同及合规问题提供一站式法律支持。",
    },
    en: {
      title: "UK International Case Consulting",
      tagline: "UK Law · Cross-border Disputes · Bilingual",
      heroDesc:
        "True dual-qualified expertise in both UK and Chinese law — your single point of contact for all cross-border legal matters, with no language barriers and no coordination overhead.",
      what:
        "Cross-border legal matters involving the UK require simultaneous expertise in two fundamentally different legal systems — English common law and Chinese civil law. Language barriers, legal-cultural differences, and time zone coordination make these cases expensive and slow. Justice Bridge, led by a bilingual consultant with deep UK law expertise, serves as your single point of contact for UK-related legal matters, eliminating the need for two separate firms and the miscommunication that comes with it.",
      offer: [
        "UK contract law and commercial law analysis",
        "Cross-border contract dispute strategy",
        "UK employment law and labour rights guidance",
        "UK-China corporate structure and compliance",
        "UK intellectual property fundamentals",
        "UK evidence gathering and procedural guidance",
      ],
      process: [
        { step: "01", title: "Issue Diagnosis", desc: "We identify the UK-law elements and applicable legal framework" },
        { step: "02", title: "Dual Analysis", desc: "We analyse your position under both UK and Chinese law simultaneously" },
        { step: "03", title: "Strategy", desc: "We develop a cross-border solution that accounts for both jurisdictions" },
        { step: "04", title: "Execution", desc: "We drive cross-border negotiation or connect you with UK-based resources" },
      ],
      metaDesc:
        "Justice Bridge offers UK-China cross-border legal consulting, with deep expertise in both UK and Chinese law — covering disputes, contracts, employment, and compliance.",
    },
  },
  {
    slug: "non-litigation",
    num: "06",
    iconName: "Users",
    cn: {
      title: "综合非诉服务",
      tagline: "风险评估 · 合同起草 · 尽职调查",
      heroDesc: "法律服务不止于纠纷解决。我们提供覆盖企业全生命周期的非诉法律支持，让风险止步于发生之前。",
      what:
        "最好的法律问题，是那些从未发生的法律问题。综合非诉服务着眼于提前识别与管控法律风险，通过专业的合同起草、法律审查与尽职调查，为个人与企业构建主动的法律防线。这是法律咨询最具性价比的使用方式。",
      offer: [
        "法律风险评估报告",
        "商业合同起草与定制",
        "并购及投资前尽职调查",
        "法律意见书出具",
        "个人及家庭法律规划",
        "合规制度及内控建议",
      ],
      process: [
        { step: "01", title: "风险扫描", desc: "全面梳理现有合同、架构与业务流程中的法律风险点" },
        { step: "02", title: "优先级排序", desc: "按风险程度与业务影响评估，确定处理优先级" },
        { step: "03", title: "文件起草", desc: "出具量身定制的合同、协议或法律意见书" },
        { step: "04", title: "持续维护", desc: "随业务变化动态更新法律文件，保持合规性" },
      ],
      metaDesc: "汉律堂提供综合非诉法律服务，涵盖风险评估、合同起草、尽职调查及法律意见书，为企业与个人构建主动法律防线。",
    },
    en: {
      title: "Non-litigation Services",
      tagline: "Risk Assessment · Drafting · Due Diligence",
      heroDesc:
        "The best legal problem is one that never happens. Our comprehensive non-litigation services help individuals and businesses build a proactive legal framework before issues arise.",
      what:
        "Legal services are at their most valuable — and most cost-effective — when used preventively rather than reactively. Comprehensive non-litigation services focus on identifying and managing legal risks before they escalate into disputes. Through professional contract drafting, legal due diligence, and risk assessments, we help you build a solid legal foundation for all your personal and commercial activities.",
      offer: [
        "Legal risk assessment reports",
        "Commercial contract drafting and customisation",
        "Pre-merger and pre-investment due diligence",
        "Legal opinion letters",
        "Personal and family legal planning",
        "Compliance framework and internal control recommendations",
      ],
      process: [
        { step: "01", title: "Risk Scan", desc: "We review existing contracts, structures, and processes for legal vulnerabilities" },
        { step: "02", title: "Prioritisation", desc: "We rank risks by severity and business impact to guide our focus" },
        { step: "03", title: "Documentation", desc: "We draft tailored contracts, agreements, or legal opinion letters" },
        { step: "04", title: "Maintenance", desc: "We update legal documents as your business evolves to maintain compliance" },
      ],
      metaDesc:
        "Justice Bridge provides non-litigation legal services including risk assessments, contract drafting, due diligence, and legal opinions — building a proactive legal framework for individuals and businesses.",
    },
  },
];

export const getServiceBySlug = (slug: string) =>
  servicesData.find((s) => s.slug === slug);
