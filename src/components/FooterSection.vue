<template>
  <footer class="bg-navy pt-20 pb-10 text-gray-400">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <div class="flex items-center mb-8">
            <img
              src="https://abdullahy2.sg-host.com/wp-content/uploads/2024/08/logo-1-dark1-1536x411-1.png"
              alt="Logo"
              class="h-10 w-auto object-contain brightness-0 invert"
            />
          </div>
          <p class="text-sm leading-relaxed">
            {{ $t('footer.description') }}
          </p>
        </div>
        <div>
          <h4 class="text-white font-bold mb-6">{{ $t('footer.services') }}</h4>
          <ul class="space-y-4 text-sm">
            <li><a href="#" class="hover:text-primary transition-colors">{{ $t('footer.marktplatzAnalyse') }}</a></li>
            <li><a href="#" class="hover:text-primary transition-colors">{{ $t('footer.shopifyDevelopment') }}</a></li>
            <li><a href="#" class="hover:text-primary transition-colors">{{ $t('footer.logistikVersand') }}</a></li>
            <li><a href="#" class="hover:text-primary transition-colors">{{ $t('footer.kiStrategie') }}</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-bold mb-6">{{ $t('footer.kontakt') }}</h4>
          <ul class="space-y-4 text-sm">
            <li class="flex items-center">
              <span class="material-icons-outlined text-primary mr-3 text-lg">location_on</span>
              Wankelstr. 5, 71272 Renningen
            </li>
            <li class="flex items-center">
              <span class="material-icons-outlined text-primary mr-3 text-lg">email</span>
              info@hafenx.com
            </li>
            <li class="flex items-center">
              <span class="material-icons-outlined text-primary mr-3 text-lg">phone</span>
              +49 (0) 7152 12345-0
            </li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-bold mb-6">{{ $t('footer.newsletter') }}</h4>
          <form class="flex">
            <input
              class="bg-white/5 border border-white/10 text-white rounded-l-lg focus:ring-primary focus:border-primary w-full text-sm px-4 py-2"
              :placeholder="$t('footer.emailPlaceholder')"
              type="email"
            />
            <button class="bg-primary text-white px-4 rounded-r-lg hover:bg-opacity-90 transition-all">
              <span class="material-icons-outlined">send</span>
            </button>
          </form>
        </div>
      </div>
      <div class="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs">
        <p>{{ $t('footer.copyright') }}</p>
        <div class="flex flex-wrap gap-x-6 gap-y-2 mt-4 md:mt-0 justify-center md:justify-end">
          <router-link to="/impressum" class="hover:text-white">{{ $t('footer.impressum') }}</router-link>
          <router-link to="/datenschutz" class="hover:text-white">{{ $t('footer.datenschutz') }}</router-link>
          <router-link to="/agb" class="hover:text-white">{{ $t('footer.agb') }}</router-link>
          <a href="#" class="hover:text-white">{{ $t('footer.cookies') }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
</script>
