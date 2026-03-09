<template>
  <section class="py-24 bg-white dark:bg-background-dark overflow-hidden" id="partners">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
      <div class="text-center mb-16">
        <h3 class="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">{{ $t('partners.tag') }}</h3>
        <h2 class="text-3xl md:text-4xl font-display font-extrabold text-navy dark:text-white">{{ $t('partners.title') }}</h2>
      </div>
      <div class="overflow-hidden relative">
        <div class="flex items-center gap-8 md:gap-12 animate-scroll">
          <!-- First set of logos -->
          <div
            v-for="partner in partners"
            :key="partner.name"
            class="h-16 md:h-20 w-32 md:w-40 flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500"
          >
            <img
              :alt="partner.name"
              :src="partner.logo"
              class="max-h-full max-w-full object-contain"
              style="height: 100%; width: 100%; object-fit: contain; object-position: center;"
            />
          </div>
          <!-- Duplicate set for seamless loop -->
          <div
            v-for="partner in partners"
            :key="`${partner.name}-duplicate`"
            class="h-16 md:h-20 w-32 md:w-40 flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500"
          >
            <img
              :alt="partner.name"
              :src="partner.logo"
              class="max-h-full max-w-full object-contain"
              style="height: 100%; width: 100%; object-fit: contain; object-position: center;"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const partners = [
  {
    name: 'Amazon',
    logo: 'https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/Logo/amazon-logo-squid-ink-smile-orange.png'
  },
  {
    name: 'Otto',
    logo: 'https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/Logo/Otto_Logo_rgb_Schutzraum.png'
  },
  {
    name: 'Kaufland',
    logo: 'https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/Logo/kauflandlogo.svg'
  },
  {
    name: 'eBay',
    logo: 'https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/Logo/ebaylogo.svg.png'
  },
  {
    name: 'Bol.com',
    logo: 'https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/HafenX_Corporate/marketplace_logolar/Bol.com_2019_logo.svg.png'
  },
  {
    name: 'EMAG',
    logo: 'https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/HafenX_Corporate/marketplace_logolar/Logo_eMAG__2019_.svg.png'
  },
  {
    name: 'Metro',
    logo: 'https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/Logo/Metro_4c_321x186.avif'
  },
  {
    name: 'Apot',
    logo: 'https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/Logo/logo-apot.svg'
  },
  {
    name: 'Docmorris',
    logo: 'https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/Logo/logo__1_.svg'
  }
];
</script>

<style scoped>
@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-scroll {
  animation: scroll 40s linear infinite;
  display: flex;
  width: fit-content;
}

.animate-scroll:hover {
  animation-play-state: paused;
}
</style>
