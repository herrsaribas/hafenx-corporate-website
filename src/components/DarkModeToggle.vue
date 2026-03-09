<template>
  <button
    @click="toggleDarkMode"
    class="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-white dark:bg-navy shadow-2xl flex items-center justify-center border border-gray-200 dark:border-white/10 z-50"
  >
    <span v-if="!isDark" class="material-icons-outlined text-navy">dark_mode</span>
    <span v-else class="material-icons-outlined text-primary">light_mode</span>
  </button>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const isDark = ref(false);

const toggleDarkMode = () => {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle('dark');
};

onMounted(() => {
  isDark.value = document.documentElement.classList.contains('dark');
});
</script>
