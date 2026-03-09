<template>
  <section class="py-24 bg-gray-50 dark:bg-white/5" id="services">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-20">
        <h2 class="text-4xl md:text-5xl font-display font-extrabold text-navy dark:text-white mb-6">{{ $t('services.title') }}</h2>
        <div class="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-10 relative">
        <div v-for="service in services" :key="service.id" class="group bg-white dark:bg-navy p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-white/5">
          <div class="flex items-center justify-between mb-8">
            <div class="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
              <span class="material-icons-outlined text-3xl">{{ service.icon }}</span>
            </div>
            <span class="text-5xl font-display font-black text-gray-100 dark:text-white/5">{{ service.id }}</span>
          </div>
          <h3 class="text-2xl font-bold text-navy dark:text-white mb-4">{{ $t(service.titleKey) }}</h3>
          <p class="text-gray-600 dark:text-gray-400 leading-relaxed">{{ $t(service.descriptionKey) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const services = [
  {
    id: '01',
    icon: 'hub',
    titleKey: 'services.multiChannel.title',
    descriptionKey: 'services.multiChannel.description'
  },
  {
    id: '02',
    icon: 'shopping_cart',
    titleKey: 'services.shopify.title',
    descriptionKey: 'services.shopify.description'
  },
  {
    id: '03',
    icon: 'business',
    titleKey: 'services.b2b.title',
    descriptionKey: 'services.b2b.description'
  },
  {
    id: '04',
    icon: 'campaign',
    titleKey: 'services.marketing.title',
    descriptionKey: 'services.marketing.description'
  },
  {
    id: '05',
    icon: 'psychology',
    titleKey: 'services.ki.title',
    descriptionKey: 'services.ki.description'
  },
  {
    id: '06',
    icon: 'inventory_2',
    titleKey: 'services.fulfillment.title',
    descriptionKey: 'services.fulfillment.description'
  }
];
</script>
