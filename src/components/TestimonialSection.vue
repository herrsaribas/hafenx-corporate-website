<template>
  <section class="py-24 bg-navy text-white overflow-hidden relative">
    <div class="max-w-4xl mx-auto px-4 text-center relative z-10">
      <span class="material-icons-outlined text-primary text-6xl mb-8 opacity-50">format_quote</span>
      <blockquote class="text-2xl md:text-3xl font-medium leading-relaxed mb-12 italic">
        "{{ $t('testimonial.quote') }}"
      </blockquote>
      <div class="flex items-center justify-center space-x-4">
        <div class="w-16 h-16 rounded-full bg-primary flex items-center justify-center font-display font-bold text-2xl">MA</div>
        <div class="text-left">
          <div class="font-bold text-lg">{{ $t('testimonial.author') }}</div>
          <div class="text-primary text-sm font-semibold uppercase tracking-wider">{{ $t('testimonial.role') }}</div>
        </div>
      </div>
    </div>
    <div class="absolute -right-1/4 top-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent skew-x-12 transform origin-top-right"></div>
  </section>
</template>

<script setup lang="ts">
</script>
