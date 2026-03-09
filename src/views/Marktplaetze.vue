<script setup lang="ts">
import { ref } from 'vue'

const marketplaces = ref([
  {
    icon: 'shopping_cart',
    name: 'Amazon',
    description: 'PPC & SEO Optimierung für maximale Sichtbarkeit und internationale Buy-Box Dominanz.'
  },
  {
    icon: 'sell',
    name: 'eBay',
    description: 'Professionelles Template Design & strategisches Shop-Management für loyale Bestandskunden.'
  },
  {
    icon: 'inventory_2',
    name: 'Kaufland',
    description: 'Effizientes Mass-Listing & Performance Marketing auf Deutschlands schnellstwachsendem Marktplatz.'
  },
  {
    icon: 'diamond',
    name: 'Otto',
    description: 'Wachstum in kuratierten Sortimenten durch exzellente Content-Pflege und Marken-Positionierung.'
  },
  {
    icon: 'flag',
    name: 'Allegro',
    description: 'Ihr strategisches Tor zum osteuropäischen Markt mit lokalisierter Content-Optimierung.'
  },
  {
    icon: 'hub',
    name: 'Bol.com',
    description: 'Dominanz im Benelux-Raum durch nahtlose logistische Integration und Werbe-Strategien.'
  },
  {
    icon: 'euro',
    name: 'Cdiscount',
    description: 'Umsatzsteigerung auf dem französischen Markt durch gezielte Kampagnen und Fulfillment-Optionen.'
  }
])

const features = ref([
  {
    icon: 'dynamic_feed',
    title: 'Automatisierte Listung',
    description: 'Roll-out Ihrer Produkte auf alle Kanäle in Rekordzeit. Intelligente Mappings sorgen für perfekte Datenqualität auf jedem Marktplatz.'
  },
  {
    icon: 'sync',
    title: 'Zentrale Bestandsverwaltung',
    description: 'Bestandssynchronisierung in Echtzeit über alle Plattformen hinweg. Vermeiden Sie Überverkäufe und sichern Sie Ihr Verkäufer-Rating.'
  },
  {
    icon: 'monitoring',
    title: 'Marktplatz-SEO & Ads',
    description: 'Datengetriebenes Performance Marketing. Wir optimieren Ihre Sichtbarkeit basierend auf den spezifischen Algorithmen jeder Plattform.'
  }
])

const hubConnections = ref({
  left: [
    { icon: 'local_mall', label: 'Marketplaces (Amazon, eBay, ...)' },
    { icon: 'shopping_bag', label: 'Shop-Systeme (Shopify, Shopware)' }
  ],
  right: [
    { icon: 'inventory', label: 'ERP & Lagerverwaltung' },
    { icon: 'local_shipping', label: 'Fulfillment & Logistik' }
  ]
})
</script>

