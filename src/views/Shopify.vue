<script setup lang="ts">
import { ref } from 'vue'

const services = ref([
  {
    icon: 'palette',
    title: 'Custom Theme Design',
    description: 'Einzigartige Markenerlebnisse ohne Kompromisse bei der Performance.'
  },
  {
    icon: 'extension',
    title: 'App Integration',
    description: 'Optimale Anbindung von Marketing-, ERP- und CRM-Tools.'
  },
  {
    icon: 'javascript',
    title: 'Headless Commerce',
    description: 'Maximale Flexibilität für zukunftssichere Frontend-Architekturen.'
  }
])

const infrastructure = ref([
  {
    icon: 'shopping_cart',
    title: 'Shopify Experten',
    description: 'Professionelles Store-Setup und nahtlose Migrationen von Legacy-Systemen auf Shopify Plus.',
    features: ['Plus Migration', 'Checkout Optimization']
  },
  {
    icon: 'sync_alt',
    title: 'PlentyOne Integration',
    description: 'Nahtlose Verbindung zwischen Ihrem Shopify-Store und Ihrer logistischen Abwicklung.',
    features: ['Real-time Inventory', 'Multi-Channel Ops']
  },
  {
    icon: 'smart_toy',
    title: 'Automatisierte Workflows',
    description: 'Minimierung manueller Fehler durch KI-gestützte Prozesse und intelligente Automation.',
    features: ['AI Logistics Routing', 'Auto-Fulfillment']
  }
])

const benefits = ref([
  {
    icon: 'security',
    title: 'Safe Harbor',
    description: 'Maximale technische Zuverlässigkeit und höchste Sicherheitsstandards für Ihre Kundendaten.'
  },
  {
    icon: 'trending_up',
    title: 'Unlimited Scalability',
    description: 'Vom ersten Paket bis zur globalen Expansion – unsere Infrastruktur wächst mit Ihnen.'
  },
  {
    icon: 'analytics',
    title: 'Data-Driven',
    description: 'Nutzen Sie Business Intelligence, um Trends zu erkennen bevor sie entstehen.'
  },
  {
    icon: 'support_agent',
    title: 'Consultancy Feel',
    description: 'Wir sind kein Dienstleister, sondern Ihr strategischer Partner auf Augenhöhe.'
  }
])

const formData = ref({
  url: '',
  orders: '',
  challenge: '',
  email: ''
})
</script>

