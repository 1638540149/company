const factory = (overrides = {}) => ({
  common: {
    hotline: 'Hotline',
    contactEmail: 'Email',
    contactPhone: 'Phone',
    followUs: 'Follow us'
  },
  nav: {
    home: 'Home',
    services: 'Enterprise Services',
    about: 'About us',
    clients: 'Client network',
    career: 'Join us',
    partners: 'Partners',
    products: 'Product categories',
    solution: 'Solutions',
    projects: 'Projects',
    residential: 'Residential',
    restaurant: 'Hospitality',
    commercial: 'Commercial',
    medical: 'Healthcare',
    retail: 'Retail',
    news: 'News & Insights',
    media: 'Media Center',
    contact: 'Contact us'
  },
  productTypes: {
    seamless: 'Seamless surfaces',
    engineered: 'Engineered wood',
    vinyl: 'Resilient flooring',
    tatami: 'Tatami',
    spc: 'Stone plastic composite',
    rug: 'Textile rugs'
  },
  projectTypes: {
    residential: 'Residential',
    restaurant: 'Hospitality',
    commercial: 'Commercial',
    medical: 'Healthcare',
    retail: 'Retail'
  },
  hero: {
    eyebrow: 'Digital Company Portal',
    title: 'Build a trusted corporate experience',
    desc: 'Present brand strength, services, and updates through a unified architecture with multilingual capabilities.',
    cta: 'Start Planning'
  },
  footer: {
    offices: 'Offices',
    addressSH: 'Shanghai HQ · Vision Road 88, Innovation Tower 15F',
    addressSZ: 'Shenzhen Hub · Wisdom Road 66, Cloud Park B10F',
    contact: 'Contact',
    social: 'Social media',
    copyright: '© 2025 Portal Studio'
  },
  home: {
    introTitle: 'Group Overview',
    introDesc: 'We focus on integrated materials and services for buildings and commercial spaces, covering flooring, wall systems, and soft furnishings.',
    servicesTitle: 'Core Services',
    services: [
      'Material planning aligned to scenario durability, safety, and sustainability requirements.',
      'Project governance for residential, commercial, healthcare, and retail programs.',
      'Lifecycle care with periodic inspections, refurbishments, and replacements.'
    ],
    roadmapTitle: 'Implementation Roadmap',
    roadmapDesc: 'Sections for brand stories, partners, case studies, and media will be rolled out incrementally with real data.'
  },
  ...overrides
})

