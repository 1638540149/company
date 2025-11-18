const portalData = {
  heroSlides: [
    {
      id: 'experience',
      cover: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80',
      eyebrow: {
        'zh-CN': '企业门户方案',
        en: 'Portal Strategy'
      },
      title: {
        'zh-CN': '打造可信赖的企业门户体验',
        en: 'Build a trusted enterprise portal'
      },
      description: {
        'zh-CN': '以统一的信息架构与多语言能力，向客户与合作伙伴展示品牌实力、服务能力与最新进展。',
        en: 'Unify content and localization to showcase brand strength to clients and partners.'
      },
      ctaText: {
        'zh-CN': '预约演示',
        en: 'Book Demo'
      },
      ctaLink: '#contact'
    },
    {
      id: 'materials',
      cover: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80',
      eyebrow: {
        'zh-CN': '材料智能',
        en: 'Smart Materials'
      },
      title: {
        'zh-CN': '材料策略与项目治理一体化',
        en: 'Integrated material strategy and governance'
      },
      description: {
        'zh-CN': '通过材料库与施工面板的联动，保证交付确定性并即时反馈空间状态。',
        en: 'Connect material libraries with delivery dashboards for predictable outcomes.'
      },
      ctaText: {
        'zh-CN': '了解方案',
        en: 'Discover Solutions'
      },
      ctaLink: '#solutions'
    },
    {
      id: 'service',
      cover: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1600&q=80',
      eyebrow: {
        'zh-CN': '数智服务',
        en: 'Digital Service'
      },
      title: {
        'zh-CN': '从交付到运维的全生命周期服务',
        en: 'Lifecycle service from delivery to operations'
      },
      description: {
        'zh-CN': 'IoT 巡检 + 客户门户赋能售后服务，确保多业态空间长期稳定运行。',
        en: 'IoT inspections plus client portal empower after-sales services for every venue.'
      },
      ctaText: {
        'zh-CN': '开始合作',
        en: 'Start Collaboration'
      },
      ctaLink: '#contact'
    }
  ],
  groupProfile: {
    timeline: [
      { year: 2005, title: '成立企业解决方案事业部', description: '聚焦楼宇与商业空间的建材及交付管理。' },
      { year: 2015, title: '跨区域交付', description: '建立华东、华南两大交付中心，标准化安装流程。' },
      { year: 2024, title: '数智化升级', description: '上线材料追踪与项目态势平台，打通客户自助门户。' }
    ],
    stats: [
      { label: '年度项目', value: 320 },
      { label: '合作品牌', value: 28 },
      { label: '行业覆盖', value: '15+' }
    ],
    clients: [
      { name: '启程地产', industry: '住宅开发', logo: 'https://dummyimage.com/96x48/1f2937/fff&text=Q' },
      { name: '浩云医疗', industry: '医疗健康', logo: 'https://dummyimage.com/96x48/0f172a/fff&text=H' },
      { name: '曦光零售', industry: '零售连锁', logo: 'https://dummyimage.com/96x48/ff6b00/fff&text=X' }
    ],
    careers: [
      { id: 'pm-01', title: '项目经理', location: '上海', type: '全职', summary: '负责商业空间交付与跨团队协同。' },
      { id: 'designer-02', title: '空间方案顾问', location: '深圳', type: '全职', summary: '进行材料选型与方案推演。' }
    ]
  },
  brands: {
    categories: [
      {
        id: 'seamless',
        name: '无缝铺装系列',
        description: '主打一体化视觉与连贯脚感，适配高端商业大堂与艺术展厅。',
        heroImage: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
        partners: [
          { name: 'Linea Surface', country: 'Italy', logo: 'https://dummyimage.com/120x40/111827/fff&text=LS' },
          { name: 'Nordic Cast', country: 'Sweden', logo: 'https://dummyimage.com/120x40/0b1120/fff&text=NC' }
        ]
      },
      {
        id: 'engineered',
        name: '复合木系统',
        description: '多层稳定结构，兼顾美观与耐候性，适合长周期运营场景。',
        heroImage: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
        partners: [
          { name: 'Oakline Studio', country: 'USA', logo: 'https://dummyimage.com/120x40/4a1d00/fff&text=OS' }
        ]
      }
    ]
  },
  products: {
    catalog: [
      {
        key: 'seamless',
        title: '无缝铺装',
        summary: '连续浇筑，零缝衔接，适配高调性商业空间。',
        specs: ['抗压强度 ≥ 60MPa', '可选 30+ Pantone 色号', '支持快速翻新'],
        thumbnail: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=800&q=80'
      },
      {
        key: 'vinyl',
        title: '弹性地材',
        summary: '具备脚感舒适、易维护及高性价比的多功能选择。',
        specs: ['耐磨层 0.7mm', '抗菌处理', 'B1 级阻燃'],
        thumbnail: 'https://images.unsplash.com/photo-1431576901776-e539bd916ba2?auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  solutions: [
    {
      id: 'smart-office',
      title: '智慧办公体验',
      industry: '办公商业',
      challenge: '总部职场需要兼顾访客动线、会议协同与日常维护，原有地材老化且无法接入传感设备。',
      approach: [
        '使用可拆装复合木系统，预留布线槽与传感器嵌件。',
        '弱溶剂涂层，将 VOC 控制在 50μg/m³ 以内。',
        '部署巡检面板，实时回传使用情况。'
      ],
      deliverables: ['施工周期：6 周', '区域覆盖：4800 ㎡', '运维 SLA：4 小时'],
      cover: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 'healthcare-hub',
      title: '医疗康养中心一体化方案',
      industry: '医疗康养',
      challenge: '多功能康复中心需要满足防滑、防菌与静音要求，同时提升空间舒适度。',
      approach: [
        '铺设弹性地材结合抗菌封边，实现无缝收口。',
        '公共区域导入可视化地标与导视系统。',
        '设置分区维护计划，降低停机时间。'
      ],
      deliverables: ['施工周期：9 周', '质保：3 年', '满意度：97%'],
      cover: 'https://images.unsplash.com/photo-1504814532849-cff240bbc503?auto=format&fit=crop&w=1200&q=80'
    }
  ],
  projects: {
    cases: [
      {
        id: 'residence-01',
        category: 'residential',
        name: '澄湾私宅项目',
        city: '上海',
        area: '1200 ㎡',
        cover: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
        summary: '顶级私宅定制无缝地面与木作墙板，兼顾美感与功能。',
        metrics: { durationWeeks: 12, satisfaction: 98 }
      },
      {
        id: 'hospitality-02',
        category: 'restaurant',
        name: '岚山餐旅体验中心',
        city: '深圳',
        area: '2600 ㎡',
        cover: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=1200&q=80',
        summary: '餐饮+零售复合空间，采用复合木系统与防滑地材。',
        metrics: { durationWeeks: 18, satisfaction: 95 }
      }
    ]
  },
  news: {
    articles: [
      {
        id: 'news-2409',
        title: '2025 材料策略白皮书',
        summary: '洞察环保、智慧运维在商业空间中的应用趋势。',
        cover: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80',
        publishAt: '2025-09-10',
        tags: ['策略报告', '材料科技']
      },
      {
        id: 'news-2410',
        title: '华南交付中心正式启用',
        summary: '覆盖珠三角区域的交付与售后体系全面升级。',
        cover: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1000&q=80',
        publishAt: '2025-10-02',
        tags: ['交付中心', '市场']
      }
    ]
  },
  media: {
    videos: [
      {
        id: 'video-brand',
        title: '品牌故事短片',
        duration: '02:35',
        cover: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
        url: 'https://example.com/videos/brand-story.mp4'
      }
    ],
    galleries: [
      {
        id: 'gallery-showroom',
        title: '展厅巡礼',
        images: [
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
          'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80'
        ]
      }
    ]
  },
  contact: {
    offices: [
      {
        city: '上海',
        address: '静安区远景路88号 创新大厦15F',
        phone: '+86 21 8888 1234',
        email: 'sh-office@company-portal.com'
      },
      {
        city: '深圳',
        address: '南山区智谷路66号 云科园B座10F',
        phone: '+86 755 6666 9876',
        email: 'sz-office@company-portal.com'
      }
    ],
    channels: {
      hotline: '400-880-0101',
      email: 'contact@company-portal.com',
      wecom: 'portal_service',
      whatsapp: '+852 6123 4567'
    },
    formFields: [
      { key: 'name', label: '姓名/Name', type: 'text', required: true },
      { key: 'company', label: '公司/Company', type: 'text', required: false },
      { key: 'email', label: '邮箱/Email', type: 'email', required: true },
      { key: 'message', label: '需求描述/Message', type: 'textarea', required: true }
    ]
  }
}

export default portalData