<template>
  <div class="pt-16 overflow-x-hidden">
    <!-- Hero Section -->
    <section class="relative min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-br from-teal-950 via-cyan-900 to-teal-950">
      <div class="absolute inset-0 z-0 opacity-30">
        <img
          src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="E-Commerce"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-teal-950/90 via-teal-950/70 to-transparent"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <div class="max-w-3xl">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/30 mb-8">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span class="text-emerald-300 font-bold text-xs uppercase tracking-widest">Offizieller Shopify Partner</span>
          </div>

          <h1 class="text-5xl md:text-7xl font-bold leading-tight mb-6 text-white">
            E-Commerce Infrastruktur: <br/>
            <span class="text-emerald-400">Skalierbar & Sicher</span>
          </h1>

          <p class="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
            Vom Shopify-Store bis zum globalen Fulfillment - Wir bauen Ihr digitales Fundament für unbegrenztes Wachstum.
          </p>

          <div class="flex flex-col sm:flex-row gap-4">
            <a href="#analyse" class="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg">
              Kostenlose Shop-Analyse anfordern
              <span class="material-icons-outlined">arrow_forward</span>
            </a>
            <button class="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all">
              Unsere Lösungen
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Partners Section -->
    <section class="py-12 border-y border-gray-200 dark:border-white/10 bg-white dark:bg-navy/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-center text-gray-500 dark:text-gray-400 font-bold uppercase tracking-[0.2em] text-xs mb-8">
          Trusted by Global Tech Ecosystems
        </p>
        <div class="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70">
          <div class="text-2xl font-bold text-navy dark:text-white">Shopify</div>
          <img src="https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/HafenX_Corporate/marketplace_logolar/Agentur-Certified-242x140.png" alt="PlentyONE Certified Partner" class="h-10 w-auto object-contain" />
          <div class="text-2xl font-bold text-navy dark:text-white">STRIPE</div>
          <div class="text-2xl font-bold text-navy dark:text-white">DHL</div>
        </div>
      </div>
    </section>

    <!-- Expertise Section -->
    <section class="py-24 bg-white dark:bg-background-dark">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 class="text-4xl font-bold mb-6 leading-tight text-navy dark:text-white">
              Ihr Wachstum, <br/>
              <span class="text-emerald-600 dark:text-emerald-400">unsere Expertise.</span>
            </h2>
            <p class="text-gray-600 dark:text-gray-400 text-lg mb-10 leading-relaxed">
              Als zertifizierte Shopify Partner begleiten wir Brands beim Aufbau technologisch führender E-Commerce Plattformen. Wir denken über den Checkout hinaus.
            </p>

            <div class="space-y-6">
              <div
                v-for="(service, index) in services"
                :key="index"
                class="flex gap-4 p-6 bg-gray-50 dark:bg-navy/50 border border-gray-200 dark:border-white/10 rounded-2xl hover:border-emerald-500/50 transition-all"
              >
                <div class="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center shrink-0">
                  <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400">
                    {{ service.icon }}
                  </span>
                </div>
                <div>
                  <h4 class="font-bold text-xl mb-1 text-navy dark:text-white">{{ service.title }}</h4>
                  <p class="text-gray-600 dark:text-gray-400">{{ service.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="relative">
            <div class="absolute -inset-4 bg-emerald-500/20 rounded-3xl blur-2xl"></div>
            <img
              src="https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="E-Commerce Tech Stack"
              class="relative rounded-3xl border border-gray-200 dark:border-white/10 shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 360 Infrastructure -->
    <section class="py-24 bg-gray-50 dark:bg-navy/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-bold mb-4 text-navy dark:text-white">360° Infrastruktur</h2>
          <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Vollständige Kontrolle über Ihre gesamte E-Commerce-Wertschöpfungskette.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(item, index) in infrastructure"
            :key="index"
            class="p-8 bg-white dark:bg-navy/50 rounded-3xl border border-gray-200 dark:border-white/10 hover:-translate-y-2 transition-all duration-300"
          >
            <div class="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-6">
              <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400 text-3xl">
                {{ item.icon }}
              </span>
            </div>
            <h3 class="text-2xl font-bold mb-4 text-navy dark:text-white">{{ item.title }}</h3>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{{ item.description }}</p>
            <ul class="space-y-3">
              <li
                v-for="(feature, idx) in item.features"
                :key="idx"
                class="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
              >
                <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400 text-sm">check</span>
                {{ feature }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Why HafenX -->
    <section class="py-24 bg-white dark:bg-background-dark">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div class="text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest text-sm mb-4">
              Warum HafenX?
            </div>
            <h2 class="text-4xl font-bold mb-8 text-navy dark:text-white">
              Ein Hafen für Ihr Business. <br/>
              Ein <span class="text-emerald-600 dark:text-emerald-400">X</span> für Skalierung.
            </h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div v-for="(benefit, index) in benefits" :key="index">
                <h4 class="text-xl font-bold mb-2 flex items-center gap-2 text-navy dark:text-white">
                  <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400">
                    {{ benefit.icon }}
                  </span>
                  {{ benefit.title }}
                </h4>
                <p class="text-gray-600 dark:text-gray-400 text-sm">{{ benefit.description }}</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="aspect-square bg-gray-100 dark:bg-navy/50 rounded-3xl flex flex-col items-center justify-center p-8 border border-gray-200 dark:border-white/10">
              <span class="text-5xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">99.9%</span>
              <span class="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400">Uptime</span>
            </div>
            <div class="aspect-square bg-emerald-500 rounded-3xl flex flex-col items-center justify-center p-8 text-white">
              <span class="material-icons-outlined text-5xl mb-2">speed</span>
              <span class="text-xs font-bold uppercase tracking-widest">High Speed</span>
            </div>
            <div class="aspect-square bg-gray-100 dark:bg-navy/50 rounded-3xl flex flex-col items-center justify-center p-8 border border-gray-200 dark:border-white/10">
              <span class="material-icons-outlined text-5xl text-emerald-600 dark:text-emerald-400 mb-2">hub</span>
              <span class="text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400 text-center">Global Network</span>
            </div>
            <div class="aspect-square bg-gray-200 dark:bg-gray-800 rounded-3xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Tech Hub"
                class="w-full h-full object-cover opacity-60"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form -->
    <section class="py-24 bg-gray-50 dark:bg-navy/30" id="analyse">
      <div class="max-w-4xl mx-auto px-4">
        <div class="bg-white dark:bg-navy/50 border border-gray-200 dark:border-white/10 rounded-3xl p-8 md:p-16 shadow-2xl">
          <div class="text-center mb-12">
            <h2 class="text-3xl md:text-5xl font-bold mb-4 text-navy dark:text-white">
              Kostenlose Shop-Analyse
            </h2>
            <p class="text-gray-600 dark:text-gray-400 text-lg">
              Erhalten Sie einen detaillierten Checkup Ihrer technischen Infrastruktur und Potential-Analyse.
            </p>
          </div>

          <form class="space-y-6" @submit.prevent>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Aktuelle URL</label>
                <input
                  v-model="formData.url"
                  type="url"
                  placeholder="https://ihr-shop.de"
                  class="w-full bg-gray-50 dark:bg-navy/50 border border-gray-300 dark:border-white/10 rounded-xl px-5 py-4 focus:border-emerald-500 focus:ring-emerald-500 text-navy dark:text-white"
                />
              </div>
              <div>
                <label class="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Monatliche Bestellungen</label>
                <select
                  v-model="formData.orders"
                  class="w-full bg-gray-50 dark:bg-navy/50 border border-gray-300 dark:border-white/10 rounded-xl px-5 py-4 focus:border-emerald-500 focus:ring-emerald-500 text-navy dark:text-white"
                >
                  <option value="">Auswählen</option>
                  <option>0 - 500</option>
                  <option>500 - 2.500</option>
                  <option>2.500 - 10.000</option>
                  <option>10.000+</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                Größte technische Herausforderung
              </label>
              <textarea
                v-model="formData.challenge"
                rows="4"
                placeholder="Z.B. Performance-Probleme, fehlende ERP-Anbindung, Internationalisierung..."
                class="w-full bg-gray-50 dark:bg-navy/50 border border-gray-300 dark:border-white/10 rounded-xl px-5 py-4 focus:border-emerald-500 focus:ring-emerald-500 text-navy dark:text-white"
              ></textarea>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">E-Mail Adresse</label>
                <input
                  v-model="formData.email"
                  type="email"
                  placeholder="name@firma.de"
                  class="w-full bg-gray-50 dark:bg-navy/50 border border-gray-300 dark:border-white/10 rounded-xl px-5 py-4 focus:border-emerald-500 focus:ring-emerald-500 text-navy dark:text-white"
                />
              </div>
              <div class="flex items-end">
                <button
                  type="submit"
                  class="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg"
                >
                  Analyse anfordern
                </button>
              </div>
            </div>

            <p class="text-center text-xs text-gray-500 dark:text-gray-400 mt-6">
              Mit dem Absenden erklären Sie sich mit unserer Datenschutzerklärung einverstanden.
            </p>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>
