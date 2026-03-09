<template>
  <section class="py-24 bg-primary">
    <div class="max-w-7xl mx-auto px-4 text-center">
      <h2 class="text-4xl md:text-6xl font-display font-black text-white mb-8">{{ $t('cta.title') }}</h2>
      <p class="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
        {{ $t('cta.description') }}
      </p>
      <a href="#" class="inline-flex items-center px-10 py-5 bg-navy text-white font-bold rounded-2xl transition-all hover:scale-105 shadow-2xl">
        {{ $t('cta.button') }}
        <span class="material-icons-outlined ml-2">calendar_today</span>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>
