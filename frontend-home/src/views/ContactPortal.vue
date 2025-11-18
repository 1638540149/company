<template>
  <div class="page contact-portal">
    <section class="page-hero">
      <p class="eyebrow">{{ $t('nav.contact') }}</p>
      <h1>联系我们</h1>
      <p class="intro">
        提供热线、邮箱、企业微信与 WhatsApp 等多渠道入口。表单提交后，我们会在 1 个工作日内与您联系。
      </p>
    </section>

    <section class="office-grid">
      <div class="office-card" v-for="office in offices" :key="office.city">
        <h3>{{ office.city }}</h3>
        <p>{{ office.address }}</p>
        <p>{{ office.phone }}</p>
        <p>{{ office.email }}</p>
      </div>
      <div class="office-card channels">
        <h3>渠道</h3>
        <p>Hotline：{{ channels.hotline }}</p>
        <p>Email：{{ channels.email }}</p>
        <p>WeCom：{{ channels.wecom }}</p>
        <p>WhatsApp：{{ channels.whatsapp }}</p>
      </div>
    </section>

    <section class="contact-form">
      <h2>提交需求</h2>
      <el-form :model="form" :rules="rules" ref="contactForm" label-position="top">
        <el-row :gutter="16">
          <el-col :xs="24" :md="12" v-for="field in formFields" :key="field.key">
            <el-form-item :label="field.label" :prop="field.key">
              <el-input
                v-model="form[field.key]"
                :type="field.type === 'textarea' ? 'textarea' : field.type"
                :rows="field.type === 'textarea' ? 4 : 1">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-button type="primary" @click="handleSubmit">提交</el-button>
      </el-form>
    </section>
  </div>
</template>

<script>
import portalData from '@/mock/portalData'

export default {
  name: 'ContactPortal',
  data () {
    const form = {}
    portalData.contact.formFields.forEach(field => {
      form[field.key] = ''
    })
    return {
      offices: portalData.contact.offices,
      channels: portalData.contact.channels,
      formFields: portalData.contact.formFields,
      form,
      rules: portalData.contact.formFields.reduce((acc, field) => {
        if (field.required) {
          acc[field.key] = [{ required: true, message: '必填项', trigger: 'blur' }]
        }
        return acc
      }, {})
    }
  },
  methods: {
    handleSubmit () {
      this.$refs.contactForm.validate(valid => {
        if (valid) {
          this.$message.success('提交成功，稍后将与您联系。')
        }
      })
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

.office-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin: 24px 0;
}

.office-card {
  border: 1px solid #f3f4f6;
  border-radius: 12px;
  padding: 16px;
  background: #fdfdfd;
}

.channels {
  background: #111827;
  color: #f9fafb;
}

.contact-form {
  margin-top: 32px;
}

@media (max-width: 768px) {
  .page {
    padding: 24px;
  }
}
</style>

