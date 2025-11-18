<template>
  <div class="page project-cases">
    <section class="page-hero">
      <p class="eyebrow">{{ $t('nav.projects') }}</p>
      <h1>项目案例</h1>
      <p class="intro">
        展示住宅、餐旅、商业、医疗、零售等典型案例，后续将支持更多筛选维度与详情链接。
      </p>
    </section>

    <div class="filter-bar">
      <el-button
        v-for="filter in filters"
        :key="filter.value"
        size="mini"
        :type="activeCategory === filter.value ? 'primary' : 'default'"
        @click="activeCategory = filter.value">
        {{ filter.label }}
      </el-button>
    </div>

    <section class="case-grid">
      <div class="case-card" v-for="project in displayedCases" :key="project.id">
        <img :src="project.cover" :alt="project.name">
        <div class="case-info">
          <div class="case-meta">
            <span>{{ project.city }}</span>
            <span>{{ project.area }}</span>
          </div>
          <h3>{{ project.name }}</h3>
          <p>{{ project.summary }}</p>
          <div class="metrics">
            <el-tag size="mini">周期 {{ project.metrics.durationWeeks }} 周</el-tag>
            <el-tag size="mini" type="success">满意度 {{ project.metrics.satisfaction }}%</el-tag>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import portalData from '@/mock/portalData'

const CATEGORY_KEYS = ['residential', 'restaurant', 'commercial', 'medical', 'retail']

export default {
  name: 'ProjectCases',
  data () {
    return {
      rawCases: portalData.projects.cases,
      activeCategory: 'all'
    }
  },
  created () {
    this.syncFromRoute()
  },
  watch: {
    '$route.query.focus' () {
      this.syncFromRoute()
    }
  },
  computed: {
    filters () {
      const locale = this.$i18n.locale
      const messages = this.$i18n.messages[locale] || {}
      const projectTypes = messages.projectTypes || {}
      const baseFilters = [
        { value: 'all', label: '全部' }
      ]
      const typeFilters = CATEGORY_KEYS.map(key => ({
        value: key,
        label: projectTypes[key] || key
      }))
      return baseFilters.concat(typeFilters)
    },
    displayedCases () {
      if (this.activeCategory === 'all') {
        return this.rawCases
      }
      return this.rawCases.filter(item => item.category === this.activeCategory)
    }
  },
  methods: {
    syncFromRoute () {
      const focus = this.$route.query.focus
      if (focus && CATEGORY_KEYS.includes(focus)) {
        this.activeCategory = focus
      } else {
        this.activeCategory = 'all'
      }
    }
  }
}
</script>

<style scoped>
.page {
  background: #ffffff;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.05);
}

.eyebrow {
  letter-spacing: 2px;
  color: #ba8b32;
  text-transform: uppercase;
  font-size: 13px;
}

.intro {
  color: #4b5563;
}

.filter-bar {
  margin: 16px 0 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.case-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.case-card {
  border: 1px solid #f3f4f6;
  border-radius: 16px;
  overflow: hidden;
  background: #fdfdfd;
  display: flex;
  flex-direction: column;
}

.case-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.case-info {
  padding: 20px;
}

.case-meta {
  display: flex;
  justify-content: space-between;
  color: #6b7280;
  font-size: 14px;
}

.metrics {
  margin-top: 12px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

@media (max-width: 768px) {
  .page {
    padding: 24px;
  }
}
</style>

