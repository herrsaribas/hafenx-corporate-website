<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { tm } = useI18n()

const principleIcons = [
  'person_search',      // Kundenorientierung
  'verified_user',      // Ethik & Integrität
  'visibility',         // Transparenz
  'groups',             // Wertschätzung des Menschen
  'eco',                // Respekt vor Umwelt und Natur
  'lightbulb',          // Innovation & Weiterentwicklung
  'handshake',          // Teamgeist
  'balance',            // Gerechtigkeit & Chancengleichheit
  'military_tech',      // Exzellenz
  'volunteer_activism'  // Soziale Verantwortung
]

const principles = computed(() => {
  const items = tm('ueberUnsPage.principles.items') as Array<{ title: string; description: string }> | undefined
  if (!Array.isArray(items)) return []
  return items.map((item, i) => ({
    title: item?.title ?? '',
    description: item?.description ?? '',
    icon: principleIcons[i] || 'circle'
  }))
})
</script>

<template>
  <div class="pt-16 overflow-x-hidden">
    <!-- Hero Section -->
    <section class="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-navy/50 dark:via-navy/30 dark:to-navy/50">
      <div class="absolute inset-0 opacity-20 pointer-events-none">
        <div class="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,#10b98120,transparent_50%)]"></div>
      </div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="max-w-4xl">
          <span class="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold tracking-widest uppercase rounded mb-6">{{ $t('ueberUnsPage.tag') }}</span>
          <h1 class="text-5xl lg:text-7xl font-bold leading-tight tracking-tight mb-8 text-white">
            {{ $t('ueberUnsPage.title') }}
          </h1>
          <p class="text-xl text-gray-300 leading-relaxed mb-6 max-w-2xl">
            {{ $t('ueberUnsPage.description') }}
          </p>
          <p class="text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl font-medium italic">
            {{ $t('ueberUnsPage.highlight') }}
          </p>
          <div class="flex flex-col sm:flex-row gap-4">
            <button class="inline-flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-bold transition-all shadow-lg hover:scale-105">
              Unsere Mission entdecken
            </button>
            <button class="inline-flex items-center justify-center border-2 border-white/30 hover:bg-white/10 text-white px-8 py-4 rounded-lg font-bold transition-all">
              Kontakt aufnehmen
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Perspective Section -->
    <section class="py-24 bg-gray-50 dark:bg-navy/30">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl lg:text-4xl font-bold text-navy dark:text-white mb-8">
          {{ $t('ueberUnsPage.perspective.title') }}
        </h2>
        <blockquote class="text-xl lg:text-2xl text-emerald-600 dark:text-emerald-400 font-medium italic mb-10 border-l-4 border-emerald-500 pl-6">
          {{ $t('ueberUnsPage.perspective.quote') }}
        </blockquote>
        <div class="space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>{{ $t('ueberUnsPage.perspective.paragraph1') }}</p>
          <p>{{ $t('ueberUnsPage.perspective.paragraph2') }}</p>
          <p class="font-medium">{{ $t('ueberUnsPage.perspective.paragraph3') }}</p>
        </div>
      </div>
    </section>

    <!-- Brand Story Section -->
    <section class="py-24 bg-white dark:bg-background-dark">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div class="relative group">
          <div class="absolute -inset-4 bg-emerald-500/20 rounded-xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div class="relative aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
            <img
              src="https://images.pexels.com/photos/1118866/pexels-photo-1118866.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Moderner Leuchtturm"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div>
          <h2 class="text-3xl font-bold mb-6 text-navy dark:text-white">Der Hafen & Das X</h2>
          <p class="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            Wir vereinen die Sicherheit eines Hafens mit der Dynamik moderner E-Commerce-Multiplikatoren. In den stürmischen Wassern des internationalen Handels benötigen Marken mehr als nur Logistik – sie benötigen eine Strategie, die skaliert.
          </p>

          <div class="space-y-8">
            <div class="flex gap-5">
              <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <span class="material-icons-outlined text-3xl">anchor</span>
              </div>
              <div>
                <h4 class="text-xl font-bold mb-2 text-navy dark:text-white">Hafen: Sicherheit</h4>
                <p class="text-gray-600 dark:text-gray-400">Ein stabiles Fundament für Ihre globalen Handelsaktivitäten. Wir managen Risiken und bieten Zuverlässigkeit.</p>
              </div>
            </div>

            <div class="flex gap-5">
              <div class="flex-shrink-0 w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <span class="material-icons-outlined text-3xl">close</span>
              </div>
              <div>
                <h4 class="text-xl font-bold mb-2 text-navy dark:text-white">X: Erfolg</h4>
                <p class="text-gray-600 dark:text-gray-400">Der Multiplikator für Ihr Wachstum. Durch Technologie und Daten steigern wir Ihre Effizienz exponentiell.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="py-24 bg-gray-50 dark:bg-navy/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-navy dark:text-white">{{ $t('ueberUnsPage.visionMission.sectionTitle') }}</h2>
          <div class="w-16 h-1 bg-emerald-500 mx-auto mt-4"></div>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
          <!-- Vision Card -->
          <div class="group relative p-8 lg:p-10 bg-white dark:bg-navy/50 rounded-xl border border-gray-100 dark:border-white/10 hover:border-emerald-500/50 transition-all">
            <span class="material-icons-outlined text-5xl text-emerald-600 dark:text-emerald-400 mb-6 block">visibility</span>
            <h3 class="text-2xl font-bold mb-4 text-navy dark:text-white">{{ $t('ueberUnsPage.visionMission.vision.title') }}</h3>
            <p class="text-xl text-gray-600 dark:text-gray-400 leading-relaxed italic mb-4">
              {{ $t('ueberUnsPage.visionMission.vision.statement') }}
            </p>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              {{ $t('ueberUnsPage.visionMission.vision.description') }}
            </p>
          </div>

          <!-- Mission Card -->
          <div class="group relative p-8 lg:p-10 bg-white dark:bg-navy/50 rounded-xl border border-gray-100 dark:border-white/10 hover:border-emerald-500/50 transition-all">
            <span class="material-icons-outlined text-5xl text-emerald-600 dark:text-emerald-400 mb-6 block">rocket_launch</span>
            <h3 class="text-2xl font-bold mb-4 text-navy dark:text-white">{{ $t('ueberUnsPage.visionMission.mission.title') }}</h3>
            <div class="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>{{ $t('ueberUnsPage.visionMission.mission.paragraph1') }}</p>
              <p class="font-medium">{{ $t('ueberUnsPage.visionMission.mission.paragraph2') }}</p>
              <p>{{ $t('ueberUnsPage.visionMission.mission.paragraph3') }}</p>
              <p class="font-medium">{{ $t('ueberUnsPage.visionMission.mission.paragraph4') }}</p>
              <p class="font-medium">{{ $t('ueberUnsPage.visionMission.mission.paragraph5') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Principles -->
    <section class="py-24 bg-white dark:bg-background-dark">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <div class="mb-16">
          <h2 class="text-3xl font-bold text-navy dark:text-white">{{ $t('ueberUnsPage.principles.sectionTitle') }}</h2>
          <p class="text-gray-600 dark:text-gray-400 mt-2 max-w-3xl">{{ $t('ueberUnsPage.principles.intro') }}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(principle, index) in principles"
            :key="index"
            class="p-8 border border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-navy/30 rounded-xl hover:bg-gray-100 dark:hover:bg-navy/50 transition-all hover:shadow-lg"
          >
            <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400 text-3xl mb-4 block">
              {{ principle.icon }}
            </span>
            <h4 class="text-lg font-bold mb-2 text-navy dark:text-white">{{ principle.title }}</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">{{ principle.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Founder Section -->
    <section class="py-24 bg-gray-50 dark:bg-navy/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <div class="mb-12">
          <h2 class="text-3xl font-bold text-navy dark:text-white">{{ $t('ueberUnsPage.founder.sectionTitle') }}</h2>
        </div>
        <div class="bg-white dark:bg-navy/50 rounded-2xl overflow-hidden shadow-2xl grid lg:grid-cols-5">
          <div class="lg:col-span-2 min-h-[400px]">
            <img
              src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800"
              :alt="$t('ueberUnsPage.founder.name')"
              class="w-full h-full object-cover"
            />
          </div>

          <div class="lg:col-span-3 p-10 lg:p-16">
            <h3 class="text-2xl font-bold text-navy dark:text-white mb-2">{{ $t('ueberUnsPage.founder.name') }}</h3>
            <p class="text-sm font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase mb-8">
              {{ $t('ueberUnsPage.founder.role') }}
            </p>

            <div class="space-y-6 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              <p>{{ $t('ueberUnsPage.founder.paragraph1') }}</p>
              <p>{{ $t('ueberUnsPage.founder.paragraph2') }}</p>
              <p>{{ $t('ueberUnsPage.founder.paragraph3') }}</p>
              <p>{{ $t('ueberUnsPage.founder.paragraph4') }}</p>
              <p>{{ $t('ueberUnsPage.founder.paragraph5') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stiller Abschluss -->
    <section class="py-20 bg-white dark:bg-background-dark">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-sm font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase mb-4">
          {{ $t('ueberUnsPage.stillerAbschluss.title') }}
        </h2>
        <p class="text-xl lg:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed italic">
          {{ $t('ueberUnsPage.stillerAbschluss.quote') }}
        </p>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 bg-navy dark:bg-gray-900">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
          Bereit, sicher in neue Märkte einzulaufen?
        </h2>
        <button class="inline-flex items-center justify-center px-10 py-5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all shadow-xl hover:shadow-2xl hover:scale-105">
          Jetzt Erstgespräch vereinbaren
          <span class="material-icons-outlined ml-2">arrow_forward</span>
        </button>
      </div>
    </section>
  </div>
</template>
