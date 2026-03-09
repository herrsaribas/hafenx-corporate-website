<template>
  <div class="pt-16 overflow-x-hidden">
    <!-- Hero Section -->
    <section class="relative py-20 lg:py-32 bg-navy">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl">
          <div class="mb-6">
            <div class="text-green-500 text-sm font-semibold uppercase tracking-wider mb-2">
              {{ $t('werWirSind.hero.tag') }}
            </div>
          </div>
          <h1 class="text-5xl lg:text-7xl font-bold leading-tight mb-8 text-white">
            {{ $t('werWirSind.hero.title') }}<span class="text-green-500">{{ $t('werWirSind.hero.titleHighlight') }}</span>
          </h1>
          <div class="space-y-6 text-lg text-white leading-relaxed max-w-3xl">
            <p>{{ $t('werWirSind.hero.paragraph1') }}</p>
            <p>{{ $t('werWirSind.hero.paragraph2') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Organization Section -->
    <section class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl">
          <div class="mb-6">
            <div class="text-green-500 text-sm font-semibold uppercase tracking-wider">
              {{ $t('werWirSind.organization.tag') }}
            </div>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-navy mb-8">{{ $t('werWirSind.organization.title') }}</h2>
          <p class="text-lg text-gray-700 mb-6 leading-relaxed">{{ $t('werWirSind.organization.description1') }}</p>
          <p class="text-lg text-gray-700 mb-12 leading-relaxed">{{ $t('werWirSind.organization.description2') }}</p>

          <div class="grid md:grid-cols-2 gap-8 mb-12">
            <!-- Trade as Infrastructure -->
            <div>
              <div class="w-16 h-16 bg-green-500 mb-6 flex items-center justify-center">
                <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z"></path>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-navy mb-4">{{ $t('werWirSind.organization.tradeInfrastructure.title') }}</h3>
              <p class="text-gray-700 leading-relaxed">{{ $t('werWirSind.organization.tradeInfrastructure.description') }}</p>
            </div>

            <!-- Trade as Responsibility -->
            <div>
              <div class="w-16 h-16 bg-green-500 mb-6 flex items-center justify-center">
                <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 class="text-2xl font-bold text-navy mb-4">{{ $t('werWirSind.organization.tradeResponsibility.title') }}</h3>
              <p class="text-gray-700 leading-relaxed">{{ $t('werWirSind.organization.tradeResponsibility.description') }}</p>
            </div>
          </div>

          <!-- Key Takeaway Box -->
          <div class="bg-navy rounded-lg p-8 text-white">
            <p class="text-lg leading-relaxed">{{ $t('werWirSind.organization.keyTakeaway') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Rationale Section -->
    <section class="py-24 bg-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl">
          <div class="mb-6">
            <div class="text-green-500 text-sm font-semibold uppercase tracking-wider">
              {{ $t('werWirSind.rationale.tag') }}
            </div>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-navy mb-8">{{ $t('werWirSind.rationale.title') }}</h2>
          <p class="text-lg text-gray-700 mb-8 leading-relaxed">{{ $t('werWirSind.rationale.description1') }}</p>
          
          <!-- Quote Block -->
          <blockquote class="border-l-4 border-green-500 pl-6 py-4 mb-8">
            <p class="text-xl text-green-600 font-medium italic leading-relaxed">{{ $t('werWirSind.rationale.quote') }}</p>
          </blockquote>
          
          <p class="text-lg text-gray-700 leading-relaxed">{{ $t('werWirSind.rationale.description2') }}</p>
        </div>
      </div>
    </section>

    <!-- Brand Identity Section -->
    <section class="py-24 bg-white relative overflow-hidden">
      <div class="absolute right-0 top-0 w-1/2 h-full opacity-5 pointer-events-none">
        <div class="text-[400px] font-bold text-navy leading-none" style="font-family: sans-serif;">X</div>
      </div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="max-w-4xl">
          <div class="mb-6">
            <div class="text-green-500 text-sm font-semibold uppercase tracking-wider">
              {{ $t('werWirSind.brandIdentity.tag') }}
            </div>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-navy mb-12">{{ $t('werWirSind.brandIdentity.title') }}</h2>

          <div class="space-y-12 mb-12">
            <!-- Der Hafen -->
            <div>
              <div class="flex items-start gap-4 mb-4">
                <span class="text-green-500 font-bold text-2xl">{{ $t('werWirSind.brandIdentity.hafen.number') }}</span>
                <h3 class="text-2xl font-bold text-navy">{{ $t('werWirSind.brandIdentity.hafen.title') }}</h3>
              </div>
              <p class="text-lg text-gray-700 leading-relaxed ml-12">{{ $t('werWirSind.brandIdentity.hafen.description') }}</p>
            </div>

            <!-- Das X -->
            <div>
              <div class="flex items-start gap-4 mb-4">
                <span class="text-green-500 font-bold text-2xl">{{ $t('werWirSind.brandIdentity.x.number') }}</span>
                <h3 class="text-2xl font-bold text-navy">{{ $t('werWirSind.brandIdentity.x.title') }}</h3>
              </div>
              <p class="text-lg text-gray-700 leading-relaxed ml-12">{{ $t('werWirSind.brandIdentity.x.description') }}</p>
            </div>
          </div>

          <!-- Summary Box -->
          <div class="bg-navy rounded-lg p-8 text-white relative">
            <div class="absolute top-4 left-1/2 transform -translate-x-1/2">
              <svg class="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z"></path>
                <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z"></path>
              </svg>
            </div>
            <p class="text-lg leading-relaxed mt-8">{{ $t('werWirSind.brandIdentity.summary') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Sustainability Section -->
    <section class="py-24 bg-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl">
          <div class="mb-6">
            <div class="text-green-500 text-sm font-semibold uppercase tracking-wider">
              {{ $t('werWirSind.sustainability.tag') }}
            </div>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-navy mb-8">{{ $t('werWirSind.sustainability.title') }}</h2>
          <p class="text-lg text-gray-700 leading-relaxed">{{ $t('werWirSind.sustainability.description') }}</p>
        </div>
      </div>
    </section>

    <!-- Right Partner Section -->
    <section class="py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl">
          <div class="mb-6">
            <div class="text-green-500 text-sm font-semibold uppercase tracking-wider">
              {{ $t('werWirSind.rightPartner.tag') }}
            </div>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-navy mb-8">{{ $t('werWirSind.rightPartner.title') }}</h2>
          <p class="text-lg text-gray-700 leading-relaxed">{{ $t('werWirSind.rightPartner.description') }}</p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 bg-gray-100">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="flex justify-center mb-8">
          <svg class="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
          </svg>
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold text-navy mb-6">{{ $t('werWirSind.cta.title') }}</h2>
        <p class="text-lg text-gray-700 mb-10">{{ $t('werWirSind.cta.description') }}</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link
            to="/kontakt"
            class="inline-flex items-center justify-center px-8 py-4 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-all"
          >
            {{ $t('werWirSind.cta.primaryButton') }}
            <span class="ml-2">→</span>
          </router-link>
          <router-link
            to="/leistungen"
            class="inline-flex items-center justify-center px-8 py-4 bg-white text-navy font-bold rounded-lg border-2 border-navy hover:bg-gray-50 transition-all"
          >
            {{ $t('werWirSind.cta.secondaryButton') }}
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
</script>
