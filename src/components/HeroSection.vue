<template>
  <header
    class="relative min-h-screen flex items-center pt-20 overflow-x-hidden bg-navy"
  >
    <div class="absolute inset-0 z-0">
      <img
        alt="Modern warehouse interior"
        class="w-full h-full object-cover opacity-70"
        src="https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/HafenX_Corporate/main_banner1.jpeg"
      />
      <div
        class="absolute inset-0 bg-gradient-to-r from-navy/70 via-navy/50 to-transparent"
      ></div>
    </div>
    <div
      class="relative z-10 w-full py-24 md:py-32 flex flex-col justify-between min-h-screen min-w-0"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full min-w-0">
        <div class="w-full max-w-3xl text-left ml-0 overflow-hidden">
          <!-- Pre-headline with green line -->
          <div class="mb-6">
            <div class="h-0.5 w-16 bg-green-500 mb-3"></div>
            <div class="text-green-500 text-sm font-semibold uppercase tracking-wider">
              {{ $t('hero.tag') }}
            </div>
          </div>
          
          <!-- Main Headline -->
          <h1
            class="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold text-white leading-tight mb-8"
          >
            {{ $t('hero.title') }}
          </h1>
          
          <!-- Subtitle with vertical green line -->
          <div class="flex items-start mb-10">
            <div class="w-1 h-20 bg-green-500 mr-4 flex-shrink-0"></div>
            <h2
              class="text-base md:text-lg text-white leading-relaxed max-w-2xl font-normal"
            >
              {{ $t('hero.subtitle') }}
            </h2>
          </div>
          
          <!-- CTA Buttons -->
          <div
            class="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-20"
          >
            <router-link
              to="/kontakt"
              class="inline-flex items-center justify-center px-8 py-4 bg-green-500 text-white font-bold rounded-lg transition-all hover:scale-105 hover:bg-green-600"
            >
              {{ $t('hero.ctaPrimary') }}
              <span class="ml-2">→</span>
            </router-link>
            <router-link
              to="/leistungen"
              class="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white font-bold rounded-lg hover:bg-white/10 transition-all border-2 border-white"
            >
              {{ $t('hero.ctaSecondary') }}
            </router-link>
          </div>
        </div>
      </div>
      
      <!-- Bottom Section -->
      <div class="w-full pb-8 pt-8 bg-black/40 backdrop-blur-sm border-t border-white/10 min-w-0 overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 flex-wrap">
            <!-- Features -->
            <div class="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8 mb-0 flex-wrap">
              <div class="flex items-center">
                <span class="text-green-500 font-bold text-lg mr-2">01</span>
                <span class="text-gray-400 text-sm font-semibold uppercase">{{ $t('hero.feature1') }}</span>
              </div>
              <div class="flex items-center">
                <span class="text-green-500 font-bold text-lg mr-2">02</span>
                <span class="text-gray-400 text-sm font-semibold uppercase">{{ $t('hero.feature2') }}</span>
              </div>
              <div class="flex items-center">
                <span class="text-green-500 font-bold text-lg mr-2">03</span>
                <span class="text-gray-400 text-sm font-semibold uppercase">{{ $t('hero.feature3') }}</span>
              </div>
            </div>
            
            <!-- Compliance -->
            <div class="text-gray-400 text-xs font-semibold uppercase tracking-wide">
              {{ $t('hero.compliance') }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts"></script>
