<template>
  <!-- Mobil: tüm diller yan yana, her zaman görünür -->
  <div v-if="inline" class="flex flex-wrap gap-2">
    <button
      v-for="lang in languages"
      :key="lang.code"
      @click="changeLanguage(lang.code)"
      :class="[
        'flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-base transition-colors',
        currentLocale === lang.code
          ? 'bg-primary text-white shadow-lg shadow-primary/30'
          : 'bg-white dark:bg-navy/80 text-navy dark:text-white border border-gray-200 dark:border-white/20 hover:border-primary/50'
      ]"
    >
      <span class="text-lg">{{ lang.flag }}</span>
      <span>{{ lang.name }}</span>
    </button>
  </div>
  <!-- Masaüstü: dropdown -->
  <div v-else class="relative group">
    <button
      @click="showDropdown = !showDropdown"
      class="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-navy/50 transition-colors font-medium"
    >
      <span class="text-sm uppercase">{{ currentLocale }}</span>
      <span class="material-icons-outlined text-sm">expand_more</span>
    </button>
    <div
      v-show="showDropdown"
      class="absolute top-full right-0 mt-2 w-40 bg-white dark:bg-navy rounded-xl shadow-2xl border border-gray-200 dark:border-white/10 overflow-hidden z-[200]"
    >
      <button
        v-for="lang in languages"
        :key="lang.code"
        @click="changeLanguage(lang.code)"
        :class="[
          'w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-navy/80 transition-colors flex items-center gap-2',
          currentLocale === lang.code ? 'bg-primary/10 text-primary font-semibold' : 'text-navy dark:text-white'
        ]"
      >
        <span class="text-sm">{{ lang.flag }}</span>
        <span class="text-sm">{{ lang.name }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

defineProps<{ inline?: boolean }>()

const { locale } = useI18n()
const showDropdown = ref(false)

const languages = [
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' }
]

const currentLocale = computed(() => locale.value)

const changeLanguage = (langCode: string) => {
  locale.value = langCode
  localStorage.setItem('locale', langCode)
  showDropdown.value = false
}

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  if (!target.closest('.relative.group')) {
    showDropdown.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

