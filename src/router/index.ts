import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Leistungen from '../views/Leistungen.vue'
import Shopify from '../views/Shopify.vue'
import Marktplaetze from '../views/Marktplaetze.vue'
import Amazon from '../views/Amazon.vue'
import Logistik from '../views/Logistik.vue'
import UeberUns from '../views/UeberUns.vue'
import WerWirSind from '../views/WerWirSind.vue'
import Kontakt from '../views/Kontakt.vue'
import Impressum from '../views/Impressum.vue'
import Datenschutz from '../views/Datenschutz.vue'
import AGB from '../views/AGB.vue'
import Markalar from '../views/Markalar.vue'
import NordicSchiller from '../views/NordicSchiller.vue'
import Smartfarben from '../views/Smartfarben.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/leistungen',
      name: 'leistungen',
      component: Leistungen
    },
    {
      path: '/shopify',
      name: 'shopify',
      component: Shopify
    },
    {
      path: '/marktplaetze',
      name: 'marktplaetze',
      component: Marktplaetze
    },
    {
      path: '/marktplaetze/amazon',
      name: 'amazon',
      component: Amazon
    },
    {
      path: '/logistik',
      name: 'logistik',
      component: Logistik
    },
    {
      path: '/ueber-uns',
      name: 'ueber-uns',
      component: UeberUns
    },
    {
      path: '/wer-wir-sind',
      name: 'wer-wir-sind',
      component: WerWirSind
    },
    {
      path: '/kontakt',
      name: 'kontakt',
      component: Kontakt
    },
    {
      path: '/impressum',
      name: 'impressum',
      component: Impressum
    },
    {
      path: '/datenschutz',
      name: 'datenschutz',
      component: Datenschutz
    },
    {
      path: '/agb',
      name: 'agb',
      component: AGB
    },
    {
      path: '/markalar',
      name: 'markalar',
      component: Markalar
    },
    {
      path: '/markalar/nordic-schiller',
      name: 'nordic-schiller',
      component: NordicSchiller
    },
    {
      path: '/markalar/smartfarben',
      name: 'smartfarben',
      component: Smartfarben
    }
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  }
})

export default router
