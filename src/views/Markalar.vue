<template>
  <div class="pt-16 overflow-x-hidden">
    <!-- Hero -->
    <section class="bg-navy py-16 md:py-24">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span class="text-primary font-bold tracking-widest text-sm uppercase block mb-4">
          {{ $t('brandsPage.hero.tag') }}
        </span>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6 leading-tight">
          {{ $t('brandsPage.hero.title') }}
        </h1>
        <p class="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          {{ $t('brandsPage.hero.description') }}
        </p>
      </div>
    </section>

    <!-- Nordic Schiller: text left, image right -->
    <section class="bg-teal-950 py-16 md:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div class="order-2 lg:order-1">
            <span class="text-primary font-bold tracking-widest text-xs uppercase block mb-4">
              {{ $t('brandsPage.nordicSchiller.category') }}
            </span>
            <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
              {{ $t('brandsPage.nordicSchiller.hero.title') }}
            </h2>
            <p class="text-primary italic text-lg mb-6">
              „{{ $t('brandsPage.nordicSchiller.slogan') }}“
            </p>
            <p class="text-gray-300 leading-relaxed mb-8 max-w-xl">
              {{ $t('brandsPage.nordicSchiller.description') }}
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div class="flex gap-3 p-4 rounded-lg bg-navy/80 border border-white/10">
                <div class="flex-shrink-0 w-10 h-10 rounded flex items-center justify-center text-primary">
                  <span class="material-icons-outlined text-2xl">eco</span>
                </div>
                <div>
                  <div class="font-bold text-white">{{ $t('brandsPage.nordicSchiller.box1Title') }}</div>
                  <div class="text-sm text-gray-400">{{ $t('brandsPage.nordicSchiller.box1Desc') }}</div>
                </div>
              </div>
              <div class="flex gap-3 p-4 rounded-lg bg-navy/80 border border-white/10">
                <div class="flex-shrink-0 w-10 h-10 rounded flex items-center justify-center text-primary">
                  <span class="material-icons-outlined text-2xl">business</span>
                </div>
                <div>
                  <div class="font-bold text-white">{{ $t('brandsPage.nordicSchiller.box2Title') }}</div>
                  <div class="text-sm text-gray-400">{{ $t('brandsPage.nordicSchiller.box2Desc') }}</div>
                </div>
              </div>
            </div>
            <a
              :href="nordicUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center px-6 py-3 bg-navy text-white font-semibold rounded-lg hover:bg-navy/90 transition-all"
            >
              {{ $t('brandsPage.nordicSchiller.button') }}
              <span class="ml-2 text-primary">→</span>
            </a>
          </div>
          <div class="order-1 lg:order-2">
            <img
              src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Nordic Schiller"
              class="w-full rounded-2xl object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Smartfarben: image left, text right -->
    <section class="bg-teal-950 py-16 md:py-24 border-t border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <img
              src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Smartfarben"
              class="w-full rounded-2xl object-cover aspect-[4/3]"
            />
          </div>
          <div>
            <span class="text-primary font-bold tracking-widest text-xs uppercase block mb-4">
              {{ $t('brandsPage.smartfarben.category') }}
            </span>
            <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
              {{ $t('brandsPage.smartfarben.hero.title') }}
            </h2>
            <p class="text-primary italic text-lg mb-6">
              „{{ $t('brandsPage.smartfarben.slogan') }}“
            </p>
            <p class="text-gray-300 leading-relaxed mb-8 max-w-xl">
              {{ $t('brandsPage.smartfarben.description') }}
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div class="flex gap-3 p-4 rounded-lg bg-navy/80 border border-white/10">
                <div class="flex-shrink-0 w-10 h-10 rounded flex items-center justify-center text-primary">
                  <span class="material-icons-outlined text-2xl">palette</span>
                </div>
                <div>
                  <div class="font-bold text-white">{{ $t('brandsPage.smartfarben.box1Title') }}</div>
                  <div class="text-sm text-gray-400">{{ $t('brandsPage.smartfarben.box1Desc') }}</div>
                </div>
              </div>
              <div class="flex gap-3 p-4 rounded-lg bg-navy/80 border border-white/10">
                <div class="flex-shrink-0 w-10 h-10 rounded flex items-center justify-center text-primary">
                  <span class="material-icons-outlined text-2xl">show_chart</span>
                </div>
                <div>
                  <div class="font-bold text-white">{{ $t('brandsPage.smartfarben.box2Title') }}</div>
                  <div class="text-sm text-gray-400">{{ $t('brandsPage.smartfarben.box2Desc') }}</div>
                </div>
              </div>
            </div>
            <a
              :href="smartfarbenUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center px-6 py-3 bg-navy text-white font-semibold rounded-lg hover:bg-navy/90 transition-all"
            >
              {{ $t('brandsPage.smartfarben.button') }}
              <span class="ml-2 text-primary">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Promise -->
    <section class="bg-slate-900 py-16 md:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <span class="text-primary font-bold tracking-widest text-xs uppercase block mb-4">
              {{ $t('brandsPage.treat.tag') }}
            </span>
            <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">
              {{ $t('brandsPage.treat.title') }}
            </h2>
            <div class="space-y-4 text-gray-300 leading-relaxed">
              <p>{{ $t('brandsPage.treat.paragraph1') }}</p>
              <p>{{ $t('brandsPage.treat.paragraph2') }}</p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              v-for="(b, i) in benefits"
              :key="i"
              class="p-6 rounded-xl bg-slate-800/80 border border-white/10"
            >
              <div class="w-12 h-12 rounded-lg flex items-center justify-center text-primary mb-4">
                <span class="material-icons-outlined text-3xl">{{ b.icon }}</span>
              </div>
              <h3 class="font-bold text-white mb-2">{{ $t(b.titleKey) }}</h3>
              <p class="text-sm text-gray-400">{{ $t(b.descriptionKey) }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="bg-primary py-12 md:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div class="flex-1">
            <h2 class="text-2xl md:text-3xl font-bold text-white mb-2">
              {{ $t('brandsPage.cta.title') }}
            </h2>
            <p class="text-white/90 text-lg">
              {{ $t('brandsPage.cta.description') }}
            </p>
          </div>
          <div class="flex-shrink-0">
            <router-link
              to="/kontakt"
              class="inline-flex items-center px-8 py-4 bg-navy text-white font-semibold rounded-lg hover:bg-navy/90 transition-all"
            >
              <span class="material-icons-outlined mr-2">calendar_today</span>
              {{ $t('brandsPage.cta.button') }}
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const nordicUrl = 'https://nordicschiller.de'
const smartfarbenUrl = 'https://smartfarben.de'

const benefits = [
  { icon: 'bar_chart', titleKey: 'brandsPage.treat.benefit1.title', descriptionKey: 'brandsPage.treat.benefit1.description' },
  { icon: 'settings', titleKey: 'brandsPage.treat.benefit2.title', descriptionKey: 'brandsPage.treat.benefit2.description' },
  { icon: 'verified_user', titleKey: 'brandsPage.treat.benefit3.title', descriptionKey: 'brandsPage.treat.benefit3.description' },
  { icon: 'rocket_launch', titleKey: 'brandsPage.treat.benefit4.title', descriptionKey: 'brandsPage.treat.benefit4.description' }
]
</script>
