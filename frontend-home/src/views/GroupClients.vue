<template>
  <div class="page group-clients">
    <section class="page-hero">
      <div>
        <p class="eyebrow">{{ $t('nav.clients') }}</p>
        <h1>客户网络与行业覆盖</h1>
        <p class="intro">
          客户群体涵盖住宅开发、餐旅、医疗康养、文娱零售等十五大行业。以下为代表性品牌与行业标签，后续将补充合作案例及访谈内容。
        </p>
      </div>
    </section>

    <section class="client-grid">
      <div class="client-card" v-for="client in clients" :key="client.name">
        <img :src="client.logo" :alt="client.name">
        <div>
          <h3>{{ client.name }}</h3>
          <p>{{ client.industry }}</p>
        </div>
      </div>
    </section>

    <section class="insight">
      <h2>行业要点</h2>
      <el-row :gutter="24">
        <el-col :xs="24" :md="8" v-for="point in insights" :key="point.title">
          <div class="insight-card">
            <h3>{{ point.title }}</h3>
            <p>{{ point.desc }}</p>
          </div>
        </el-col>
      </el-row>
    </section>
  </div>
</template>

<script>
import portalData from '@/mock/portalData'

export default {
  name: 'GroupClients',
  data () {
    return {
      clients: portalData.groupProfile.clients,
      insights: [
        { title: '住宅开发', desc: '注重高端会所/示范区体验，强调可复制的标准样板。' },
        { title: '餐旅文娱', desc: '兼顾美观与高强度使用，关注清洁维护效率。' },
        { title: '医疗康养', desc: '以防滑、防菌、低噪为核心指标，要求快速响应售后。' }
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
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.05);
}

.page-hero {
  margin-bottom: 32px;
}

.eyebrow {
  letter-spacing: 2px;
  color: #ba8b32;
  font-size: 13px;
  text-transform: uppercase;
}

.intro {
  color: #4b5563;
  max-width: 640px;
}

.client-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  margin-bottom: 48px;
}

.client-card {
  border: 1px solid #f3f4f6;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  gap: 16px;
  align-items: center;
  background: #fdfdfd;
}

.client-card img {
  width: 96px;
  height: 48px;
  object-fit: contain;
}

.insight-card {
  border: 1px solid #ede9fe;
  background: #f5f3ff;
  padding: 20px;
  border-radius: 12px;
  height: 100%;
}

@media (max-width: 768px) {
  .page {
    padding: 24px;
  }
}
</style>

