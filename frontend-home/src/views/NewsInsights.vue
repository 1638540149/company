<template>
  <div class="page news-insights">
    <section class="page-hero">
      <p class="eyebrow">{{ $t('nav.news') }}</p>
      <h1>新闻与洞察</h1>
      <p class="intro">
        通过官方资讯、材料研究与项目动态，向客户和合作伙伴传递实时信息。后续将补充 RSS / API 输出。
      </p>
    </section>

    <section class="article-list">
      <article class="news-card" v-for="article in articles" :key="article.id">
        <img :src="article.cover" :alt="article.title">
        <div>
          <div class="meta">
            <span>{{ formatDate(article.publishAt) }}</span>
            <el-tag v-for="tag in article.tags" :key="tag" size="mini">{{ tag }}</el-tag>
          </div>
          <h3>{{ article.title }}</h3>
          <p>{{ article.summary }}</p>
          <el-button type="text">阅读详情</el-button>
        </div>
      </article>
    </section>
  </div>
</template>

<script>
import portalData from '@/mock/portalData'

export default {
  name: 'NewsInsights',
  data () {
    return {
      articles: portalData.news.articles
    }
  },
  methods: {
    formatDate (dateStr) {
      return new Date(dateStr).toLocaleDateString()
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

.page-hero {
  margin-bottom: 24px;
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

.article-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.news-card {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 24px;
  border: 1px solid #f3f4f6;
  border-radius: 16px;
  padding: 20px;
  background: #fdfdfd;
}

.news-card img {
  width: 100%;
  height: 140px;
  object-fit: cover;
  border-radius: 12px;
}

.meta {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  color: #6b7280;
  font-size: 14px;
  margin-bottom: 8px;
}

@media (max-width: 768px) {
  .page {
    padding: 24px;
  }

  .news-card {
    grid-template-columns: 1fr;
  }
}
</style>

