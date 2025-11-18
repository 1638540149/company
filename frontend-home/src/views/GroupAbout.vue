<template>
  <div class="page group-about">
    <section class="page-hero">
      <div>
        <p class="eyebrow">{{ $t('nav.services') }}</p>
        <h1>{{ $t('nav.about') }}</h1>
        <p class="intro">
          我们以材料策划 + 项目治理 + 数字化运维三位一体的方法，帮助企业在多业态空间中快速落地品牌体验。以下里程碑与指标展示了团队的成长轨迹与能力边界。
        </p>
      </div>
      <div class="stat-wrap">
        <div v-for="stat in stats" :key="stat.label" class="stat-card">
          <span class="value">{{ stat.value }}</span>
          <span class="label">{{ stat.label }}</span>
        </div>
      </div>
    </section>

    <section class="timeline-section">
      <h2>发展历程</h2>
      <el-timeline>
        <el-timeline-item
          v-for="item in timeline"
          :key="item.year"
          :timestamp="item.year"
          placement="top">
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </el-timeline-item>
      </el-timeline>
    </section>

    <section class="value-section">
      <h2>核心能力</h2>
      <div class="value-grid">
        <div class="value-card" v-for="(value, idx) in values" :key="idx">
          <h3>{{ value.title }}</h3>
          <p>{{ value.description }}</p>
          <ul>
            <li v-for="point in value.points" :key="point">{{ point }}</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import portalData from '@/mock/portalData'

export default {
  name: 'GroupAbout',
  data () {
    return {
      timeline: portalData.groupProfile.timeline,
      stats: portalData.groupProfile.stats,
      values: [
        {
          title: '方案策划',
          description: '从空间气质、客群动线到材料性能，形成标准化策略模板。',
          points: ['多维度材料库', '场景化样板间', '碳排/环保评估']
        },
        {
          title: '交付治理',
          description: '跨区域现场管理与供应链协同，保证交付确定性。',
          points: ['项目态势面板', '专家驻场机制', '质量复盘档案']
        },
        {
          title: '数字化运维',
          description: '利用 IoT + 巡检机制，持续跟踪材料状态并提供改造建议。',
          points: ['设备巡检', '耗材补给', '生命周期数据']
        }
      ]
    }
  }
}
</script>

<style scoped>
.page {
  background: #ffffff;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.06);
}

.page-hero {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 32px;
  margin-bottom: 48px;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #ba8b32;
  font-size: 13px;
}

.intro {
  color: #4b5563;
  line-height: 1.8;
}

.stat-wrap {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.stat-card {
  flex: 1 1 120px;
  min-width: 120px;
  padding: 16px;
  border-radius: 12px;
  background: #f7f1e3;
  text-align: center;
}

.stat-card .value {
  display: block;
  font-size: 28px;
  font-weight: 600;
}

.timeline-section,
.value-section {
  margin-top: 48px;
}

.value-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
}

.value-card {
  border: 1px solid #f0f0f0;
  border-radius: 12px;
  padding: 20px;
}

.value-card h3 {
  margin-bottom: 8px;
}

ul {
  padding-left: 18px;
  color: #4b5563;
}

@media (max-width: 768px) {
  .page {
    padding: 24px;
  }
}
</style>

