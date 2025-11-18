import Vue from 'vue'
import VueI18n from 'vue-i18n'
import messages from './messages'

Vue.use(VueI18n)

const STORAGE_KEY = 'locale'
const defaultLocale = window.localStorage.getItem(STORAGE_KEY) || 'zh-CN'

const i18n = new VueI18n({
  locale: defaultLocale,
  fallbackLocale: 'en',
  messages
})

export const setLocale = locale => {
  i18n.locale = locale
  window.localStorage.setItem(STORAGE_KEY, locale)
}

export default i18n

