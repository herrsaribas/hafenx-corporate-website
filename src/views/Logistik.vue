<script setup lang="ts">
import { ref } from 'vue'

const locations = ref([
  {
    country: 'Deutschland',
    city: 'Renningen, Wankelstr. 5',
    icon: 'hub',
    badge: 'Zentrale',
    badgeColor: 'emerald',
    features: [
      'Zentraler PAN-EU Hub',
      'High-Tech Fulfillment Center',
      'Showroom & Integration'
    ]
  },
  {
    country: 'Rumänien',
    city: 'Strategisches Tor Ost-Europa',
    icon: 'east',
    badge: 'Wachstum',
    badgeColor: 'blue',
    features: [
      'Lokale Logistiklösungen',
      'Kosteneffiziente Lagerung',
      'EMAG & Marktplatz-Support'
    ]
  },
  {
    country: 'Großbritannien',
    city: 'Post-Brexit Marktzugang',
    icon: 'door_front',
    badge: 'Gateway',
    badgeColor: 'amber',
    features: [
      'Zollabwicklung Expertise',
      'Direkter UK Marktzugang',
      'Next-Day UK Delivery'
    ]
  }
])

const stats = ref([
  { value: '3', label: 'Strategische Standorte' },
  { value: '1M+', label: 'Versandkapazität' },
  { value: '30+', label: 'Länder Abdeckung' }
])

const techFeatures = ref([
  {
    icon: 'terminal',
    title: 'MYSYS Integration',
    description: 'Nahtlose ERP-Anbindung für alle Lagerprozesse.',
    color: 'emerald'
  },
  {
    icon: 'local_shipping',
    title: 'DHL Partnerschaft',
    description: 'Priorisierter Versand mit weltweiten Standards.',
    color: 'red'
  }
])
</script>

