<script setup lang="ts">
</script>

<template>
  <div class="pt-16 overflow-x-hidden">
    <section class="py-20 px-6 bg-gradient-to-br from-teal-950 via-cyan-900 to-teal-950 border-b border-white/10">
      <div class="max-w-7xl mx-auto text-center">
        <span class="text-emerald-400 font-bold tracking-widest text-xs uppercase mb-4 block">
          {{ $t('legal.impressum') }}
        </span>
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
          {{ $t('legal.impressumTitle') }}
        </h1>
      </div>
    </section>

    <section class="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div class="prose prose-lg dark:prose-invert max-w-none text-navy dark:text-gray-300 space-y-10">
        <div>
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.impressumCompanyHeading') }}</h2>
          <p class="whitespace-pre-line">{{ $t('legal.impressumCompany') }}</p>
        </div>
        <div>
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.impressumContactHeading') }}</h2>
          <p class="whitespace-pre-line">{{ $t('legal.impressumContact') }}</p>
        </div>
        <div>
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.impressumRegisterHeading') }}</h2>
          <p class="whitespace-pre-line">{{ $t('legal.impressumRegister') }}</p>
        </div>
        <div>
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.impressumResponsibleHeading') }}</h2>
          <p class="whitespace-pre-line">{{ $t('legal.impressumResponsible') }}</p>
        </div>
        <div>
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.impressumDisputeHeading') }}</h2>
          <p class="whitespace-pre-line">{{ $t('legal.impressumDispute') }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
