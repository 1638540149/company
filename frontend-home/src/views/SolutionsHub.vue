<template>
  <div class="page solutions-hub">
    <section class="page-hero">
      <p class="eyebrow">{{ $t('nav.solution') }}</p>
      <h1>典型场景方案</h1>
      <p class="intro">
        针对不同行业的痛点，整理挑战、实施路径与交付指标，便于销售与交付团队协同。
      </p>
    </section>

    <el-collapse accordion>
      <el-collapse-item v-for="solution in solutions" :key="solution.id" :title="solution.title">
        <div class="solution-body">
          <img :src="solution.cover" :alt="solution.title">
          <div class="solution-info">
            <p class="industry">行业：{{ solution.industry }}</p>
            <h3>场景挑战</h3>
            <p>{{ solution.challenge }}</p>
            <h3>实施路径</h3>
            <ul>
              <li v-for="step in solution.approach" :key="step">{{ step }}</li>
            </ul>
            <h3>交付指标</h3>
            <el-tag v-for="metric in solution.deliverables" :key="metric" class="metric-tag" type="success">{{ metric }}</el-tag>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script>
import portalData from '@/mock/portalData'

export default {
  name: 'SolutionsHub',
  data () {
    return {
      solutions: portalData.solutions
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
  font-size: 13px;
  text-transform: uppercase;
}

.intro {
  color: #4b5563;
  margin-bottom: 24px;
}

.solution-body {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  padding: 16px 0;
}

.solution-body img {
  width: 100%;
  border-radius: 12px;
  object-fit: cover;
}

.solution-info ul {
  padding-left: 18px;
  color: #4b5563;
  margin-bottom: 12px;
}

.metric-tag {
  margin-right: 8px;
  margin-bottom: 8px;
}

@media (max-width: 768px) {
  .page {
    padding: 24px;
  }
}
</style>

