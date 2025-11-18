import Vue from 'vue'
import Router from 'vue-router'
import HomePortal from '@/views/HomePortal'
import GroupAbout from '@/views/GroupAbout'
import GroupClients from '@/views/GroupClients'
import GroupCareers from '@/views/GroupCareers'
import PartnerShowcase from '@/views/PartnerShowcase'
import ProductCatalog from '@/views/ProductCatalog'
import SolutionsHub from '@/views/SolutionsHub'
import ProjectCases from '@/views/ProjectCases'
import NewsInsights from '@/views/NewsInsights'
import MediaCenter from '@/views/MediaCenter'
import ContactPortal from '@/views/ContactPortal'

Vue.use(Router)

export default new Router({
  routes: [
    { path: '/', name: 'Home', component: HomePortal },
    { path: '/group/about', name: 'GroupAbout', component: GroupAbout },
    { path: '/group/clients', name: 'GroupClients', component: GroupClients },
    { path: '/group/careers', name: 'GroupCareers', component: GroupCareers },
    { path: '/partners', name: 'Partners', component: PartnerShowcase },
    { path: '/products', name: 'Products', component: ProductCatalog },
    { path: '/solutions', name: 'Solutions', component: SolutionsHub },
    { path: '/projects', name: 'Projects', component: ProjectCases },
    { path: '/news', name: 'News', component: NewsInsights },
    { path: '/media', name: 'Media', component: MediaCenter },
    { path: '/contact', name: 'Contact', component: ContactPortal }
  ],
  scrollBehavior () {
    return { x: 0, y: 0 }
  }
})
