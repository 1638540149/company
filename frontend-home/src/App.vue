<template>
  <div id="app" class="portal-layout">
    <header class="site-header">
      <div class="topbar">
        <span>{{ $t('common.hotline') }}：400-880-0101</span>
        <div class="topbar-actions">
          <el-dropdown trigger="click" class="theme-dropdown" @command="changeTheme">
            <span class="el-dropdown-link">
              <i class="el-icon-magic-stick" />
              <span>{{ currentThemeLabel }}</span>
              <i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item v-for="theme in themes" :key="theme.value" :command="theme.value">
                {{ theme.label }}
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
          <el-dropdown trigger="click" class="language-dropdown" @command="switchLocale">
            <span class="el-dropdown-link">
              <span class="lang-flag" :class="currentLanguage.flag"></span>
              <span>{{ currentLanguage.label }}</span>
              <i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item v-for="lang in languages" :key="lang.value" :command="lang.value">
                <span class="lang-option">
                  <span class="lang-flag" :class="lang.flag"></span>
                  <span>{{ lang.label }}</span>
                </span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
      </div>
      <div class="nav-wrapper">
        <div class="logo" role="button" tabindex="0" @click="navigateHome" @keyup.enter="navigateHome">
          <img class="logo-mark" src="@/assets/logo.png" alt="Portal Logo">
          <span class="logo-text">企业门户 · Portal</span>
        </div>
        <el-menu class="main-menu" mode="horizontal" :default-active="activeMenu" text-color="var(--text-primary)" :active-text-color="accentColor" @select="handleMenuSelect">
          <el-menu-item index="home">{{ $t('nav.home') }}</el-menu-item>
          <el-submenu index="group" popper-class="nav-submenu">
            <template slot="title">{{ $t('nav.services') }}</template>
            <el-menu-item index="group-about">{{ $t('nav.about') }}</el-menu-item>
            <el-menu-item index="group-clients">{{ $t('nav.clients') }}</el-menu-item>
            <el-menu-item index="group-career">{{ $t('nav.career') }}</el-menu-item>
          </el-submenu>
          <el-menu-item index="brands">{{ $t('nav.partners') }}</el-menu-item>
          <el-submenu index="flooring" popper-class="nav-submenu">
            <template slot="title">{{ $t('nav.products') }}</template>
            <el-menu-item v-for="item in productTypeOptions" :key="item.value" :index="`floor-${item.value}`">
              {{ item.label }}
            </el-menu-item>
          </el-submenu>
          <el-menu-item index="solutions">{{ $t('nav.solution') }}</el-menu-item>
          <el-submenu index="projects" popper-class="nav-submenu">
            <template slot="title">{{ $t('nav.projects') }}</template>
            <el-menu-item v-for="item in projectTypeOptions" :key="item.value" :index="`project-${item.value}`">
              {{ item.label }}
            </el-menu-item>
          </el-submenu>
          <el-menu-item index="news">{{ $t('nav.news') }}</el-menu-item>
          <el-menu-item index="media">{{ $t('nav.media') }}</el-menu-item>
          <el-menu-item index="contact">{{ $t('nav.contact') }}</el-menu-item>
        </el-menu>
      </div>
    </header>

    <main class="site-main">
      <section v-if="isHome" class="hero-carousel">
        <el-carousel height="360px" indicator-position="outside" :interval="5000" arrow="always">
          <el-carousel-item v-for="slide in localizedHeroSlides" :key="slide.id">
            <div class="hero-slide" :style="heroBackgroundStyle(slide.cover)">
              <div class="hero-text">
                <p class="eyebrow">{{ slide.eyebrow }}</p>
                <h1>{{ slide.title }}</h1>
                <p>{{ slide.description }}</p>
                <el-button type="primary" round @click="handleHeroCta(slide)">{{ slide.ctaText }}</el-button>
              </div>
            </div>
          </el-carousel-item>
        </el-carousel>
      </section>
      <section class="content-wrapper" :class="{ 'no-hero': !isHome }">
        <router-view />
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-block">
          <h3>{{ $t('footer.offices') }}</h3>
          <p>{{ $t('footer.addressSH') }}</p>
          <p>{{ $t('footer.addressSZ') }}</p>
        </div>
        <div class="footer-block">
          <h3>{{ $t('footer.contact') }}</h3>
          <p>{{ $t('common.contactPhone') }}：400-880-0101</p>
          <p>WeCom：portal_service</p>
          <p>{{ $t('common.contactEmail') }}：contact@company-portal.com</p>
        </div>
        <div class="footer-block">
          <h3>{{ $t('common.followUs') }}</h3>
          <p>LinkedIn · Weibo · Video Channel</p>
          <p>{{ $t('footer.copyright') }}</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import { setLocale } from './i18n'
