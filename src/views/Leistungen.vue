<template>
  <div class="pt-16 bg-gray-900 min-h-screen overflow-x-hidden">
    <!-- Hero Section -->
    <section class="py-24 bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <div class="max-w-5xl">
          <div class="flex items-center gap-3 mb-6">
            <div class="h-0.5 w-12 bg-primary"></div>
            <span class="text-primary text-sm font-bold uppercase tracking-wider">
              {{ $t('kabilitaeten.hero.tag') }}
            </span>
          </div>
          <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span class="text-white">{{ $t('kabilitaeten.hero.title1') }}</span>
            <br />
            <span class="text-primary">{{ $t('kabilitaeten.hero.title2') }}</span>
          </h1>
          <p class="text-xl text-white/90 leading-relaxed max-w-3xl">
            {{ $t('kabilitaeten.hero.description') }}
          </p>
        </div>
      </div>
    </section>

    <!-- Avrupa Pazaryeri Operasyonları -->
    <section class="py-20 bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <div class="flex items-center gap-3 mb-6">
          <div class="h-0.5 w-12 bg-primary"></div>
          <span class="text-primary text-xs font-bold uppercase tracking-wider">{{ $t('kabilitaeten.marketplace.tag') }}</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 uppercase">
          {{ $t('kabilitaeten.marketplace.title') }}
        </h2>
        <p class="text-lg text-white/80 mb-6 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.marketplace.description') }}
        </p>
        <p class="text-lg text-white/80 mb-8 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.marketplace.subtitle') }}
        </p>
        <div class="bg-gray-800/50 rounded-xl p-8 mb-8 border border-gray-700">
          <h3 class="font-semibold text-white mb-4">{{ $t('kabilitaeten.marketplace.areas.title') }}</h3>
          <ul class="space-y-3">
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.marketplace.areas.item1') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.marketplace.areas.item2') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.marketplace.areas.item3') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.marketplace.areas.item4') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.marketplace.areas.item5') }}</span>
            </li>
          </ul>
        </div>
        <p class="text-white/90 font-medium italic mb-12 max-w-4xl leading-relaxed">
          {{ $t('kabilitaeten.marketplace.conclusion') }}
        </p>
        <div class="grid lg:grid-cols-2 gap-8">
          <div class="space-y-6">
            <div class="bg-gray-800 rounded-xl p-8 border border-gray-700">
              <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <span class="material-icons-outlined text-primary text-2xl">shopping_cart</span>
              </div>
              <h3 class="text-xl font-bold text-white mb-3">{{ $t('kabilitaeten.marketplace.card1Title') }}</h3>
              <p class="text-white/70 leading-relaxed">
                {{ $t('kabilitaeten.marketplace.subtitle') }}
              </p>
            </div>
            <div class="bg-gray-800 rounded-xl p-8 border border-gray-700">
              <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <span class="material-icons-outlined text-primary text-2xl">public</span>
              </div>
              <h3 class="text-xl font-bold text-white mb-3">{{ $t('kabilitaeten.marketplace.card2Title') }}</h3>
              <p class="text-white/70 leading-relaxed">
                {{ $t('kabilitaeten.marketplace.card2Desc') }}
              </p>
            </div>
            <div class="bg-gray-800 rounded-xl p-8 border border-gray-700">
              <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <span class="material-icons-outlined text-primary text-2xl">trending_up</span>
              </div>
              <h3 class="text-xl font-bold text-white mb-3">{{ $t('kabilitaeten.marketplace.card3Title') }}</h3>
              <p class="text-white/70 leading-relaxed">
                {{ $t('kabilitaeten.marketplace.card3Desc') }}
              </p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-gray-800 rounded-xl p-6 border border-gray-700 flex flex-col items-center justify-center aspect-square">
              <span class="material-icons-outlined text-white/40 text-4xl mb-2">inventory</span>
              <span class="text-white/60 text-xs uppercase">FBA SPESİYALİST</span>
            </div>
            <div class="bg-gray-800 rounded-xl p-6 border border-gray-700 flex flex-col items-center justify-center aspect-square">
              <span class="material-icons-outlined text-white/40 text-4xl mb-2">verified</span>
              <span class="text-white/60 text-xs uppercase">PREMIUM PARTNER</span>
            </div>
            <div class="bg-gray-800 rounded-xl p-6 border border-gray-700 flex flex-col items-center justify-center aspect-square">
              <span class="material-icons-outlined text-white/40 text-4xl mb-2">language</span>
              <span class="text-white/60 text-xs uppercase">GLOBAL SELLER</span>
            </div>
            <div class="bg-gray-800 rounded-xl p-6 border border-gray-700 flex flex-col items-center justify-center aspect-square">
              <span class="material-icons-outlined text-white/40 text-4xl mb-2">local_shipping</span>
              <span class="text-white/60 text-xs uppercase">FASHION LOGISTICS</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ERP & Entegrasyon Yetkinliği -->
    <section class="py-20 bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <div class="flex items-center gap-3 mb-6">
          <div class="h-0.5 w-12 bg-primary"></div>
          <span class="text-primary text-xs font-bold uppercase tracking-wider">{{ $t('kabilitaeten.erp.tag') }}</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 uppercase">
          {{ $t('kabilitaeten.erp.title') }}
        </h2>
        <p class="text-lg text-white/80 mb-6 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.erp.description') }}
        </p>
        <p class="text-lg text-white/80 mb-8 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.erp.subtitle') }}
        </p>
        <div class="bg-gray-800/50 rounded-xl p-8 mb-8 border border-gray-700">
          <h3 class="font-semibold text-white mb-4">{{ $t('kabilitaeten.erp.scope.title') }}</h3>
          <ul class="space-y-3">
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.erp.scope.item1') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.erp.scope.item2') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.erp.scope.item3') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.erp.scope.item4') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.erp.scope.item5') }}</span>
            </li>
          </ul>
        </div>
        <p class="text-white/90 font-medium italic mb-12 max-w-4xl leading-relaxed">
          {{ $t('kabilitaeten.erp.conclusion') }}
        </p>
        <div class="grid lg:grid-cols-2 gap-8">
          <div class="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
              <span class="material-icons-outlined text-primary text-2xl">hub</span>
            </div>
            <h3 class="text-xl font-bold text-white mb-3">{{ $t('kabilitaeten.erp.card1Title') }}</h3>
            <p class="text-white/70 leading-relaxed">
              {{ $t('kabilitaeten.erp.subtitle') }}
            </p>
          </div>
          <div class="space-y-6">
            <div class="bg-gray-800 rounded-xl p-8 border border-gray-700">
              <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <span class="material-icons-outlined text-primary text-2xl">inventory_2</span>
              </div>
              <h3 class="text-xl font-bold text-white mb-3">{{ $t('kabilitaeten.erp.card2Title') }}</h3>
              <p class="text-white/70 leading-relaxed">
                {{ $t('kabilitaeten.erp.card2Desc') }}
              </p>
            </div>
            <div class="bg-gray-800 rounded-xl p-8 border border-gray-700">
              <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                <span class="material-icons-outlined text-primary text-2xl">analytics</span>
              </div>
              <h3 class="text-xl font-bold text-white mb-3">{{ $t('kabilitaeten.erp.card3Title') }}</h3>
              <p class="text-white/70 leading-relaxed">
                {{ $t('kabilitaeten.erp.card3Desc') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pan-Avrupa Fulfillment & Lojistik -->
    <section class="py-20 bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <div class="flex items-center gap-3 mb-6">
          <div class="h-0.5 w-12 bg-primary"></div>
          <span class="text-primary text-xs font-bold uppercase tracking-wider">{{ $t('kabilitaeten.fulfillment.tag') }}</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 uppercase">
          {{ $t('kabilitaeten.fulfillment.title') }}
        </h2>
        <p class="text-lg text-white/80 mb-6 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.fulfillment.description') }}
        </p>
        <p class="text-lg text-white/80 mb-8 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.fulfillment.subtitle') }}
        </p>
        <div class="bg-gray-800/50 rounded-xl p-8 mb-8 border border-gray-700">
          <h3 class="font-semibold text-white mb-4">{{ $t('kabilitaeten.fulfillment.infrastructure.title') }}</h3>
          <ul class="space-y-3">
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.fulfillment.infrastructure.item1') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.fulfillment.infrastructure.item2') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.fulfillment.infrastructure.item3') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.fulfillment.infrastructure.item4') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.fulfillment.infrastructure.item5') }}</span>
            </li>
          </ul>
        </div>
        <p class="text-white/90 font-medium italic mb-12 max-w-4xl leading-relaxed">
          {{ $t('kabilitaeten.fulfillment.conclusion') }}
        </p>
        <div class="grid md:grid-cols-3 gap-6">
          <div class="bg-gray-800 rounded-xl overflow-hidden border border-gray-700">
            <div class="h-48 bg-gradient-to-br from-gray-700 to-gray-900 relative">
              <div class="absolute top-4 left-4 px-3 py-1 bg-primary/20 border border-primary rounded text-primary text-xs font-bold">
                {{ $t('kabilitaeten.fulfillment.hub1Tag') }}
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-white mb-3">{{ $t('kabilitaeten.fulfillment.hub1Title') }}</h3>
              <p class="text-white/70 leading-relaxed mb-4">
                {{ $t('kabilitaeten.fulfillment.hub1Desc') }}
              </p>
              <a href="#" class="inline-flex items-center text-primary text-sm font-semibold hover:gap-2 transition-all">
                {{ $t('kabilitaeten.fulfillment.mysysLink') }}
                <span class="material-icons-outlined ml-1 text-sm">arrow_forward</span>
              </a>
            </div>
          </div>
          <div class="bg-gray-800 rounded-xl overflow-hidden border border-gray-700">
            <div class="h-48 bg-gradient-to-br from-gray-700 to-gray-900 relative">
              <div class="absolute top-4 left-4 px-3 py-1 bg-primary/20 border border-primary rounded text-primary text-xs font-bold">
                {{ $t('kabilitaeten.fulfillment.hub2Tag') }}
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-white mb-3">{{ $t('kabilitaeten.fulfillment.hub2Title') }}</h3>
              <p class="text-white/70 leading-relaxed mb-4">
                {{ $t('kabilitaeten.fulfillment.hub2Desc') }}
              </p>
              <a href="#" class="inline-flex items-center text-primary text-sm font-semibold hover:gap-2 transition-all">
                {{ $t('kabilitaeten.fulfillment.mysysLink') }}
                <span class="material-icons-outlined ml-1 text-sm">arrow_forward</span>
              </a>
            </div>
          </div>
          <div class="bg-gray-800 rounded-xl overflow-hidden border border-gray-700">
            <div class="h-48 bg-gradient-to-br from-gray-700 to-gray-900 relative">
              <div class="absolute top-4 left-4 px-3 py-1 bg-primary/20 border border-primary rounded text-primary text-xs font-bold">
                {{ $t('kabilitaeten.fulfillment.hub3Tag') }}
              </div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold text-white mb-3">{{ $t('kabilitaeten.fulfillment.hub3Title') }}</h3>
              <p class="text-white/70 leading-relaxed mb-4">
                {{ $t('kabilitaeten.fulfillment.hub3Desc') }}
              </p>
              <a href="#" class="inline-flex items-center text-primary text-sm font-semibold hover:gap-2 transition-all">
                {{ $t('kabilitaeten.fulfillment.mysysLink') }}
                <span class="material-icons-outlined ml-1 text-sm">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Multichannel-Vertrieb & Markenskalierung -->
    <section class="py-20 bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <div class="flex items-center gap-3 mb-6">
          <div class="h-0.5 w-12 bg-primary"></div>
          <span class="text-primary text-xs font-bold uppercase tracking-wider">{{ $t('kabilitaeten.multichannel.tag') }}</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 uppercase">
          {{ $t('kabilitaeten.multichannel.title') }}
        </h2>
        <p class="text-lg text-white/80 mb-8 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.multichannel.description') }}
        </p>
        <div class="bg-gray-800/50 rounded-xl p-8 mb-8 border border-gray-700">
          <h3 class="font-semibold text-white mb-4">{{ $t('kabilitaeten.multichannel.channels.title') }}</h3>
          <ul class="space-y-3">
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.multichannel.channels.item1') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.multichannel.channels.item2') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.multichannel.channels.item3') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.multichannel.channels.item4') }}</span>
            </li>
          </ul>
        </div>
        <p class="text-white/90 font-medium italic max-w-4xl leading-relaxed">
          {{ $t('kabilitaeten.multichannel.conclusion') }}
        </p>
      </div>
    </section>

    <!-- Shopify-basierte E-Commerce-Infrastrukturen -->
    <section class="py-20 bg-gray-800/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <div class="flex items-center gap-3 mb-6">
          <span class="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full">{{ $t('kabilitaeten.shopify.badge') }}</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 uppercase">
          {{ $t('kabilitaeten.shopify.title') }}
        </h2>
        <p class="text-lg text-white/80 mb-6 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.shopify.description') }}
        </p>
        <p class="text-lg text-white/80 mb-8 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.shopify.subtitle') }}
        </p>
        <div class="bg-gray-800 rounded-xl p-8 border border-gray-700">
          <h3 class="font-semibold text-white mb-4">{{ $t('kabilitaeten.shopify.focus.title') }}</h3>
          <ul class="space-y-3">
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.shopify.focus.item1') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.shopify.focus.item2') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.shopify.focus.item3') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.shopify.focus.item4') }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- B2B-Handel & Großhandelsinfrastrukturen -->
    <section class="py-20 bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 uppercase">
          {{ $t('kabilitaeten.b2b.title') }}
        </h2>
        <p class="text-lg text-white/80 mb-8 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.b2b.description') }}
        </p>
        <div class="bg-gray-800/50 rounded-xl p-8 mb-8 border border-gray-700">
          <h3 class="font-semibold text-white mb-4">{{ $t('kabilitaeten.b2b.solutions.title') }}</h3>
          <ul class="space-y-3">
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.b2b.solutions.item1') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.b2b.solutions.item2') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.b2b.solutions.item3') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.b2b.solutions.item4') }}</span>
            </li>
          </ul>
        </div>
        <p class="text-white/90 font-medium italic max-w-4xl leading-relaxed">
          {{ $t('kabilitaeten.b2b.conclusion') }}
        </p>
      </div>
    </section>

    <!-- KI-gestützte Preisfindung & Optimierung -->
    <section class="py-20 bg-gray-800/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 uppercase">
          {{ $t('kabilitaeten.ai.title') }}
        </h2>
        <p class="text-lg text-white/80 mb-8 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.ai.description') }}
        </p>
        <div class="bg-gray-800 rounded-xl p-8 mb-8 border border-gray-700">
          <h3 class="font-semibold text-white mb-4">{{ $t('kabilitaeten.ai.advantages.title') }}</h3>
          <ul class="space-y-3">
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.ai.advantages.item1') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.ai.advantages.item2') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-primary mt-1">•</span>
              <span class="text-white/80">{{ $t('kabilitaeten.ai.advantages.item3') }}</span>
            </li>
          </ul>
        </div>
        <p class="text-white/90 font-medium italic max-w-4xl leading-relaxed">
          {{ $t('kabilitaeten.ai.conclusion') }}
        </p>
      </div>
    </section>

    <!-- Dropshipping- & Lagerlose Verkaufsmodelle -->
    <section class="py-20 bg-gray-800/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-6 uppercase">
          {{ $t('kabilitaeten.dropshipping.title') }}
        </h2>
        <p class="text-lg text-white/80 mb-6 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.dropshipping.description') }}
        </p>
        <p class="text-lg text-white/80 leading-relaxed max-w-4xl">
          {{ $t('kabilitaeten.dropshipping.subtitle') }}
        </p>
      </div>
    </section>

    <!-- Additional Capabilities Grid -->
    <section class="py-20 bg-gray-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- Shopify -->
          <div class="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
              <span class="material-icons-outlined text-primary text-2xl">store</span>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 uppercase">{{ $t('kabilitaeten.shopify.title') }}</h3>
            <p class="text-white/70 leading-relaxed mb-4">
              {{ $t('kabilitaeten.shopify.description') }}
            </p>
            <div class="flex gap-2 mb-4">
              <span class="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full">ENDPOINT OPT.</span>
              <span class="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full">B2B SCALE</span>
            </div>
            <div class="space-y-2">
              <div class="flex items-center justify-between text-sm">
                <span class="text-white/60">CONVERSION RATE</span>
                <span class="text-primary font-bold">+214.0%</span>
              </div>
              <div class="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div class="h-full bg-primary rounded-full" style="width: 75%"></div>
              </div>
              <div class="flex items-center justify-between text-sm">
                <span class="text-white/60">PAGE SPEED INDEX</span>
                <span class="text-primary font-bold">8.3s</span>
              </div>
              <div class="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div class="h-full bg-primary rounded-full" style="width: 90%"></div>
              </div>
            </div>
          </div>

          <!-- B2B -->
          <div class="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
              <span class="material-icons-outlined text-primary text-2xl">business</span>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 uppercase">{{ $t('kabilitaeten.b2b.title') }}</h3>
            <p class="text-white/70 leading-relaxed">
              {{ $t('kabilitaeten.b2b.description') }}
            </p>
          </div>

          <!-- AI Pricing -->
          <div class="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
              <span class="material-icons-outlined text-primary text-2xl">attach_money</span>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 uppercase">{{ $t('kabilitaeten.ai.title') }}</h3>
            <p class="text-white/70 leading-relaxed">
              {{ $t('kabilitaeten.ai.description') }}
            </p>
          </div>

          <!-- Dropshipping -->
          <div class="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
              <span class="material-icons-outlined text-primary text-2xl">local_shipping</span>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 uppercase">{{ $t('kabilitaeten.dropshipping.title') }}</h3>
            <p class="text-white/70 leading-relaxed">
              {{ $t('kabilitaeten.dropshipping.description') }}
            </p>
          </div>

          <!-- Multi-Channel -->
          <div class="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
              <span class="material-icons-outlined text-primary text-2xl">view_module</span>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 uppercase">{{ $t('kabilitaeten.multichannel.title') }}</h3>
            <p class="text-white/70 leading-relaxed">
              {{ $t('kabilitaeten.multichannel.description') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Closing Quote Section -->
    <section class="py-24 bg-gray-900">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-block px-4 py-2 border border-primary rounded mb-8">
          <span class="text-primary text-xs font-bold uppercase tracking-wider">{{ $t('kabilitaeten.closing.manifestoTag') }}</span>
        </div>
        <h2 class="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-8 leading-tight">
          {{ $t('kabilitaeten.closing.title') }}
        </h2>
        <p class="text-lg text-white/80 leading-relaxed max-w-3xl mx-auto mb-8">
          {{ $t('kabilitaeten.closing.description') }}
          <span class="text-primary font-semibold"> {{ $t('kabilitaeten.closing.subtitle') }}</span>
        </p>
        <router-link to="/kontakt" class="inline-flex items-center text-primary font-semibold hover:gap-3 transition-all">
          {{ $t('kabilitaeten.closing.cta') }}
        </router-link>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="py-16 bg-primary overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
        <div class="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div class="flex-1 min-w-0">
            <h3 class="text-3xl md:text-4xl font-bold text-white mb-3 break-words">
              {{ $t('kabilitaeten.ctaBanner.title') }}
            </h3>
            <p class="text-white/90 text-lg">
              {{ $t('kabilitaeten.ctaBanner.description') }}
            </p>
          </div>
          <router-link
            to="/kontakt"
            class="px-8 py-4 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-all flex items-center gap-2 shrink-0"
          >
            {{ $t('kabilitaeten.ctaBanner.button') }}
            <span class="material-icons-outlined">arrow_forward</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
</script>
