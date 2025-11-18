<template>
  <div class="page partner-showcase">
    <section class="page-hero">
      <p class="eyebrow">{{ $t('nav.partners') }}</p>
      <h1>全球合作品牌</h1>
      <p class="intro">
        合作品牌覆盖欧洲、北美与亚洲，关键信息包括材质专长、认证体系与供货能力。我们会持续扩充并提供品牌访谈与案例。
      </p>
    </section>

    <section>
      <div class="category-block" v-for="category in categories" :key="category.id">
        <div class="category-cover" :style="{ backgroundImage: `url(${category.heroImage})` }"></div>
        <div class="category-info">
          <h2>{{ category.name }}</h2>
          <p>{{ category.description }}</p>
          <div class="partner-grid">
            <div class="partner-card" v-for="partner in category.partners" :key="partner.name">
              <img :src="partner.logo" :alt="partner.name">
              <div>
                <p class="partner-name">{{ partner.name }}</p>
                <p class="partner-country">{{ partner.country }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import portalData from '@/mock/portalData'

export default {
  name: 'PartnerShowcase',
  data () {
    return {
      categories: portalData.brands.categories
    }
  }
}
</script>

<style scoped>
.page {
  background: #ffffff;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.06);
}

.eyebrow {
  letter-spacing: 2px;
  color: #ba8b32;
  text-transform: uppercase;
  font-size: 13px;
}

.intro {
  color: #4b5563;
  max-width: 640px;
}

.category-block {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-top: 32px;
  border: 1px solid #f3f4f6;
  border-radius: 16px;
  overflow: hidden;
}

.category-cover {
  min-height: 220px;
  background-size: cover;
  background-position: center;
}

.category-info {
  padding: 24px;
}

.partner-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  margin-top: 16px;
}

.partner-card {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
}

.partner-card img {
  width: 80px;
  height: 40px;
  object-fit: contain;
}

.partner-name {
  font-weight: 600;
}

.partner-country {
  color: #6b7280;
  font-size: 14px;
}

@media (max-width: 768px) {
  .page {
    padding: 24px;
  }
}
</style>

