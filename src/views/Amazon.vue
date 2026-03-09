<script setup lang="ts">
import { ref } from 'vue'

const painPoints = ref([
  {
    icon: 'warning',
    color: 'red',
    title: 'Umsatzsteuer-Chaos',
    description: 'Wir lösen Ihre PAN-EU VAT-Compliance Probleme und sorgen für rechtssichere Verkäufe in ganz Europa.'
  },
  {
    icon: 'inventory_2',
    color: 'orange',
    title: 'FBA Lagerlimits',
    description: 'Keine Angst vor Lagerbeschränkungen. Nutzen Sie unsere flexiblen Kapazitäten in DE & UK Hubs.'
  },
  {
    icon: 'assignment_return',
    color: 'blue',
    title: 'Hohe Retourenquoten',
    description: 'Effizientes Retourenmanagement und Wiederaufbereitung für maximalen Profit und Nachhaltigkeit.'
  }
])

const solutions = ref([
  {
    icon: 'public',
    title: 'PAN-EU & FBA Inbound',
    description: 'Nahtlose Logistik über unsere Drehkreuze in Deutschland und Großbritannien. Wir übernehmen die Abwicklung bis zum FBA-Lager.',
    image: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: 'hub',
    title: 'Multichannel Integration',
    description: 'Zentrale Synchronisation von Amazon, eBay und Kaufland via PlentyOne. Alle Kanäle im Blick, ein System für alles.',
    image: 'https://images.pexels.com/photos/159888/pexels-photo-159888.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: 'query_stats',
    title: 'KI-gestütztes Pricing',
    description: 'Dynamische Preisanpassungen basierend auf Echtzeit-Marktdaten für maximalen ROI und dauerhaften Wettbewerbsvorteil.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
])

const steps = ref([
  { number: '01', title: 'Analyse', description: 'Potenzialcheck und IST-Analyse Ihres Portfolios.' },
  { number: '02', title: 'Integration', description: 'Anbindung Ihrer Kanäle an unsere High-End Software.' },
  { number: '03', title: 'Logistik', description: 'Operativer Start und Rollout der PAN-EU Strategie.' },
  { number: '04', title: 'Wachstum', description: 'Skalierung und fortlaufende KI-Optimierung.' }
])
</script>

<template>
  <div class="pt-16 overflow-x-hidden">
    <!-- Hero Section -->
    <section class="py-12 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-950 via-cyan-900 to-teal-950">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div class="flex flex-col gap-8">
            <div class="flex flex-col gap-4">
              <span class="text-emerald-400 font-bold tracking-widest text-xs uppercase">
                Maximale Effizienz für Seller
              </span>
              <h1 class="text-white text-4xl md:text-6xl font-bold leading-tight">
                Skalieren Sie Ihr Amazon-Business mit HafenX
              </h1>
              <p class="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl">
                Maximieren Sie Ihr PAN-EU Wachstum und gewinnen Sie operative Freiheit durch automatisierte Marktplatz-Logistik und KI-gestützte Strategien.
              </p>
            </div>
            <div class="flex flex-wrap gap-4">
              <button class="flex items-center justify-center rounded-xl h-14 px-8 bg-emerald-500 hover:bg-emerald-600 text-white text-lg font-bold shadow-lg transition-all">
                Jetzt Termin vereinbaren
              </button>
              <button class="flex items-center justify-center rounded-xl h-14 px-8 border-2 border-white/30 text-white text-lg font-bold hover:bg-white/10 transition-all">
                Mehr erfahren
              </button>
            </div>
          </div>

          <div class="w-full relative">
            <div class="absolute -inset-4 bg-emerald-500/10 rounded-full blur-3xl"></div>
            <div class="relative w-full aspect-video rounded-2xl shadow-2xl border-4 border-white overflow-hidden">
              <img
                src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Modern Amazon warehouse"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-teal-950/60 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Trust Bar -->
    <div class="w-full bg-gray-50 dark:bg-white/5 py-10 border-y border-gray-200 dark:border-white/5">
      <div class="px-4 text-center mb-6">
        <p class="text-gray-500 dark:text-gray-400 text-sm font-semibold uppercase tracking-widest">
          Optimiert für führende Marktplätze
        </p>
      </div>
      <div class="flex justify-center flex-wrap gap-12 px-10 opacity-60 hover:opacity-100 transition-opacity">
        <div class="text-xl font-bold text-navy dark:text-white">Amazon</div>
        <div class="text-xl font-bold text-navy dark:text-white">eBay</div>
        <div class="text-xl font-bold text-navy dark:text-white">Kaufland</div>
        <div class="text-xl font-bold text-navy dark:text-white">Otto</div>
        <div class="text-xl font-bold text-navy dark:text-white">Allegro</div>
      </div>
    </div>

    <!-- Pain Points Section -->
    <section class="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-background-dark">
      <div class="max-w-7xl mx-auto">
        <div class="mb-12 text-center">
          <h2 class="text-navy dark:text-white text-3xl md:text-4xl font-bold leading-tight">
            Herausforderungen im Marktplatz-Dschungel?
          </h2>
          <p class="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Wir wissen, wo es hakt. Lassen Sie uns die operativen Hürden gemeinsam aus dem Weg räumen.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(point, index) in painPoints"
            :key="index"
            class="group flex flex-col gap-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-8 hover:border-emerald-500/50 transition-all duration-300 shadow-sm hover:shadow-xl"
          >
            <div
              class="flex items-center justify-center w-14 h-14 rounded-xl"
              :class="{
                'bg-red-100 dark:bg-red-500/10 text-red-600 dark:text-red-400': point.color === 'red',
                'bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400': point.color === 'orange',
                'bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400': point.color === 'blue'
              }"
            >
              <span class="material-icons-outlined text-3xl">{{ point.icon }}</span>
            </div>
            <div class="flex flex-col gap-2">
              <h3 class="text-navy dark:text-white text-xl font-bold leading-tight">{{ point.title }}</h3>
              <p class="text-gray-600 dark:text-gray-400 text-base leading-relaxed">{{ point.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Solutions Section -->
    <section class="py-20 bg-gray-50 dark:bg-white/5 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div class="max-w-3xl">
            <span class="text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest text-xs">
              Vorteile durch HafenX
            </span>
            <h2 class="text-navy dark:text-white text-4xl font-bold mt-2 leading-tight">
              Unsere Lösungen für Ihren Erfolg
            </h2>
            <p class="text-gray-600 dark:text-gray-400 text-lg mt-4">
              HafenX kombiniert erstklassige Logistik mit modernster Software-Integration und strategischem Know-how.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(solution, index) in solutions"
            :key="index"
            class="flex flex-col gap-6"
          >
            <div class="w-full aspect-video rounded-2xl shadow-lg overflow-hidden">
              <img :src="solution.image" :alt="solution.title" class="w-full h-full object-cover" />
            </div>
            <div>
              <div class="flex items-center gap-2 mb-2">
                <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400">{{ solution.icon }}</span>
                <h3 class="text-navy dark:text-white text-xl font-bold">{{ solution.title }}</h3>
              </div>
              <p class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ solution.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Success Roadmap -->
    <section class="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-background-dark">
      <div class="max-w-7xl mx-auto">
        <div class="mb-16 text-center">
          <h2 class="text-navy dark:text-white text-4xl font-bold">Ihr Weg zum Wachstum</h2>
          <p class="text-gray-600 dark:text-gray-400 mt-4">
            In vier einfachen Schritten transformieren wir Ihr Amazon-Business.
          </p>
        </div>

        <div class="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          <div
            v-for="(step, index) in steps"
            :key="index"
            class="relative flex flex-col items-center text-center"
          >
            <div class="w-24 h-24 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-2xl mb-6 shadow-xl">
              {{ step.number }}
            </div>
            <h4 class="text-navy dark:text-white font-bold text-lg mb-2">{{ step.title }}</h4>
            <p class="text-gray-600 dark:text-gray-400 text-sm px-4">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonial Section -->
    <section class="py-20 bg-gray-50 dark:bg-white/5 px-4 sm:px-6 lg:px-8">
      <div class="max-w-5xl mx-auto bg-navy rounded-3xl p-10 md:p-16 relative overflow-hidden border border-white/10">
        <div class="absolute top-0 right-0 p-8 opacity-10">
          <span class="material-icons-outlined text-white text-[120px]">format_quote</span>
        </div>

        <div class="relative z-10 flex flex-col gap-8">
          <div class="flex gap-1 text-emerald-400">
            <span class="material-icons-outlined">star</span>
            <span class="material-icons-outlined">star</span>
            <span class="material-icons-outlined">star</span>
            <span class="material-icons-outlined">star</span>
            <span class="material-icons-outlined">star</span>
          </div>

          <blockquote class="text-white text-2xl md:text-3xl font-medium italic leading-snug">
            "Seit wir mit HafenX zusammenarbeiten, haben wir unsere FBA-Lagerlimits verdoppelt und die Versandkosten um 15% gesenkt. Die PAN-EU Compliance war noch nie so stressfrei."
          </blockquote>

          <div class="flex items-center gap-4">
            <div class="w-16 h-16 rounded-full bg-gray-700 border-2 border-emerald-400 flex items-center justify-center text-white font-bold text-xl">
              MW
            </div>
            <div>
              <p class="text-white font-bold text-lg">Kemal Aydemir</p>
              <p class="text-emerald-400 text-sm font-medium">Moonefe Weidelet UG</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-background-dark">
      <div class="max-w-7xl mx-auto bg-emerald-500 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl">
        <div class="flex flex-col gap-4 text-white max-w-2xl">
          <h2 class="text-3xl md:text-5xl font-bold leading-tight">Bereit für den nächsten Schritt?</h2>
          <p class="text-lg md:text-xl font-medium opacity-90">
            Sichern Sie sich Ihr kostenloses Strategiegespräch und lassen Sie uns gemeinsam wachsen.
          </p>
          <div class="flex flex-wrap gap-4 mt-4">
            <div class="flex items-center gap-2">
              <span class="material-icons-outlined">check_circle</span>
              <span class="font-bold">Kostenlose Analyse</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="material-icons-outlined">check_circle</span>
              <span class="font-bold">Keine Verpflichtung</span>
            </div>
          </div>
        </div>

        <div class="w-full md:w-auto">
          <button class="w-full md:min-w-[300px] h-16 bg-white text-emerald-600 text-xl font-bold rounded-2xl hover:bg-gray-100 transition-all flex items-center justify-center gap-3 shadow-xl">
            Termin anfragen
            <span class="material-icons-outlined">calendar_today</span>
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
