<template>
  <section class="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 bg-white dark:bg-navy p-8 md:p-12 rounded-2xl shadow-2xl dark:shadow-none border border-gray-100 dark:border-white/5">
      <div class="text-center">
        <div class="text-4xl font-display font-extrabold text-primary mb-1">8+</div>
        <div class="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{{ $t('stats.marktplaetze') }}</div>
      </div>
      <div class="text-center">
        <div class="text-4xl font-display font-extrabold text-primary mb-1">1k+</div>
        <div class="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{{ $t('stats.aktiveProdukte') }}</div>
      </div>
      <div class="text-center">
        <div class="text-4xl font-display font-extrabold text-primary mb-1">130k+</div>
        <div class="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{{ $t('stats.bestellungen') }}</div>
      </div>
      <div class="text-center">
        <div class="text-4xl font-display font-extrabold text-primary mb-1">30+</div>
        <div class="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{{ $t('stats.laender') }}</div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>