import portalData from './mock/portalData'

const THEME_STORAGE_KEY = 'portal-theme'

export default {
  name: 'App',
  data () {
    return {
      activeMenu: 'home',
      themes: [
        { label: 'Modern', value: 'modern', accent: '#2563eb' },
        { label: 'Classic', value: 'classic', accent: '#ba8b32' }
      ],
      currentTheme: window.localStorage.getItem(THEME_STORAGE_KEY) || 'modern',
      languages: [
        { label: '简体中文', value: 'zh-CN', flag: 'lang-flag-cn' },
        { label: '繁體中文', value: 'zh-TW', flag: 'lang-flag-tw' },
        { label: 'English', value: 'en', flag: 'lang-flag-en' }
      ],
      productTypeKeys: ['seamless', 'engineered', 'vinyl', 'tatami', 'spc', 'rug'],
      projectTypeKeys: ['residential', 'restaurant', 'commercial', 'medical', 'retail'],
      heroSlides: portalData.heroSlides
    }
  },
  computed: {
    currentLanguage () {
      const locale = this.$i18n.locale
      return this.languages.find(lang => lang.value === locale) || this.languages[0]
    },
    currentThemeLabel () {
      const found = this.themes.find(theme => theme.value === this.currentTheme)
      return found ? found.label : 'Modern'
    },
    accentColor () {
      const found = this.themes.find(theme => theme.value === this.currentTheme)
      return found ? found.accent : '#2563eb'
    },
    productTypeOptions () {
      const locale = this.$i18n.locale
      const localeMessages = this.$i18n.messages[locale] || {}
      const productTypes = localeMessages.productTypes || {}
      return this.productTypeKeys.map(value => ({
        value,
        label: productTypes[value] || value
      }))
    },
    projectTypeOptions () {
      const locale = this.$i18n.locale
      const localeMessages = this.$i18n.messages[locale] || {}
      const projectTypes = localeMessages.projectTypes || {}
      return this.projectTypeKeys.map(value => ({
        value,
        label: projectTypes[value] || value
      }))
    },
    menuRouteMap () {
      return {
        home: { name: 'Home' },
        brands: { name: 'Partners' },
        solutions: { name: 'Solutions' },
        news: { name: 'News' },
        media: { name: 'Media' },
        contact: { name: 'Contact' },
        'group-about': { name: 'GroupAbout' },
        'group-clients': { name: 'GroupClients' },
        'group-career': { name: 'GroupCareers' },
        projects: { name: 'Projects' }
      }
    },
    isHome () {
      return this.$route.name === 'Home'
    },
    localizedHeroSlides () {
      const locale = this.$i18n.locale
      return this.heroSlides.map(slide => {
        const fallback = 'zh-CN'
        const getField = (field, fallbackValue = '') => {
          if (!field) return fallbackValue
          if (typeof field === 'string') return field
          return field[locale] || field[fallback] || fallbackValue
        }
        return {
          ...slide,
          eyebrow: getField(slide.eyebrow, this.$t('hero.eyebrow')),
          title: getField(slide.title, this.$t('hero.title')),
          description: getField(slide.description, this.$t('hero.desc')),
          ctaText: getField(slide.ctaText, this.$t('hero.cta'))
        }
      })
    }
  },
  methods: {
    handleMenuSelect (key) {
      if (key.startsWith('floor-')) {
        this.activeMenu = 'flooring'
        const focus = key.replace('floor-', '')
        this.$router.push({ name: 'Products', query: { focus } }).catch(() => {})
        return
      }
      if (key.startsWith('project-')) {
        this.activeMenu = 'projects'
        const focus = key.replace('project-', '')
        this.$router.push({ name: 'Projects', query: { focus } }).catch(() => {})
        return
      }
      this.activeMenu = key
      const target = this.menuRouteMap[key]
      if (target) {
        this.$router.push(target).catch(() => {})
      }
    },
    switchLocale (locale) {
      if (locale === this.$i18n.locale) return
      setLocale(locale)
    },
    changeTheme (theme) {
      if (theme === this.currentTheme) return
      this.currentTheme = theme
      this.applyTheme(theme)
    },
    applyTheme (theme) {
      const root = document.documentElement
      this.themes.forEach(item => root.classList.remove(`theme-${item.value}`))
      root.classList.add(`theme-${theme}`)
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    },
    syncActiveMenu () {
      const currentName = this.$route.name
      const mapping = {
        Home: 'home',
        GroupAbout: 'group-about',
        GroupClients: 'group-clients',
        GroupCareers: 'group-career',
        Partners: 'brands',
        Products: 'flooring',
        Solutions: 'solutions',
        Projects: 'projects',
        News: 'news',
        Media: 'media',
        Contact: 'contact'
      }
      this.activeMenu = mapping[currentName] || 'home'
    },
    navigateHome () {
      this.$router.push({ name: 'Home' }).catch(() => {})
    },
    handleHeroCta (slide) {
      if (slide.ctaLink && slide.ctaLink.startsWith('#')) {
        const target = slide.ctaLink.replace('#', '')
        if (target === 'contact') {
          this.$router.push({ name: 'Contact' }).catch(() => {})
        } else if (target === 'solutions') {
          this.$router.push({ name: 'Solutions' }).catch(() => {})
        }
        return
      }
      if (slide.ctaLink) {
        window.open(slide.ctaLink, '_blank')
      }
    },
    heroBackgroundStyle (cover) {
      return {
        backgroundImage: `linear-gradient(120deg, var(--hero-overlay-1), var(--hero-overlay-2)), url(${cover})`
      }
    }
  },
  watch: {
    $route () {
      this.syncActiveMenu()
    }
  },
  mounted () {
    this.applyTheme(this.currentTheme)
    this.syncActiveMenu()
  }
}
</script>

