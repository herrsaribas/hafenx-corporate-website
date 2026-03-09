<template>
  <section class="py-24 bg-navy" id="brands">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mb-16 text-center">
        <div class="mb-4">
          <span class="text-sm font-bold uppercase tracking-wider text-primary">{{ $t('brands.tag') }}</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-display font-extrabold text-white mb-6">
          {{ $t('brands.title') }}
        </h2>
        <p class="text-lg text-gray-300 max-w-3xl mx-auto">
          {{ $t('brands.description') }}
        </p>
      </div>
      
      <div class="grid md:grid-cols-2 gap-8">
        <div
          v-for="brand in brands"
          :key="brand.id"
          class="bg-navy/80 rounded-2xl border border-white/10 p-8 hover:border-primary/50 transition-all duration-300"
        >
          <div class="flex items-start gap-4 mb-6">
            <div class="w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 bg-white p-2">
              <img
                :src="brand.logo"
                :alt="brand.name"
                class="w-full h-full object-contain"
              />
            </div>
            <div class="flex-1">
              <div class="text-xs font-bold uppercase tracking-wider text-white mb-3">{{ brand.brandName }}</div>
              <div class="mb-2">
                <img
                  :src="brand.logo"
                  :alt="brand.name"
                  class="h-8 md:h-10 object-contain brightness-0 invert"
                />
              </div>
            </div>
          </div>
          
          <p class="text-gray-300 mb-6 leading-relaxed">
            {{ $t(brand.descriptionKey) }}
          </p>
          
          <a
            :href="brand.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors"
          >
            {{ $t('brands.visitWebsite') }}
            <span class="material-icons-outlined ml-2 text-sm">east</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const brands = [
  {
    id: 1,
    name: 'Nordic Schiller',
    brandName: 'NORDIC SCHILLER',
    logo: 'https://nordicschiller.de/cdn/shop/files/nordic-schiller-bold_420x.png?v=1708456393',
    url: 'https://nordicschiller.de',
    descriptionKey: 'brands.nordicSchiller.description'
  },
  {
    id: 2,
    name: 'Smartfarben',
    brandName: 'SMARTFARBEN',
    logo: 'https://smartfarben.de/cdn/shop/files/Frame_1118.svg?v=1735414612',
    url: 'https://smartfarben.de',
    descriptionKey: 'brands.smartfarben.description'
  }
]
</script>

