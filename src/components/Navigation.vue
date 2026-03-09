<template>
  <nav
    class="fixed top-0 w-full z-[100] bg-white/80 dark:bg-navy/80 backdrop-blur-md border-b border-gray-200 dark:border-white/10"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
      <div class="flex justify-between items-center h-20">
        <router-link to="/" class="flex items-center min-w-0 flex-shrink">
          <img
            src="https://abdullahy2.sg-host.com/wp-content/uploads/2024/08/logo-1-dark1-1536x411-1.png"
            alt="Logo"
            class="h-10 sm:h-12 w-auto max-w-[140px] sm:max-w-none object-contain object-left dark:brightness-0 dark:invert"
          />
        </router-link>
        <div class="hidden md:flex items-center space-x-8 font-medium">
          <div
            class="relative group"
            @mouseenter="showUeberUnsDropdown = true"
            @mouseleave="showUeberUnsDropdown = false"
          >
            <button
              class="flex items-center gap-1 hover:text-primary transition-colors py-2"
            >
              {{ $t("nav.ueberUns") }}
              <span class="material-icons-outlined text-sm">expand_more</span>
            </button>
            <div
              v-show="showUeberUnsDropdown"
              class="absolute top-full left-0 pt-2 w-56 z-[200]"
            >
              <div
                class="bg-white dark:bg-navy rounded-xl shadow-2xl border border-gray-200 dark:border-white/10 overflow-hidden"
              >
                <router-link
                  to="/ueber-uns"
                  class="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 dark:hover:bg-navy/80 transition-colors border-b border-gray-100 dark:border-white/5"
                >
                  <span class="material-icons-outlined text-primary">info</span>
                  <span class="font-semibold text-navy dark:text-white">{{
                    $t("nav.ueberUns")
                  }}</span>
                </router-link>
                <router-link
                  to="/wer-wir-sind"
                  class="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 dark:hover:bg-navy/80 transition-colors"
                >
                  <span class="material-icons-outlined text-primary"
                    >people</span
                  >
                  <span class="font-semibold text-navy dark:text-white">{{
                    $t("nav.werWirSind")
                  }}</span>
                </router-link>
              </div>
            </div>
          </div>

          <div
            class="relative group"
            @mouseenter="showLeistungenDropdown = true"
            @mouseleave="showLeistungenDropdown = false"
          >
            <button
              class="flex items-center gap-1 hover:text-primary transition-colors py-2"
            >
              {{ $t("nav.leistungen") }}
              <span class="material-icons-outlined text-sm">expand_more</span>
            </button>
            <div
              v-show="showLeistungenDropdown"
              class="absolute top-full left-0 pt-2 w-64 z-[200]"
            >
              <div
                class="bg-white dark:bg-navy rounded-xl shadow-2xl border border-gray-200 dark:border-white/10 overflow-hidden"
              >
                <router-link
                  to="/leistungen"
                  class="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 dark:hover:bg-navy/80 transition-colors border-b border-gray-100 dark:border-white/5"
                >
                  <span class="material-icons-outlined text-primary"
                    >business_center</span
                  >
                  <div>
                    <div class="font-semibold text-navy dark:text-white">
                      {{ $t("nav.dienstleistungen") }}
                    </div>
                    <div class="text-xs text-gray-500 dark:text-gray-400">
                      {{ $t("nav.dienstleistungenDesc") }}
                    </div>
                  </div>
                </router-link>
                <router-link
                  to="/shopify"
                  class="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 dark:hover:bg-navy/80 transition-colors border-b border-gray-100 dark:border-white/5"
                >
                  <span class="material-icons-outlined text-primary"
                    >shopping_bag</span
                  >
                  <div>
                    <div class="font-semibold text-navy dark:text-white">
                      {{ $t("nav.shopify") }}
                    </div>
                    <div class="text-xs text-gray-500 dark:text-gray-400">
                      {{ $t("nav.shopifyDesc") }}
                    </div>
                  </div>
                </router-link>
                <router-link
                  to="/logistik"
                  class="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 dark:hover:bg-navy/80 transition-colors"
                >
                  <span class="material-icons-outlined text-primary"
                    >public</span
                  >
                  <div>
                    <div class="font-semibold text-navy dark:text-white">
                      {{ $t("nav.logistik") }}
                    </div>
                    <div class="text-xs text-gray-500 dark:text-gray-400">
                      {{ $t("nav.logistikDesc") }}
                    </div>
                  </div>
                </router-link>
              </div>
            </div>
          </div>

          <div
            class="relative group"
            @mouseenter="showMarkalarDropdown = true"
            @mouseleave="showMarkalarDropdown = false"
          >
            <router-link
              to="/markalar"
              class="flex items-center gap-1 hover:text-primary transition-colors py-2"
            >
              {{ $t("nav.markalar") }}
              <span class="material-icons-outlined text-sm">expand_more</span>
            </router-link>
            <div
              v-show="showMarkalarDropdown"
              class="absolute top-full left-0 pt-2 w-64 z-[200]"
            >
              <div
                class="bg-white dark:bg-navy rounded-xl shadow-2xl border border-gray-200 dark:border-white/10 overflow-hidden"
              >
                <router-link
                  to="/markalar"
                  class="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 dark:hover:bg-navy/80 transition-colors block w-full border-b border-gray-100 dark:border-white/5"
                >
                  <span class="material-icons-outlined text-primary"
                    >store</span
                  >
                  <div>
                    <div class="font-semibold text-navy dark:text-white">
                      {{ $t("nav.alleMarkalar") }}
                    </div>
                    <div class="text-xs text-gray-500 dark:text-gray-400">
                      {{ $t("nav.markalarDesc") }}
                    </div>
                  </div>
                </router-link>
                <router-link
                  to="/markalar/nordic-schiller"
                  class="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 dark:hover:bg-navy/80 transition-colors block w-full border-b border-gray-100 dark:border-white/5"
                >
                  <div
                    class="w-10 h-10 flex-shrink-0 flex items-center justify-center"
                  >
                    <img
                      src="https://nordicschiller.de/cdn/shop/files/nordic-schiller-bold_420x.png?v=1708456393"
                      alt="Nordic Schiller Logo"
                      class="w-full h-full object-contain dark:brightness-0 dark:invert"
                    />
                  </div>
                  <div class="flex-1 min-w-0">
                    <div
                      class="font-semibold text-navy dark:text-white text-base leading-tight"
                    >
                      {{ $t("nav.nordicSchiller") || "Nordic Schiller" }}
                    </div>
                    <div
                      class="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-tight"
                    >
                      {{ $t("nav.caseStudy") || "Case Study" }}
                    </div>
                  </div>
                </router-link>
                <router-link
                  to="/markalar/smartfarben"
                  class="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 dark:hover:bg-navy/80 transition-colors block w-full"
                >
                  <div
                    class="w-10 h-10 flex-shrink-0 flex items-center justify-center"
                  >
                    <img
                      src="https://smartfarben.de/cdn/shop/files/Frame_1118.svg?v=1735414612"
                      alt="Smartfarben Logo"
                      class="w-full h-full object-contain dark:brightness-0 dark:invert"
                    />
                  </div>
                  <div class="flex-1 min-w-0">
                    <div
                      class="font-semibold text-navy dark:text-white text-base leading-tight"
                    >
                      {{ $t("nav.smartfarben") || "Smartfarben" }}
                    </div>
                    <div
                      class="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-tight"
                    >
                      {{ $t("nav.caseStudy") || "Case Study" }}
                    </div>
                  </div>
                </router-link>
              </div>
            </div>
          </div>

          <div
            class="relative group"
            @mouseenter="showMarktplaetzeDropdown = true"
            @mouseleave="showMarktplaetzeDropdown = false"
          >
            <button
              class="flex items-center gap-1 hover:text-primary transition-colors py-2"
            >
              {{ $t("nav.marktplaetze") }}
              <span class="material-icons-outlined text-sm">expand_more</span>
            </button>
            <div
              v-show="showMarktplaetzeDropdown"
              class="absolute top-full left-0 pt-2 w-64 z-[200]"
            >
              <div
                class="bg-white dark:bg-navy rounded-xl shadow-2xl border border-gray-200 dark:border-white/10 overflow-hidden"
              >
                <router-link
                  to="/marktplaetze"
                  class="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 dark:hover:bg-navy/80 transition-colors border-b border-gray-100 dark:border-white/5"
                >
                  <span class="material-icons-outlined text-primary"
                    >store</span
                  >
                  <div>
                    <div class="font-semibold text-navy dark:text-white">
                      {{ $t("nav.alleMarktplaetze") }}
                    </div>
                    <div class="text-xs text-gray-500 dark:text-gray-400">
                      {{ $t("nav.uebersicht") }}
                    </div>
                  </div>
                </router-link>
                <router-link
                  to="/marktplaetze/amazon"
                  class="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 dark:hover:bg-navy/80 transition-colors"
                >
                  <span class="material-icons-outlined text-primary"
                    >shopping_cart</span
                  >
                  <div>
                    <div class="font-semibold text-navy dark:text-white">
                      {{ $t("nav.amazon") }}
                    </div>
                    <div class="text-xs text-gray-500 dark:text-gray-400">
                      {{ $t("nav.amazonDesc") }}
                    </div>
                  </div>
                </router-link>
              </div>
            </div>
          </div>

          <router-link
            to="/kontakt"
            class="bg-primary hover:bg-opacity-90 text-white px-6 py-2.5 rounded-lg font-semibold transition-all shadow-lg shadow-primary/20"
          >
            {{ $t("nav.gratisErstgespraech") }}
          </router-link>

          <LanguageSwitcher />
        </div>
        <div class="md:hidden">
          <button
            @click="showMobileMenu = !showMobileMenu"
            class="p-2 text-navy dark:text-white"
          >
            <span class="material-icons-outlined">{{
              showMobileMenu ? "close" : "menu"
            }}</span>
          </button>
        </div>
      </div>

      <!-- Mobile Menu Overlay -->
      <Teleport to="body">
        <transition
          enter-active-class="transition-opacity duration-300"
          enter-from-class="opacity-0"
          enter-to-class="opacity-100"
          leave-active-class="transition-opacity duration-250"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <div
            v-if="showMobileMenu"
            class="md:hidden fixed inset-0 z-[9999]"
            @click="showMobileMenu = false"
          >
            <!-- Backdrop -->
            <div class="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

            <!-- Menu Panel -->
            <transition
              enter-active-class="transition-transform duration-300 ease-out"
              enter-from-class="translate-x-full"
              enter-to-class="translate-x-0"
              leave-active-class="transition-transform duration-300 ease-in"
              leave-from-class="translate-x-0"
              leave-to-class="translate-x-full"
            >
              <div
                v-if="showMobileMenu"
                class="absolute top-0 right-0 h-full w-5/6 max-w-md bg-white dark:bg-navy shadow-2xl overflow-y-auto"
                @click.stop
              >
                <div class="flex flex-col h-full">
                  <!-- Header -->
                  <div
                    class="flex items-center justify-between p-6 border-b border-gray-200 dark:border-white/10"
                  >
                    <router-link
                      to="/"
                      @click="showMobileMenu = false"
                      class="min-w-0 max-w-[140px]"
                    >
                      <img
                        src="https://abdullahy2.sg-host.com/wp-content/uploads/2024/08/logo-1-dark1-1536x411-1.png"
                        alt="Logo"
                        class="h-10 w-auto max-w-full object-contain object-left dark:brightness-0 dark:invert"
                      />
                    </router-link>
                    <button
                      @click="showMobileMenu = false"
                      class="p-2 text-navy dark:text-white hover:text-primary transition-colors"
                    >
                      <span class="material-icons-outlined text-3xl"
                        >close</span
                      >
                    </button>
                  </div>

                  <!-- Dil seçimi - üstte, görünür -->
                  <div class="px-6 py-4 bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-white/10">
                    <p class="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">{{ $t('nav.sprache') || 'Sprache' }}</p>
                    <LanguageSwitcher :inline="true" />
                  </div>

                  <!-- Menu Content -->
                  <div class="flex-1 px-6 py-8 space-y-1">
                    <!-- Über uns Mobile -->
                    <div class="border-b border-gray-100 dark:border-white/5">
                      <button
                        @click="showMobileUeberUns = !showMobileUeberUns"
                        class="flex items-center justify-between w-full py-4 text-2xl font-bold text-navy dark:text-white hover:text-primary transition-colors"
                      >
                        <span>{{ $t("nav.ueberUns") }}</span>
                        <span
                          class="material-icons-outlined text-2xl transform transition-transform"
                          :class="{ 'rotate-180': showMobileUeberUns }"
                          >expand_more</span
                        >
                      </button>
                      <transition
                        enter-active-class="transition ease-out duration-300"
                        enter-from-class="opacity-0 max-h-0"
                        enter-to-class="opacity-100 max-h-64"
                        leave-active-class="transition ease-in duration-200"
                        leave-from-class="opacity-100 max-h-64"
                        leave-to-class="opacity-0 max-h-0"
                      >
                        <div
                          v-show="showMobileUeberUns"
                          class="pl-4 pb-4 space-y-3 overflow-hidden"
                        >
                          <router-link
                            to="/ueber-uns"
                            @click="showMobileMenu = false"
                            class="block py-3 text-lg text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                          >
                            {{ $t("nav.ueberUns") }}
                          </router-link>
                          <router-link
                            to="/wer-wir-sind"
                            @click="showMobileMenu = false"
                            class="block py-3 text-lg text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                          >
                            {{ $t("nav.werWirSind") }}
                          </router-link>
                        </div>
                      </transition>
                    </div>

                    <!-- Leistungen Mobile -->
                    <div class="border-b border-gray-100 dark:border-white/5">
                      <button
                        @click="showMobileLeistungen = !showMobileLeistungen"
                        class="flex items-center justify-between w-full py-4 text-2xl font-bold text-navy dark:text-white hover:text-primary transition-colors"
                      >
                        <span>{{ $t("nav.leistungen") }}</span>
                        <span
                          class="material-icons-outlined text-2xl transform transition-transform"
                          :class="{ 'rotate-180': showMobileLeistungen }"
                          >expand_more</span
                        >
                      </button>
                      <transition
                        enter-active-class="transition ease-out duration-300"
                        enter-from-class="opacity-0 max-h-0"
                        enter-to-class="opacity-100 max-h-96"
                        leave-active-class="transition ease-in duration-200"
                        leave-from-class="opacity-100 max-h-96"
                        leave-to-class="opacity-0 max-h-0"
                      >
                        <div
                          v-show="showMobileLeistungen"
                          class="pl-4 pb-4 space-y-3 overflow-hidden"
                        >
                          <router-link
                            to="/leistungen"
                            @click="showMobileMenu = false"
                            class="block py-3 text-lg text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                          >
                            {{ $t("nav.dienstleistungen") }}
                          </router-link>
                          <router-link
                            to="/shopify"
                            @click="showMobileMenu = false"
                            class="block py-3 text-lg text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                          >
                            {{ $t("nav.shopify") }}
                          </router-link>
                          <router-link
                            to="/logistik"
                            @click="showMobileMenu = false"
                            class="block py-3 text-lg text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                          >
                            {{ $t("nav.logistik") }}
                          </router-link>
                        </div>
                      </transition>
                    </div>

                    <!-- Markalar Mobile -->
                    <div class="border-b border-gray-100 dark:border-white/5">
                      <button
                        @click="showMobileMarkalar = !showMobileMarkalar"
                        class="flex items-center justify-between w-full py-4 text-2xl font-bold text-navy dark:text-white hover:text-primary transition-colors"
                      >
                        <span>{{ $t("nav.markalar") }}</span>
                        <span
                          class="material-icons-outlined text-2xl transform transition-transform"
                          :class="{ 'rotate-180': showMobileMarkalar }"
                          >expand_more</span
                        >
                      </button>
                      <transition
                        enter-active-class="transition ease-out duration-300"
                        enter-from-class="opacity-0 max-h-0"
                        enter-to-class="opacity-100 max-h-96"
                        leave-active-class="transition ease-in duration-200"
                        leave-from-class="opacity-100 max-h-96"
                        leave-to-class="opacity-0 max-h-0"
                      >
                        <div
                          v-show="showMobileMarkalar"
                          class="pl-4 pb-4 space-y-3 overflow-hidden"
                        >
                          <router-link
                            to="/markalar"
                            @click="showMobileMenu = false"
                            class="flex items-center gap-3 py-3 text-lg text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                          >
                            <span class="material-icons-outlined text-primary"
                              >store</span
                            >
                            <span>{{ $t("nav.alleMarkalar") }}</span>
                          </router-link>
                          <router-link
                            to="/markalar/nordic-schiller"
                            @click="showMobileMenu = false"
                            class="flex items-center gap-3 py-3 text-lg text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                          >
                            <img
                              src="https://nordicschiller.de/cdn/shop/files/nordic-schiller-bold_420x.png?v=1708456393"
                              alt="Nordic Schiller"
                              class="w-8 h-8 object-contain dark:brightness-0 dark:invert"
                            />
                            <span>{{
                              $t("nav.nordicSchiller") || "Nordic Schiller"
                            }}</span>
                          </router-link>
                          <router-link
                            to="/markalar/smartfarben"
                            @click="showMobileMenu = false"
                            class="flex items-center gap-3 py-3 text-lg text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                          >
                            <img
                              src="https://smartfarben.de/cdn/shop/files/Frame_1118.svg?v=1735414612"
                              alt="Smartfarben"
                              class="w-8 h-8 object-contain dark:brightness-0 dark:invert"
                            />
                            <span>{{
                              $t("nav.smartfarben") || "Smartfarben"
                            }}</span>
                          </router-link>
                        </div>
                      </transition>
                    </div>

                    <!-- Marktplätze Mobile -->
                    <div class="border-b border-gray-100 dark:border-white/5">
                      <button
                        @click="
                          showMobileMarktplaetze = !showMobileMarktplaetze
                        "
                        class="flex items-center justify-between w-full py-4 text-2xl font-bold text-navy dark:text-white hover:text-primary transition-colors"
                      >
                        <span>{{ $t("nav.marktplaetze") }}</span>
                        <span
                          class="material-icons-outlined text-2xl transform transition-transform"
                          :class="{ 'rotate-180': showMobileMarktplaetze }"
                          >expand_more</span
                        >
                      </button>
                      <transition
                        enter-active-class="transition ease-out duration-300"
                        enter-from-class="opacity-0 max-h-0"
                        enter-to-class="opacity-100 max-h-96"
                        leave-active-class="transition ease-in duration-200"
                        leave-from-class="opacity-100 max-h-96"
                        leave-to-class="opacity-0 max-h-0"
                      >
                        <div
                          v-show="showMobileMarktplaetze"
                          class="pl-4 pb-4 space-y-3 overflow-hidden"
                        >
                          <router-link
                            to="/marktplaetze"
                            @click="showMobileMenu = false"
                            class="block py-3 text-lg text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                          >
                            {{ $t("nav.alleMarktplaetze") }}
                          </router-link>
                          <router-link
                            to="/marktplaetze/amazon"
                            @click="showMobileMenu = false"
                            class="block py-3 text-lg text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                          >
                            {{ $t("nav.amazon") }}
                          </router-link>
                        </div>
                      </transition>
                    </div>

                    <router-link
                      to="/kontakt"
                      @click="showMobileMenu = false"
                      class="block py-4 text-2xl font-bold text-navy dark:text-white hover:text-primary transition-colors border-b border-gray-100 dark:border-white/5"
                    >
                      {{ $t("nav.kontakt") }}
                    </router-link>
                  </div>
                </div>
              </div>
            </transition>
          </div>
        </transition>
      </Teleport>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from "vue";
