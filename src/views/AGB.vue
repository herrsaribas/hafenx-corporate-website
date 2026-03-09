<script setup lang="ts">
const tocItems = [
  { key: 'agb1Title' },
  { key: 'agb2Title' },
  { key: 'agb3Title' },
  { key: 'agb4Title' },
  { key: 'agb5Title' },
  { key: 'agb6Title' },
  { key: 'agb7Title' },
  { key: 'agb8Title' },
  { key: 'agb9Title' },
  { key: 'agb10Title' }
]
</script>

<template>
  <div class="pt-16 overflow-x-hidden">
    <section class="py-20 px-6 bg-gradient-to-br from-teal-950 via-cyan-900 to-teal-950 border-b border-white/10">
      <div class="max-w-7xl mx-auto text-center">
        <span class="text-emerald-400 font-bold tracking-widest text-xs uppercase mb-4 block">
          {{ $t('footer.agb') }}
        </span>
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
          {{ $t('legal.agbTitle') }}
        </h1>
      </div>
    </section>

    <section class="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div class="space-y-10 text-navy dark:text-gray-300">
        <!-- Inhaltsverzeichnis -->
        <div class="pb-8 border-b border-gray-200 dark:border-white/10">
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.agbToc') }}</h2>
          <ul class="space-y-2 list-decimal list-inside text-sm">
            <li v-for="item in tocItems" :key="item.key" class="hover:text-primary transition-colors">
              <a :href="`#${item.key}`" class="scroll-smooth">{{ $t(`legal.${item.key}`) }}</a>
            </li>
          </ul>
        </div>

        <!-- 1) Geltungsbereich -->
        <div :id="'agb1Title'" class="scroll-mt-24">
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.agb1Title') }}</h2>
          <div class="space-y-3">
            <p class="whitespace-pre-line">{{ $t('legal.agb1_1') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb1_2') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb1_3') }}</p>
          </div>
        </div>

        <!-- 2) Vertragsschluss -->
        <div :id="'agb2Title'" class="scroll-mt-24">
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.agb2Title') }}</h2>
          <div class="space-y-3">
            <p class="whitespace-pre-line">{{ $t('legal.agb2_1') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb2_2') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb2_3') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb2_4') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb2_5') }}</p>
          </div>
        </div>

        <!-- 3) Widerrufsrecht -->
        <div :id="'agb3Title'" class="scroll-mt-24">
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.agb3Title') }}</h2>
          <div class="space-y-3">
            <p class="whitespace-pre-line">{{ $t('legal.agb3_1') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb3_2') }}</p>
          </div>
        </div>

        <!-- 4) Preise und Zahlungsbedingungen -->
        <div :id="'agb4Title'" class="scroll-mt-24">
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.agb4Title') }}</h2>
          <div class="space-y-3">
            <p class="whitespace-pre-line">{{ $t('legal.agb4_1') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb4_2') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb4_3') }}</p>
          </div>
        </div>

        <!-- 5) Liefer- und Versandbedingungen -->
        <div :id="'agb5Title'" class="scroll-mt-24">
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.agb5Title') }}</h2>
          <div class="space-y-3">
            <p class="whitespace-pre-line">{{ $t('legal.agb5_1') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb5_2') }}</p>
          </div>
        </div>

        <!-- 6) Eigentumsvorbehalt -->
        <div :id="'agb6Title'" class="scroll-mt-24">
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.agb6Title') }}</h2>
          <p class="whitespace-pre-line">{{ $t('legal.agb6Text') }}</p>
        </div>

        <!-- 7) Mängelhaftung -->
        <div :id="'agb7Title'" class="scroll-mt-24">
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.agb7Title') }}</h2>
          <div class="space-y-3">
            <p class="whitespace-pre-line">{{ $t('legal.agb7_1') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb7_2') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb7_3') }}</p>
          </div>
        </div>

        <!-- 8) Anwendbares Recht -->
        <div :id="'agb8Title'" class="scroll-mt-24">
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.agb8Title') }}</h2>
          <p class="whitespace-pre-line">{{ $t('legal.agb8Text') }}</p>
        </div>

        <!-- 9) Gerichtsstand -->
        <div :id="'agb9Title'" class="scroll-mt-24">
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.agb9Title') }}</h2>
          <p class="whitespace-pre-line">{{ $t('legal.agb9Text') }}</p>
        </div>

        <!-- 10) Alternative Streitbeilegung -->
        <div :id="'agb10Title'" class="scroll-mt-24">
          <h2 class="text-xl font-bold text-navy dark:text-white mb-4">{{ $t('legal.agb10Title') }}</h2>
          <div class="space-y-3">
            <p class="whitespace-pre-line">{{ $t('legal.agb10_1') }}</p>
            <p class="whitespace-pre-line">{{ $t('legal.agb10_2') }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