<template>
  <div class="pt-16 overflow-x-hidden">
    <!-- Hero Section -->
    <section class="relative overflow-hidden py-16 md:py-24 bg-gradient-to-br from-teal-950 via-cyan-900 to-teal-950">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent -z-10"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="flex flex-col gap-6">
            <h1 class="text-4xl md:text-6xl font-bold leading-tight text-white">
              Grenzenlose Reichweite: Ihre Produkte auf den
              <span class="text-emerald-400">Top-Marktplätzen</span> Europas
            </h1>
            <p class="text-lg text-gray-300 max-w-xl">
              Skalieren Sie Ihr E-Commerce-Business über Grenzen hinweg mit unserer Expertise im Marktplatz-Management. Wir verbinden Technologie mit Strategie.
            </p>
            <div class="flex flex-wrap gap-4 mt-4">
              <button class="flex h-12 items-center justify-center rounded-lg px-8 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base transition-all shadow-lg">
                Jetzt Marktplatz-Check anfordern
              </button>
              <button class="flex h-12 items-center justify-center rounded-lg px-8 border border-white/30 text-white font-bold text-base hover:bg-white/10 transition-all">
                Unsere Leistungen
              </button>
            </div>
          </div>

          <div class="relative">
            <div class="w-full aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-gray-800 flex items-center justify-center">
              <div class="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-blue-500/20"></div>
              <span class="material-icons-outlined text-8xl text-emerald-400/40 relative z-10">language</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trust Bar -->
    <section class="border-y border-gray-200 dark:border-white/5 bg-gray-50 dark:bg-white/5 py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          <p class="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 font-bold w-full text-center mb-4 md:mb-0 md:w-auto">
            Zertifizierter Partner
          </p>
          <div class="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
            <img src="https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/HafenX_Corporate/marketplace_logolar/Agentur-Certified-242x140.png" alt="PlentyONE Certified Partner" class="h-12 w-auto object-contain" />
          </div>
          <div class="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
            <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400 text-3xl">verified</span>
            <span class="font-bold text-xl text-navy dark:text-white">Shopify Partner</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Marketplace Grid -->
    <section class="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-background-dark">
      <div class="max-w-7xl mx-auto">
        <div class="mb-12">
          <h2 class="text-3xl font-bold text-navy dark:text-white mb-4">
            Unsere Expertise auf den Top-Marktplätzen
          </h2>
          <div class="h-1 w-20 bg-emerald-500"></div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <div
            v-for="(marketplace, index) in marketplaces"
            :key="index"
            class="bg-white dark:bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-gray-200 dark:border-white/10 hover:border-emerald-500/50 transition-all group"
          >
            <div class="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <span class="material-icons-outlined">{{ marketplace.icon }}</span>
            </div>
            <h3 class="text-xl font-bold text-navy dark:text-white mb-2">{{ marketplace.name }}</h3>
            <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{{ marketplace.description }}</p>
          </div>

          <div class="border-2 border-dashed border-gray-300 dark:border-white/20 p-6 rounded-xl flex items-center justify-center text-center">
            <div>
              <p class="text-gray-500 dark:text-gray-400 text-sm mb-2 italic">...und viele weitere Marktplätze</p>
              <a href="#" class="text-emerald-600 dark:text-emerald-400 font-bold text-sm hover:underline">
                Gesamte Liste ansehen
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Multi-Channel Strategy -->
    <section class="py-20 bg-gray-50 dark:bg-navy/30 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto text-center">
        <h2 class="text-3xl font-bold text-navy dark:text-white mb-12">
          Zentrales Multi-Channel Management
        </h2>

        <div class="relative max-w-4xl mx-auto py-12 px-4 sm:px-8 border border-gray-200 dark:border-white/5 rounded-3xl bg-white dark:bg-navy/50">
          <div class="grid grid-cols-1 md:grid-cols-3 items-center gap-8 relative">
            <!-- Left Side -->
            <div class="flex flex-col gap-4">
              <div
                v-for="(item, index) in hubConnections.left"
                :key="index"
                class="bg-gray-50 dark:bg-white/5 p-3 rounded-lg flex items-center gap-3 border border-gray-200 dark:border-white/10"
              >
                <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400">{{ item.icon }}</span>
                <span class="text-sm font-medium text-navy dark:text-white">{{ item.label }}</span>
              </div>
            </div>

            <!-- Center Hub -->
            <div class="relative flex flex-col items-center">
              <div class="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full"></div>
              <div class="relative z-10 w-32 h-32 rounded-full bg-emerald-500 flex flex-col items-center justify-center text-white shadow-lg">
                <span class="material-icons-outlined text-4xl mb-1">settings_input_component</span>
                <span class="text-xs font-bold uppercase tracking-tight">HafenX HUB</span>
              </div>
              <div class="mt-6 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                PlentyOne / Shopify Integration
              </div>
            </div>

            <!-- Right Side -->
            <div class="flex flex-col gap-4">
              <div
                v-for="(item, index) in hubConnections.right"
                :key="index"
                class="bg-gray-50 dark:bg-white/5 p-3 rounded-lg flex items-center gap-3 border border-gray-200 dark:border-white/10"
              >
                <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400">{{ item.icon }}</span>
                <span class="text-sm font-medium text-navy dark:text-white">{{ item.label }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Features -->
    <section class="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-background-dark">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(feature, index) in features"
            :key="index"
            class="bg-gray-50 dark:bg-white/5 rounded-xl p-8 border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/[0.07] transition-colors"
          >
            <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400 text-4xl mb-6 block">
              {{ feature.icon }}
            </span>
            <h3 class="text-xl font-bold text-navy dark:text-white mb-4">{{ feature.title }}</h3>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="py-20 bg-emerald-500/10 border-t border-emerald-500/20 px-4 sm:px-6 lg:px-8">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl md:text-5xl font-bold text-navy dark:text-white mb-6">
          Bereit für die europäische Expansion?
        </h2>
        <p class="text-lg text-gray-700 dark:text-gray-300 mb-10">
          Lassen Sie uns gemeinsam prüfen, welches Potenzial Ihre Produkte auf den europäischen Marktplätzen haben. Kostenfrei und unverbindlich.
        </p>
        <button class="inline-flex h-14 items-center justify-center rounded-lg px-12 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-lg transition-transform hover:scale-105 shadow-lg">
          Jetzt Marktplatz-Check anfordern
        </button>
        <p class="mt-6 text-sm text-gray-500 dark:text-gray-400">
          Erhalten Sie eine fundierte Analyse Ihrer Top-Chancen innerhalb von 48 Stunden.
        </p>
      </div>
    </section>
  </div>
</template>