<template>
  <div class="pt-16 overflow-x-hidden">
    <!-- Hero Section -->
    <section class="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-br from-gray-900 via-teal-950 to-gray-900 dark:from-navy/50 dark:via-navy/30 dark:to-navy/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center mb-16">
          <span class="inline-block py-1 px-3 rounded-lg bg-emerald-500/20 text-emerald-300 text-sm font-bold tracking-wider uppercase mb-6 border border-emerald-400/30">
            Strategisches Logistiknetzwerk
          </span>
          <h1 class="text-5xl md:text-6xl font-bold leading-tight mb-6 text-white">
            Unser Logistiknetzwerk: <br/>
            <span class="text-emerald-400">Ihre Brücke nach Europa</span>
          </h1>
          <p class="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Drei strategische Hubs, unendliche Möglichkeiten. Wir verbinden Märkte, optimieren Lieferketten und sicheren Ihren Erfolg durch lokale Expertise in den Schlüsselmärkten Europas.
          </p>
        </div>

        <!-- Map -->
        <div class="relative w-full max-w-5xl mx-auto aspect-[16/9] rounded-3xl overflow-hidden border border-gray-700 bg-gray-900/50 p-4">
          <img
            src="https://images.pexels.com/photos/335393/pexels-photo-335393.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Europa Karte"
            class="absolute inset-0 w-full h-full object-cover opacity-20 grayscale"
          />
          <svg class="absolute inset-0 w-full h-full z-20" viewBox="0 0 800 500">
            <path d="M400,220 Q480,240 580,260" fill="none" stroke="#10b981" stroke-width="2" opacity="0.5"/>
            <path d="M400,220 Q320,180 280,160" fill="none" stroke="#10b981" stroke-width="2" opacity="0.5"/>

            <circle cx="400" cy="220" fill="#10b981" r="12" class="animate-pulse"/>
            <circle cx="400" cy="220" fill="white" r="4"/>

            <circle cx="280" cy="160" fill="#10b981" r="10" opacity="0.8"/>
            <circle cx="280" cy="160" fill="white" r="3"/>

            <circle cx="580" cy="260" fill="#10b981" r="10" opacity="0.8"/>
            <circle cx="580" cy="260" fill="white" r="3"/>

            <text x="375" y="200" fill="white" font-size="14" font-weight="bold">GERMANY</text>
            <text x="250" y="140" fill="white" font-size="14" font-weight="bold">UK</text>
            <text x="560" y="290" fill="white" font-size="14" font-weight="bold">ROMANIA</text>
          </svg>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <div class="relative -mt-16 z-30 max-w-5xl mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-0 bg-white dark:bg-navy rounded-2xl shadow-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-white/10">
        <div
          v-for="(stat, index) in stats"
          :key="index"
          class="px-8 py-10 text-center"
        >
          <div class="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">{{ stat.value }}</div>
          <div class="text-sm font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400">{{ stat.label }}</div>
        </div>
      </div>
    </div>

    <!-- Locations -->
    <section class="py-24 bg-white dark:bg-background-dark">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div
            v-for="(location, index) in locations"
            :key="index"
            class="group bg-gray-50 dark:bg-navy/50 border border-gray-200 dark:border-white/10 rounded-3xl p-8 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
          >
            <div class="flex justify-between items-start mb-12">
              <div :class="['w-16 h-16 rounded-2xl flex items-center justify-center', `bg-${location.badgeColor}-500/10`]">
                <span :class="['material-icons-outlined text-4xl', `text-${location.badgeColor}-600 dark:text-${location.badgeColor}-400`]">
                  {{ location.icon }}
                </span>
              </div>
              <span :class="['px-4 py-1 rounded-lg text-xs font-bold uppercase tracking-widest', `bg-${location.badgeColor}-500/20 text-${location.badgeColor}-600 dark:text-${location.badgeColor}-400`]">
                {{ location.badge }}
              </span>
            </div>

            <h3 class="text-2xl font-bold mb-4 text-navy dark:text-white">{{ location.country }}</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-6 font-medium">{{ location.city }}</p>

            <div class="space-y-4 mb-8">
              <div
                v-for="(feature, idx) in location.features"
                :key="idx"
                class="flex items-center gap-3 text-gray-700 dark:text-gray-300"
              >
                <span :class="['material-icons-outlined text-xl', `text-${location.badgeColor}-600 dark:text-${location.badgeColor}-400`]">check_circle</span>
                <span>{{ feature }}</span>
              </div>
            </div>

            <button class="w-full py-4 rounded-xl border border-gray-300 dark:border-white/20 font-bold hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all">
              Details ansehen
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Technology Section -->
    <section class="py-24 bg-gray-50 dark:bg-navy/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold mb-8 text-navy dark:text-white">
              Integrierte Technologie für <br/>
              <span class="text-emerald-600 dark:text-emerald-400">maximale Effizienz</span>
            </h2>
            <p class="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
              Unser gesamtes Netzwerk wird durch modernste Software gesteuert. Wir setzen auf die MYSYS Software-Lösung, um Echtzeit-Transparenz über alle Standorte hinweg zu gewährleisten.
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div
                v-for="(feature, index) in techFeatures"
                :key="index"
                class="flex items-start gap-4 p-4 bg-white dark:bg-navy/50 rounded-xl border border-gray-200 dark:border-white/10"
              >
                <div :class="['w-12 h-12 rounded-lg flex items-center justify-center shrink-0', `bg-${feature.color}-500/20`]">
                  <span :class="['material-icons-outlined', `text-${feature.color}-600 dark:text-${feature.color}-400`]">
                    {{ feature.icon }}
                  </span>
                </div>
                <div>
                  <h4 class="font-bold mb-1 text-navy dark:text-white">{{ feature.title }}</h4>
                  <p class="text-xs text-gray-600 dark:text-gray-400">{{ feature.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="aspect-square rounded-3xl bg-gray-200 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 p-8 flex items-center justify-center">
              <img
                src="https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Tech Partner"
                class="w-full h-full object-cover rounded-xl grayscale opacity-60"
              />
            </div>
            <div class="aspect-square rounded-3xl bg-gray-200 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 p-8 flex flex-col justify-end">
              <div class="text-3xl font-bold text-navy dark:text-white">99.9%</div>
              <div class="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase">System Uptime</div>
            </div>
            <div class="aspect-square rounded-3xl bg-emerald-500/10 border border-emerald-500/20 p-8 flex flex-col justify-center text-center">
              <span class="material-icons-outlined text-5xl text-emerald-600 dark:text-emerald-400 mb-4">settings_suggest</span>
              <div class="text-sm font-bold text-navy dark:text-white">AI-Optimized Routing</div>
            </div>
            <div class="aspect-square rounded-3xl bg-gray-200 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 overflow-hidden">
              <img
                src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Warehouse"
                class="w-full h-full object-cover opacity-60"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 bg-white dark:bg-background-dark">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="text-3xl md:text-5xl font-bold mb-8 leading-tight text-navy dark:text-white">
          Planen Sie Ihre europäische Expansionsstrategie mit uns?
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-400 mb-12">
          Unsere Logistikexperten beraten Sie gerne zur optimalen Standortwahl und Zollabwicklung für Ihre Produkte.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button class="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-5 rounded-xl font-bold text-lg shadow-lg transition-all hover:scale-105">
            Kostenlose Erstberatung vereinbaren
            <span class="material-icons-outlined">arrow_forward</span>
          </button>
          <button class="inline-flex items-center gap-3 bg-white dark:bg-navy/50 border-2 border-gray-300 dark:border-white/20 text-navy dark:text-white px-10 py-5 rounded-xl font-bold text-lg transition-all hover:bg-gray-50 dark:hover:bg-navy">
            Standorte Download (PDF)
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