<style scoped>
.portal-layout {
  font-family: 'Inter', 'PingFang SC', 'Source Han Sans', 'Microsoft YaHei', Arial, sans-serif;
  color: var(--text-primary);
  background-color: var(--color-bg);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.site-header {
  background-color: var(--surface-header);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 48px;
  font-size: 13px;
  background-color: var(--topbar-bg);
  color: var(--topbar-text);
}

.topbar-actions {
  display: flex;
  gap: 16px;
}

.language-dropdown,
.theme-dropdown {
  color: inherit;
}

.el-dropdown-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: inherit;
  cursor: pointer;
}

.lang-option {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.lang-flag {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
  background-color: #bbb;
}

.lang-flag-cn {
  background: linear-gradient(90deg, #de2910 0%, #ffcf00 100%);
}

.lang-flag-tw {
  background: linear-gradient(90deg, #000095, #fe0000, #ffffff);
}

.lang-flag-en {
  background: linear-gradient(90deg, #012169, #ffffff, #c8102e);
}

.nav-wrapper {
  display: flex;
  align-items: center;
  padding: 12px 48px;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 20px;
  font-weight: 600;
  margin-right: 32px;
  cursor: pointer;
  color: var(--text-primary);
}

.logo-mark {
  width: 36px;
  height: 36px;
}

.logo-text {
  white-space: nowrap;
}

.main-menu {
  flex: 1;
  border-bottom: none !important;
}

.main-menu ::v-deep .el-menu-item,
.main-menu ::v-deep .el-submenu__title {
  padding: 0 22px !important;
  height: 56px !important;
  line-height: 56px !important;
  font-size: 15px;
}

.main-menu ::v-deep .el-menu-item:hover,
.main-menu ::v-deep .el-submenu__title:hover {
  background-color: rgba(37, 99, 235, 0.08) !important;
}

.nav-submenu {
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
  border-radius: 12px;
  background: #0f0f0f;
  padding: 8px 0;
}

.nav-submenu .el-menu-item {
  color: #f5f5f5;
  background: transparent;
  padding: 10px 24px !important;
  height: auto;
  line-height: 1.5;
}

.nav-submenu .el-menu-item:hover {
  background: rgba(255, 255, 255, 0.15);
}

.nav-submenu .el-menu-item:not(.is-disabled) {
  background-color: transparent !important;
}

.site-main {
  flex: 1;
}

.hero-carousel {
  padding: 24px 48px 0;
}

.hero-slide {
  width: 100%;
  height: 360px;
  border-radius: 16px;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  padding: 40px;
}

.hero-text {
  max-width: 520px;
  color: #ffffff;
}

.hero-text .eyebrow {
  letter-spacing: 2px;
  text-transform: uppercase;
  font-size: 13px;
  margin-bottom: 12px;
}

.hero-text h1 {
  font-size: 40px;
  margin: 0 0 16px;
}

.hero-text p {
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 24px;
}

.content-wrapper {
  padding: 48px;
}

.content-wrapper.no-hero {
  padding-top: 32px;
}

.site-footer {
  background-color: var(--footer-bg);
  color: #f4f4f4;
  padding: 48px;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
}

.footer-block h3 {
  margin-bottom: 12px;
  font-size: 16px;
  color: #ffffff;
}

.footer-block p {
  margin: 4px 0;
  color: #cccccc;
  font-size: 14px;
}

@media (max-width: 768px) {
  .topbar,
  .nav-wrapper,
  .hero-carousel,
  .content-wrapper,
  .site-footer {
    padding: 16px 20px;
  }

  .nav-wrapper {
    flex-direction: column;
    align-items: flex-start;
  }

  .logo {
    margin-bottom: 12px;
  }

  .hero-text h1 {
    font-size: 28px;
  }
}
</style>
