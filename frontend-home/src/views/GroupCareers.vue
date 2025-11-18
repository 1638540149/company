<template>
  <div class="page group-careers">
    <section class="page-hero">
      <div>
        <p class="eyebrow">{{ $t('nav.career') }}</p>
        <h1>加入我们</h1>
        <p class="intro">
          我们寻找热衷于空间体验、项目治理与材料创新的伙伴。下方岗位列表会定期更新，若暂未看到匹配职位，也欢迎将履历发送至 talent@company-portal.com。
        </p>
      </div>
      <el-button type="primary" round>投递简历</el-button>
    </section>

    <section class="jobs">
      <el-row :gutter="24">
        <el-col :xs="24" :md="12" v-for="job in jobs" :key="job.id">
          <div class="job-card">
            <div class="job-header">
              <h3>{{ job.title }}</h3>
              <el-tag type="info" size="mini">{{ job.type }}</el-tag>
            </div>
            <p class="meta">{{ job.location }}</p>
            <p>{{ job.summary }}</p>
            <el-button type="text">立即申请</el-button>
          </div>
        </el-col>
      </el-row>
    </section>
  </div>
</template>

<script>
import portalData from '@/mock/portalData'

export default {
  name: 'GroupCareers',
  data () {
    return {
      jobs: portalData.groupProfile.careers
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

.page-hero {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 32px;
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
  line-height: 1.7;
}

.job-card {
  border: 1px solid #f3f4f6;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;
  background: #fdfdfd;
}

.job-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.meta {
  color: #6b7280;
  margin-bottom: 8px;
}

@media (max-width: 768px) {
  .page {
    padding: 24px;
  }
}
</style>