import LanguageSwitcher from "./LanguageSwitcher.vue";

const showLeistungenDropdown = ref(false);
const showUeberUnsDropdown = ref(false);
const showMarkalarDropdown = ref(false);
const showMarktplaetzeDropdown = ref(false);
const showMobileMenu = ref(false);
const showMobileLeistungen = ref(false);
const showMobileUeberUns = ref(false);
const showMobileMarkalar = ref(false);
const showMobileMarktplaetze = ref(false);

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement;
  if (!target.closest("nav")) {
    showMobileMenu.value = false;
  }
};

// Lock body scroll when mobile menu is open
const toggleBodyScroll = (lock: boolean) => {
  if (lock) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }
};

// Watch for mobile menu state changes
watch(showMobileMenu, (isOpen) => {
  toggleBodyScroll(isOpen);
});

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
  toggleBodyScroll(false);
});
</script>

<style scoped>
.mobile-menu-enter-active {
  transition: opacity 0.3s ease;
}

.mobile-menu-leave-active {
  transition: opacity 0.25s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
}

.mobile-menu-enter-active .absolute.right-0,
.mobile-menu-leave-active .absolute.right-0 {
  transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.mobile-menu-enter-from .absolute.right-0 {
  transform: translateX(100%);
}

.mobile-menu-leave-to .absolute.right-0 {
  transform: translateX(100%);
}
</style>
