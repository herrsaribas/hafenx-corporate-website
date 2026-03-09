<script setup lang="ts">
import Navigation from './components/Navigation.vue'
import FooterSection from './components/FooterSection.vue'
import DarkModeToggle from './components/DarkModeToggle.vue'
</script>

<template>
  <div class="bg-background-light dark:bg-background-dark text-navy dark:text-gray-100 font-sans transition-colors duration-300 min-w-0 overflow-x-hidden">
    <Navigation />
    <router-view />
    <FooterSection />
    <DarkModeToggle />
  </div>
</template>
