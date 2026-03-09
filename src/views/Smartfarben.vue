<template>
  <div class="pt-16 overflow-x-hidden">
    <!-- Hero Section -->
    <section class="pt-20 pb-20 bg-gradient-to-b from-gray-50 to-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white text-sm font-semibold rounded mb-6">
              <span class="w-2 h-2 rounded-full bg-white"></span>
              {{ $t('brandsPage.smartfarben.hero.tag') }}
            </div>
            <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-4 leading-tight">
              {{ $t('brandsPage.smartfarben.hero.headline1') }}
              <span class="text-red-600">{{ $t('brandsPage.smartfarben.hero.headline2') }}</span>
            </h1>
            <p class="text-gray-600 text-lg leading-relaxed mb-8 max-w-xl">
              {{ $t('brandsPage.smartfarben.hero.description') }}
            </p>
            <div class="flex flex-wrap gap-4 mb-8">
              <div class="px-5 py-3 rounded-xl bg-indigo-100 text-indigo-900">
                <div class="font-bold">{{ $t('brandsPage.smartfarben.hero.richHobby') }}</div>
                <div class="text-xs text-indigo-700">{{ $t('brandsPage.smartfarben.hero.richHobbySub') }}</div>
              </div>
              <div class="px-5 py-3 rounded-xl bg-pink-100 text-pink-900">
                <div class="font-bold">{{ $t('brandsPage.smartfarben.hero.funnyKidy') }}</div>
                <div class="text-xs text-pink-700">{{ $t('brandsPage.smartfarben.hero.funnyKidySub') }}</div>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-4">
              <a
                href="https://smartfarben.de"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
              >
                {{ $t('brandsPage.smartfarben.hero.cta') }}
                <span class="material-icons-outlined ml-2 text-lg">edit</span>
              </a>
              <span class="text-gray-500 text-sm">{{ $t('brandsPage.smartfarben.hero.communityMetric') }}</span>
            </div>
          </div>
          <div class="relative">
            <img
              src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Smartfarben Warehouse"
              class="w-full rounded-2xl object-cover aspect-[4/3] shadow-xl"
            />
            <div class="absolute bottom-6 left-6 right-6 md:right-auto md:w-80 bg-white rounded-xl shadow-lg p-4 flex items-start gap-3">
              <div class="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                <span class="material-icons-outlined text-red-600">auto_awesome</span>
              </div>
              <p class="text-gray-700 text-sm font-medium">{{ $t('brandsPage.smartfarben.hero.overlay') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Die Herausforderung -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span class="text-red-600 text-sm font-bold uppercase tracking-wider block mb-4">
          {{ $t('brandsPage.smartfarben.challenge.tag') }}
        </span>
        <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          {{ $t('brandsPage.smartfarben.challenge.title') }}
        </h2>
        <p class="text-gray-600 text-lg max-w-3xl mb-12 leading-relaxed">
          {{ $t('brandsPage.smartfarben.challenge.intro') }}
        </p>
        <div class="grid sm:grid-cols-2 gap-6">
          <div class="p-6 rounded-xl bg-gray-50 border border-gray-100">
            <div class="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
              <span class="material-icons-outlined text-red-600 text-2xl">warning</span>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">{{ $t('brandsPage.smartfarben.challenge.gefahrgut.title') }}</h3>
            <p class="text-gray-600">{{ $t('brandsPage.smartfarben.challenge.gefahrgut.description') }}</p>
          </div>
          <div class="p-6 rounded-xl bg-gray-50 border border-gray-100">
            <div class="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
              <span class="material-icons-outlined text-red-600 text-2xl">inventory_2</span>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">{{ $t('brandsPage.smartfarben.challenge.gebinde.title') }}</h3>
            <p class="text-gray-600">{{ $t('brandsPage.smartfarben.challenge.gebinde.description') }}</p>
          </div>
          <div class="p-6 rounded-xl bg-gray-50 border border-gray-100">
            <div class="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
              <span class="material-icons-outlined text-red-600 text-2xl">star</span>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">{{ $t('brandsPage.smartfarben.challenge.multibrand.title') }}</h3>
            <p class="text-gray-600">{{ $t('brandsPage.smartfarben.challenge.multibrand.description') }}</p>
          </div>
          <div class="p-6 rounded-xl bg-gray-50 border border-gray-100">
            <div class="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
              <span class="material-icons-outlined text-red-600 text-2xl">trending_up</span>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">{{ $t('brandsPage.smartfarben.challenge.skalierbarkeit.title') }}</h3>
            <p class="text-gray-600">{{ $t('brandsPage.smartfarben.challenge.skalierbarkeit.description') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Die HafenX-Infrastruktur -->
    <section class="py-20 bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span class="text-primary text-sm font-bold uppercase tracking-wider block mb-4">
          {{ $t('brandsPage.smartfarben.infrastruktur.tag') }}
        </span>
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          {{ $t('brandsPage.smartfarben.infrastruktur.title') }}
        </h2>
        <p class="text-gray-300 text-lg max-w-3xl mb-12 leading-relaxed">
          {{ $t('brandsPage.smartfarben.infrastruktur.intro') }}
        </p>
        <div class="grid md:grid-cols-2 gap-8">
          <div class="bg-gray-800 rounded-2xl p-8 border border-gray-700">
            <div class="text-gray-500 font-bold text-4xl mb-4">{{ $t('brandsPage.smartfarben.infrastruktur.block1.number') }}</div>
            <div class="w-14 h-14 rounded-xl bg-red-500/20 flex items-center justify-center mb-6">
              <span class="material-icons-outlined text-red-500 text-3xl">science</span>
            </div>
            <h3 class="text-xl font-bold text-white mb-4">{{ $t('brandsPage.smartfarben.infrastruktur.block1.title') }}</h3>
            <p class="text-gray-400 leading-relaxed mb-6">{{ $t('brandsPage.smartfarben.infrastruktur.block1.description') }}</p>
            <img src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Warehouse" class="w-full rounded-xl object-cover aspect-video" />
          </div>
          <div class="bg-gray-800 rounded-2xl p-8 border border-gray-700">
            <div class="text-gray-500 font-bold text-4xl mb-4">{{ $t('brandsPage.smartfarben.infrastruktur.block2.number') }}</div>
            <div class="w-14 h-14 rounded-xl bg-red-500/20 flex items-center justify-center mb-6">
              <span class="material-icons-outlined text-red-500 text-3xl">description</span>
            </div>
            <h3 class="text-xl font-bold text-white mb-4">{{ $t('brandsPage.smartfarben.infrastruktur.block2.title') }}</h3>
            <p class="text-gray-400 leading-relaxed mb-6">{{ $t('brandsPage.smartfarben.infrastruktur.block2.description') }}</p>
            <div class="w-full rounded-xl bg-gray-700 aspect-video flex items-center justify-center">
              <span class="material-icons-outlined text-gray-500 text-6xl">analytics</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Die Ergebnisse -->
    <section class="py-20 bg-amber-50/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span class="text-red-600 text-sm font-bold uppercase tracking-wider block mb-4">
          {{ $t('brandsPage.smartfarben.ergebnisse.tag') }}
        </span>
        <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-12 leading-tight">
          {{ $t('brandsPage.smartfarben.ergebnisse.title') }}
        </h2>
        <div class="grid lg:grid-cols-2 gap-12">
          <div>
            <div class="grid grid-cols-2 gap-6 mb-10">
              <div>
                <div class="text-5xl font-bold text-red-600 mb-2">+45%</div>
                <div class="text-xs text-gray-600 uppercase tracking-wider">{{ $t('brandsPage.smartfarben.ergebnisse.revenue') }}</div>
              </div>
              <div>
                <div class="text-5xl font-bold text-green-600 mb-2">-30%</div>
                <div class="text-xs text-gray-600 uppercase tracking-wider">{{ $t('brandsPage.smartfarben.ergebnisse.costs') }}</div>
              </div>
              <div>
                <div class="text-5xl font-bold text-red-600 mb-2">99.9%</div>
                <div class="text-xs text-gray-600 uppercase tracking-wider">{{ $t('brandsPage.smartfarben.ergebnisse.reliability') }}</div>
              </div>
              <div>
                <div class="text-5xl font-bold text-green-600 mb-2">24h</div>
                <div class="text-xs text-gray-600 uppercase tracking-wider">{{ $t('brandsPage.smartfarben.ergebnisse.cycle') }}</div>
              </div>
            </div>
            <div class="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div class="text-gray-300 text-6xl font-serif mb-4">„</div>
              <p class="text-gray-800 text-xl leading-relaxed mb-6">{{ $t('brandsPage.smartfarben.ergebnisse.quote') }}</p>
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                  <span class="material-icons-outlined text-gray-500">person</span>
                </div>
                <div>
                  <div class="font-semibold text-gray-900">{{ $t('brandsPage.smartfarben.ergebnisse.quoteAuthor') }}</div>
                  <div class="text-sm text-gray-500">{{ $t('brandsPage.smartfarben.ergebnisse.quoteRole') }}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-pink-100 rounded-xl p-6 text-pink-900">
              <div class="font-bold text-lg mb-2">{{ $t('brandsPage.smartfarben.hero.richHobby') }}</div>
              <p class="text-sm">{{ $t('brandsPage.smartfarben.ergebnisse.richHobbyDesc') }}</p>
            </div>
            <div class="bg-green-100 rounded-xl p-6 text-green-900">
              <div class="font-bold text-lg mb-2">{{ $t('brandsPage.smartfarben.hero.funnyKidy') }}</div>
              <p class="text-sm">{{ $t('brandsPage.smartfarben.ergebnisse.funnyKidyDesc') }}</p>
            </div>
            <div class="bg-white rounded-xl p-6 border-2 border-dashed border-gray-300 text-gray-500 col-span-2 flex items-center justify-center min-h-[120px]">
              {{ $t('brandsPage.smartfarben.ergebnisse.yourBrand') }}
            </div>
            <div class="bg-gray-100 rounded-xl p-6 text-gray-800 col-span-2">
              <div class="font-bold text-lg mb-2">Community</div>
              <p class="text-sm">{{ $t('brandsPage.smartfarben.ergebnisse.communityDesc') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-red-600">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6">
          {{ $t('brandsPage.smartfarben.cta.title') }}
        </h2>
        <p class="text-white/90 text-lg mb-10 leading-relaxed">
          {{ $t('brandsPage.smartfarben.cta.description') }}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link
            to="/kontakt"
            class="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition-all"
          >
            {{ $t('brandsPage.smartfarben.cta.button1') }}
          </router-link>
          <router-link
            to="/leistungen"
            class="inline-flex items-center justify-center px-8 py-4 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-400 transition-all"
          >
            {{ $t('brandsPage.smartfarben.cta.button2') }}
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
</script>
