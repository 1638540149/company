<template>
  <div class="page media-center">
    <section class="page-hero">
      <p class="eyebrow">{{ $t('nav.media') }}</p>
      <h1>多媒体内容</h1>
      <p class="intro">
        包含品牌短片、施工记录与展厅巡礼。未来将支持视频号、YouTube 等渠道的嵌入。
      </p>
    </section>

    <section class="video-grid">
      <div class="video-card" v-for="video in videos" :key="video.id">
        <img :src="video.cover" :alt="video.title">
        <div class="video-info">
          <span class="duration">{{ video.duration }}</span>
          <h3>{{ video.title }}</h3>
          <el-button type="text">播放</el-button>
        </div>
      </div>
    </section>

    <section class="gallery-grid">
      <div class="gallery-card" v-for="gallery in galleries" :key="gallery.id">
        <h3>{{ gallery.title }}</h3>
        <div class="gallery-images">
          <img v-for="(image, idx) in gallery.images" :key="idx" :src="image" :alt="gallery.title">
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import portalData from '@/mock/portalData'

export default {
  name: 'MediaCenter',
  data () {
    return {
      videos: portalData.media.videos,
      galleries: portalData.media.galleries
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
  text-transform: uppercase;
  font-size: 13px;
}

.intro {
  color: #4b5563;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
  margin-top: 32px;
}

.video-card {
  border: 1px solid #f3f4f6;
  border-radius: 12px;
  overflow: hidden;
  background: #0f172a;
  color: #ffffff;
}

.video-card img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  opacity: 0.85;
}

.video-info {
  padding: 16px;
}

.duration {
  font-size: 13px;
  color: #facc15;
}

.gallery-grid {
  margin-top: 40px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.gallery-card {
  border: 1px solid #f3f4f6;
  border-radius: 12px;
  padding: 16px;
}

.gallery-images {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 8px;
}

.gallery-images img {
  width: 100%;
  height: 100px;
  object-fit: cover;
  border-radius: 8px;
}

@media (max-width: 768px) {
  .page {
    padding: 24px;
  }
}
</style>

