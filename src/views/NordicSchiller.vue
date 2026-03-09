<template>
  <div class="pt-16 overflow-x-hidden">
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Warehouse corridor"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/40"></div>
      </div>
      
      <!-- Navigation Bar -->
      <div class="absolute top-0 left-0 right-0 z-20 px-6 py-6">
        <div class="max-w-7xl mx-auto flex justify-between items-center">
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 bg-gray-800 rounded-sm flex items-center justify-center">
              <span class="text-white text-xs font-bold">X</span>
            </div>
            <span class="text-gray-800 font-semibold uppercase text-sm">HAFENX</span>
          </div>
          <nav class="hidden md:flex items-center gap-6 text-gray-600 uppercase text-xs font-medium">
            <router-link to="/markalar" class="hover:text-gray-900">CASE STUDY</router-link>
            <router-link to="/markalar" class="hover:text-gray-900">PORTFOLIO</router-link>
            <router-link to="/" class="hover:text-gray-900">BLOG</router-link>
            <router-link to="/" class="hover:text-gray-900">JOBS</router-link>
            <router-link to="/kontakt" class="hover:text-gray-900">CONTACT</router-link>
          </nav>
        </div>
      </div>

      <!-- Hero Content -->
      <div class="relative z-10 text-center px-4">
        <h1 class="text-6xl md:text-8xl font-serif font-bold text-gray-800 mb-4">
          {{ $t('brandsPage.nordicSchiller.hero.title') }}
        </h1>
        <p class="text-xl md:text-2xl text-gray-700 font-light">
          {{ $t('brandsPage.nordicSchiller.slogan') }}
        </p>
        <div class="mt-16 flex flex-col items-center gap-2 text-gray-600 text-xs uppercase tracking-wider">
          <span>SCROLL</span>
          <span class="material-icons-outlined text-lg">keyboard_arrow_down</span>
        </div>
      </div>
    </section>

    <!-- DIE PHILOSOPHIE Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span class="text-gray-500 text-xs font-semibold uppercase tracking-wider block mb-4">
              {{ $t('brandsPage.nordicSchiller.philosophie.tag') }}
            </span>
            <h2 class="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              {{ $t('brandsPage.nordicSchiller.philosophie.title') }}
            </h2>
            <div class="space-y-6 text-gray-700 leading-relaxed mb-8">
              <p>{{ $t('brandsPage.nordicSchiller.philosophie.paragraph1') }}</p>
              <p>{{ $t('brandsPage.nordicSchiller.philosophie.paragraph2') }}</p>
            </div>
            <a
              href="https://nordicschiller.de"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center text-gray-900 font-semibold uppercase text-sm underline hover:no-underline transition-all"
            >
              {{ $t('brandsPage.nordicSchiller.philosophie.cta') }}
              <span class="ml-2">→</span>
            </a>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <img
              src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Warehouse"
              class="w-full rounded-lg object-cover aspect-square"
            />
            <img
              src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Warehouse"
              class="w-full rounded-lg object-cover aspect-square"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- SORTIMENT Section -->
    <section class="py-20 bg-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-12">
          <span class="text-gray-500 text-xs font-semibold uppercase tracking-wider block mb-4">
            {{ $t('brandsPage.nordicSchiller.sortiment.tag') }}
          </span>
          <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 class="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">
              {{ $t('brandsPage.nordicSchiller.sortiment.title') }}
            </h2>
            <p class="text-gray-700 text-right max-w-md">
              {{ $t('brandsPage.nordicSchiller.sortiment.subtitle') }}
            </p>
          </div>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div>
            <img
              src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Glasware"
              class="w-full rounded-lg object-cover aspect-square mb-4 grayscale"
            />
            <h3 class="text-xl font-semibold text-gray-900 mb-2 text-center">
              {{ $t('brandsPage.nordicSchiller.sortiment.glasware.title') }}
            </h3>
            <p class="text-gray-600 text-center text-sm">
              {{ $t('brandsPage.nordicSchiller.sortiment.glasware.description') }}
            </p>
          </div>
          <div>
            <img
              src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Textiles"
              class="w-full rounded-lg object-cover aspect-square mb-4 grayscale"
            />
            <h3 class="text-xl font-semibold text-gray-900 mb-2 text-center">
              {{ $t('brandsPage.nordicSchiller.sortiment.textiles.title') }}
            </h3>
            <p class="text-gray-600 text-center text-sm">
              {{ $t('brandsPage.nordicSchiller.sortiment.textiles.description') }}
            </p>
          </div>
          <div>
            <img
              src="https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Decor"
              class="w-full rounded-lg object-cover aspect-square mb-4 grayscale"
            />
            <h3 class="text-xl font-semibold text-gray-900 mb-2 text-center">
              {{ $t('brandsPage.nordicSchiller.sortiment.decor.title') }}
            </h3>
            <p class="text-gray-600 text-center text-sm">
              {{ $t('brandsPage.nordicSchiller.sortiment.decor.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- STRATEGISCHE UMSETZUNG Section -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16">
          <!-- Left: Dark Background with Services -->
          <div class="bg-gray-900 text-white p-12 rounded-lg">
            <span class="text-gray-400 text-xs font-semibold uppercase tracking-wider block mb-8">
              {{ $t('brandsPage.nordicSchiller.implementation.title') }}
            </span>
            <div class="space-y-10">
              <div>
                <div class="flex items-start gap-4 mb-3">
                  <span class="text-primary font-bold text-2xl">{{ $t('brandsPage.nordicSchiller.services.fulfillment.number') }}</span>
                  <h3 class="text-xl font-semibold">{{ $t('brandsPage.nordicSchiller.services.fulfillment.title') }}</h3>
                </div>
                <p class="text-gray-300 leading-relaxed ml-12">
                  {{ $t('brandsPage.nordicSchiller.services.fulfillment.description') }}
                </p>
              </div>
              <div>
                <div class="flex items-start gap-4 mb-3">
                  <span class="text-primary font-bold text-2xl">{{ $t('brandsPage.nordicSchiller.services.shopify.number') }}</span>
                  <h3 class="text-xl font-semibold">{{ $t('brandsPage.nordicSchiller.services.shopify.title') }}</h3>
                </div>
                <p class="text-gray-300 leading-relaxed ml-12">
                  {{ $t('brandsPage.nordicSchiller.services.shopify.description') }}
                </p>
              </div>
              <div>
                <div class="flex items-start gap-4 mb-3">
                  <span class="text-primary font-bold text-2xl">{{ $t('brandsPage.nordicSchiller.services.amazon.number') }}</span>
                  <h3 class="text-xl font-semibold">{{ $t('brandsPage.nordicSchiller.services.amazon.title') }}</h3>
                </div>
                <p class="text-gray-300 leading-relaxed ml-12">
                  {{ $t('brandsPage.nordicSchiller.services.amazon.description') }}
                </p>
              </div>
            </div>
          </div>

          <!-- Right: White Background with Excellence & Metrics -->
          <div>
            <h2 class="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              {{ $t('brandsPage.nordicSchiller.excellence.title') }}
            </h2>
            <p class="text-gray-700 leading-relaxed mb-12">
              {{ $t('brandsPage.nordicSchiller.excellence.description') }}
            </p>
            <div class="grid grid-cols-2 gap-6">
              <div>
                <div class="text-5xl font-bold text-gray-900 mb-2">+200%</div>
                <div class="text-xs text-gray-600 uppercase tracking-wider">{{ $t('brandsPage.nordicSchiller.metrics.revenue') }}</div>
              </div>
              <div>
                <div class="text-5xl font-bold text-gray-900 mb-2">4.9/5</div>
                <div class="text-xs text-gray-600 uppercase tracking-wider">{{ $t('brandsPage.nordicSchiller.metrics.rating') }}</div>
              </div>
              <div>
                <div class="text-5xl font-bold text-gray-900 mb-2">15+</div>
                <div class="text-xs text-gray-600 uppercase tracking-wider">{{ $t('brandsPage.nordicSchiller.metrics.markets') }}</div>
              </div>
              <div>
                <div class="text-5xl font-bold text-gray-900 mb-2">-35%</div>
                <div class="text-xs text-gray-600 uppercase tracking-wider">{{ $t('brandsPage.nordicSchiller.metrics.costs') }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Quote Section -->
    <section class="py-20 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="relative">
          <div class="absolute -top-8 -left-8 text-gray-300 text-9xl font-serif leading-none">„</div>
          <p class="text-3xl md:text-4xl font-serif text-gray-900 leading-relaxed relative z-10">
            {{ $t('brandsPage.nordicSchiller.story.quote') }}
          </p>
        </div>
        <div class="mt-8 flex items-center justify-center gap-4">
          <div class="h-px w-16 bg-gray-300"></div>
          <span class="text-gray-500 text-xs uppercase tracking-wider">
            {{ $t('brandsPage.nordicSchiller.story.quoteAuthor') }}
          </span>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gray-100">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
          {{ $t('brandsPage.nordicSchiller.cta.title') }}
        </h2>
        <p class="text-gray-700 text-lg mb-10 leading-relaxed">
          {{ $t('brandsPage.nordicSchiller.cta.description') }}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link
            to="/kontakt"
            class="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white font-semibold uppercase rounded-lg hover:bg-gray-800 transition-all"
          >
            {{ $t('brandsPage.nordicSchiller.cta.button1') }}
          </router-link>
          <a
            href="https://nordicschiller.de"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 font-semibold uppercase rounded-lg border-2 border-gray-900 hover:bg-gray-50 transition-all"
          >
            {{ $t('brandsPage.nordicSchiller.cta.button2') }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
</script>
