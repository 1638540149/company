<template>
  <div class="home-portal">
    <section class="section intro">
      <h2>{{ $t('home.introTitle') }}</h2>
      <p>
        {{ $t('home.introDesc') }}
      </p>
    </section>
    <section class="section services">
      <h2>{{ $t('home.servicesTitle') }}</h2>
      <ul>
        <li v-for="item in servicesList" :key="item">{{ item }}</li>
      </ul>
    </section>
    <section class="section roadmap">
      <h2>{{ $t('home.roadmapTitle') }}</h2>
      <p>{{ $t('home.roadmapDesc') }}</p>
    </section>
  </div>
</template>

<script>
export default {
  name: 'HomePortal',
  computed: {
    servicesList () {
      const locale = this.$i18n.locale
      const localeMessages = this.$i18n.messages[locale] || {}
      const home = localeMessages.home || {}
      const list = home.services
      return Array.isArray(list) ? list : []
    }
  }
}
</script>

<style scoped>
.home-portal {
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
  padding: 40px;
}

.section + .section {
  margin-top: 32px;
  border-top: 1px solid #f0f0f0;
  padding-top: 32px;
}

h2 {
  font-size: 22px;
  margin-bottom: 16px;
}

p,
li {
  color: #4a4a4a;
  line-height: 1.7;
}

ul {
  padding-left: 20px;
}

@media (max-width: 768px) {
  .home-portal {
    padding: 24px;
  }
}
</style>

