<template>
  <div class="page product-catalog">
    <section class="page-hero">
      <p class="eyebrow">{{ $t('nav.products') }}</p>
      <h1>产品类型与规格</h1>
      <p class="intro">
        通过标准化的产品卡与技术资料，帮助方案端快速组合所需材料，并与项目执行协同。
      </p>
    </section>

    <section class="catalog-grid">
      <div class="catalog-card" v-for="item in catalog" :key="item.key" :class="{ focused: focusKey === item.key }">
        <img :src="item.thumbnail" :alt="item.title">
        <div class="catalog-info">
          <h2>{{ item.title }}</h2>
          <p>{{ item.summary }}</p>
          <ul>
            <li v-for="spec in item.specs" :key="spec">{{ spec }}</li>
          </ul>
          <el-button type="text">下载规格书</el-button>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import portalData from '@/mock/portalData'

export default {
  name: 'ProductCatalog',
  data () {
    return {
      catalog: portalData.products.catalog
    }
  },
  computed: {
    focusKey () {
      return this.$route.query.focus || ''
    }
  }
}
</script>

<style scoped>
.page {
  background: #ffffff;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.05);
}

.eyebrow {
  letter-spacing: 2px;
  color: #ba8b32;
  font-size: 13px;
  text-transform: uppercase;
}

.intro {
  color: #4b5563;
}

.catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 32px;
}

.catalog-card {
  border: 1px solid #f3f4f6;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: #fdfdfd;
}

.catalog-card.focused {
  border-color: #ba8b32;
  box-shadow: 0 0 0 2px rgba(186, 139, 50, 0.2);
}

.catalog-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.catalog-info {
  padding: 20px;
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