const messages = {
  'zh-CN': factory({
    common: {
      hotline: '客服热线',
      contactEmail: '邮箱',
      contactPhone: '电话',
      followUs: '关注我们'
    },
    nav: {
      home: '主页',
      services: '企业服务',
      about: '关于我们',
      clients: '客户网络',
      career: '加入我们',
      partners: '合作伙伴',
      products: '产品类型',
      solution: '解决方案',
      projects: '项目案例',
      residential: '住宅空间',
      restaurant: '餐饮体验',
      commercial: '办公商业',
      medical: '医疗康养',
      retail: '零售展陈',
      news: '新闻洞察',
      media: '多媒体内容',
      contact: '联系我们'
    },
    productTypes: {
      seamless: '无缝铺装',
      engineered: '复合木系统',
      vinyl: '弹性地材',
      tatami: '日式榻榻米',
      spc: '石塑科技板',
      rug: '软装地毯'
    },
    projectTypes: {
      residential: '住宅空间',
      restaurant: '餐饮体验',
      commercial: '办公商业',
      medical: '医疗康养',
      retail: '零售展陈'
    },
    hero: {
      eyebrow: '企业门户方案',
      title: '打造可信赖的企业门户体验',
      desc: '以统一的信息架构与多语言能力，向客户与合作伙伴展示品牌实力、服务能力与最新进展。',
      cta: '立即规划'
    },
    footer: {
      offices: '办公地址',
      addressSH: '上海 · 静安区远景路88号 创新大厦15F',
      addressSZ: '深圳 · 南山区智谷路66号 云科园B座10F',
      contact: '联系方式',
      social: '社交媒体',
      copyright: '版权所有 © 2025 Portal Studio'
    },
    home: {
      introTitle: '集团概览',
      introDesc: '我们专注于楼宇与商业空间的建材整合服务，覆盖地面、墙面与软装系统，提供方案咨询到交付运维的全链路能力。',
      servicesTitle: '核心服务',
      services: [
        '材料策划：结合耐磨、防滑、环保指标输出多场景组合建议。',
        '项目管理：为住宅、商业、医疗、零售项目提供交付节奏与质量监管。',
        '售后巡检：周期巡检保养，提供翻新与局部更换解决方案。'
      ],
      roadmapTitle: '开发节奏',
      roadmapDesc: '后续将逐步上线品牌故事、合作案例、资讯与多媒体模块，接入真实数据与组件。'
    }
  }),
  'zh-TW': factory({
    common: {
      hotline: '客服專線',
      contactEmail: '電子郵件',
      contactPhone: '聯絡電話',
      followUs: '追蹤我們'
    },
    nav: {
      home: '主頁',
      services: '企業服務',
      about: '關於我們',
      clients: '客戶網絡',
      career: '加入我們',
      partners: '合作夥伴',
      products: '產品類型',
      solution: '解決方案',
      projects: '項目案例',
      residential: '住宅空間',
      restaurant: '餐飲體驗',
      commercial: '商務辦公',
      medical: '醫療照護',
      retail: '零售展示',
      news: '最新洞察',
      media: '多媒體內容',
      contact: '聯絡我們'
    },
    productTypes: {
      seamless: '無縫鋪裝',
      engineered: '複合木系統',
      vinyl: '彈性地材',
      tatami: '榻榻米',
      spc: '石塑科技板',
      rug: '軟裝地毯'
    },
    projectTypes: {
      residential: '住宅空間',
      restaurant: '餐飲體驗',
      commercial: '商務辦公',
      medical: '醫療照護',
      retail: '零售展示'
    },
    hero: {
      eyebrow: '企業入口方案',
      title: '打造值得信賴的企業門戶',
      desc: '透過多語切換與結構化內容，完整呈現品牌與服務價值。',
      cta: '立即規劃'
    },
    footer: {
      offices: '營運據點',
      addressSH: '上海 · 靜安區遠景路88號 創新大樓15F',
      addressSZ: '深圳 · 南山區智谷路66號 雲科園B座10F',
      contact: '聯絡資訊',
      social: '社群媒體',
      copyright: '版權所有 © 2025 Portal Studio'
    },
    home: {
      introTitle: '集團概覽',
      introDesc: '專注建築與商業空間建材整合，提供諮詢、供應與維運。',
      servicesTitle: '核心服務',
      services: [
        '材料規劃：依場域需求提供耐用與環保方案。',
        '專案管理：支援住宅、商辦、醫療、零售之交付管理。',
        '售後巡檢：定期保養並提供翻修建議。'
      ],
      roadmapTitle: '開發節奏',
      roadmapDesc: '後續將陸續釋出品牌、案例與媒體模組。'
    }
  }),
  en: factory(),
  ar: factory({
    hero: {
      eyebrow: 'بوابة الشركة الرقمية',
      title: 'تجربة مؤسسية موثوقة ومتعددة اللغات',
      desc: 'إطار موحّد لعرض قدرات العلامة والخدمات والتحديثات المستمرة.',
      cta: 'ابدأ التخطيط'
    }
  }),
  de: factory({
    hero: {
      eyebrow: 'Digitales Unternehmensportal',
      title: 'Ein vertrauenswürdiges Markenerlebnis gestalten',
      desc: 'Mehrsprachige Inhalte und strukturierte信息präsentation.',
      cta: 'Jetzt planen'
    }
  }),
  fr: factory({
    hero: {
      eyebrow: 'Portail d’entreprise numérique',
      title: 'Construire une expérience corporate fiable',
      desc: 'Architecture unifiée, contenus multilingues, visibilité globale.',
      cta: 'Planifier'
    }
  }),
  ja: factory({
    hero: {
      eyebrow: 'デジタル企業ポータル',
      title: '信頼されるブランド体験を構築',
      desc: '多言語対応の情報構成でサービス価値を発信します。',
      cta: '計画を始める'
    }
  }),
  ko: factory({
    hero: {
      eyebrow: '디지털 기업 포털',
      title: '신뢰받는 기업 경험 구축',
      desc: '다국어 구조를 통해 브랜드와 서비스를 선명하게 전달합니다.',
      cta: '지금 설계'
    }
  })
}

export default messages

