<script setup lang="ts">
import { ref } from 'vue'

const formData = ref({
  name: '',
  company: '',
  email: '',
  phone: '',
  interest: '',
  message: ''
})
</script>

<template>
  <div class="pt-16 overflow-x-hidden">
    <section class="py-20 px-6 bg-gradient-to-br from-teal-950 via-cyan-900 to-teal-950 border-b border-white/10">
      <div class="max-w-7xl mx-auto text-center">
        <span class="text-emerald-400 font-bold tracking-widest text-xs uppercase mb-4 block">
          {{ $t('kontaktPage.tag') }}
        </span>
        <h1 class="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          {{ $t('kontaktPage.title') }} <br/>
          <span class="text-emerald-400">{{ $t('kontaktPage.titleHighlight') }}</span>
        </h1>
        <p class="text-gray-300 max-w-2xl mx-auto text-lg">
          {{ $t('kontaktPage.description') }}
        </p>
      </div>
    </section>

    <section class="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div class="lg:col-span-5 space-y-10">
          <div>
            <h2 class="text-2xl font-bold mb-8 text-navy dark:text-white">{{ $t('kontaktPage.centralHeading') }}</h2>
            <div class="space-y-6">
              <div class="flex items-start gap-4 p-4 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10">
                <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400 text-3xl">location_on</span>
                <div>
                  <p class="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-bold mb-1">{{ $t('kontaktPage.addressLabel') }}</p>
                  <p class="text-lg text-navy dark:text-white whitespace-pre-line">Wankelstr. 5
71272 Renningen, Deutschland</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10">
                <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400 text-3xl">call</span>
                <div>
                  <p class="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-bold mb-1">{{ $t('kontaktPage.phoneLabel') }}</p>
                  <p class="text-lg text-navy dark:text-white">+49 179 145 0 135</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 rounded-lg bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10">
                <span class="material-icons-outlined text-emerald-600 dark:text-emerald-400 text-3xl">mail</span>
                <div>
                  <p class="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 font-bold mb-1">{{ $t('kontaktPage.emailLabel') }}</p>
                  <p class="text-lg text-navy dark:text-white">info@hafenx.com</p>
                </div>
              </div>
            </div>
          </div>

          <div class="rounded-xl overflow-hidden border border-gray-200 dark:border-white/10 grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500 shadow-2xl h-80">
            <img
              src="https://images.pexels.com/photos/2449452/pexels-photo-2449452.png?auto=compress&cs=tinysrgb&w=800"
              alt="Renningen Map Location"
              class="w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="lg:col-span-7">
          <div class="bg-white dark:bg-white/5 p-8 md:p-12 rounded-2xl border border-gray-200 dark:border-white/10 shadow-xl">
            <h2 class="text-2xl font-bold mb-2 text-navy dark:text-white">{{ $t('kontaktPage.formTitle') }}</h2>
            <p class="text-gray-600 dark:text-gray-400 mb-8">
              {{ $t('kontaktPage.formIntro') }}
            </p>

            <form class="space-y-6" @submit.prevent>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-2">
                  <label class="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                    {{ $t('kontaktPage.nameLabel') }}
                  </label>
                  <input
                    v-model="formData.name"
                    type="text"
                    :placeholder="$t('kontaktPage.namePlaceholder')"
                    class="w-full bg-gray-100 dark:bg-navy/50 border border-gray-300 dark:border-white/10 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 px-4 py-3 outline-none text-navy dark:text-white"
                  />
                </div>
                <div class="space-y-2">
                  <label class="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                    {{ $t('kontaktPage.companyLabel') }}
                  </label>
                  <input
                    v-model="formData.company"
                    type="text"
                    :placeholder="$t('kontaktPage.companyPlaceholder')"
                    class="w-full bg-gray-100 dark:bg-navy/50 border border-gray-300 dark:border-white/10 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 px-4 py-3 outline-none text-navy dark:text-white"
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-2">
                  <label class="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                    {{ $t('kontaktPage.emailFieldLabel') }}
                  </label>
                  <input
                    v-model="formData.email"
                    type="email"
                    :placeholder="$t('kontaktPage.emailPlaceholder')"
                    class="w-full bg-gray-100 dark:bg-navy/50 border border-gray-300 dark:border-white/10 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 px-4 py-3 outline-none text-navy dark:text-white"
                  />
                </div>
                <div class="space-y-2">
                  <label class="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                    {{ $t('kontaktPage.phoneFieldLabel') }}
                  </label>
                  <input
                    v-model="formData.phone"
                    type="tel"
                    :placeholder="$t('kontaktPage.phonePlaceholder')"
                    class="w-full bg-gray-100 dark:bg-navy/50 border border-gray-300 dark:border-white/10 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 px-4 py-3 outline-none text-navy dark:text-white"
                  />
                </div>
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                  {{ $t('kontaktPage.interestLabel') }}
                </label>
                <select
                  v-model="formData.interest"
                  class="w-full bg-gray-100 dark:bg-navy/50 border border-gray-300 dark:border-white/10 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 px-4 py-3 outline-none appearance-none text-navy dark:text-white"
                >
                  <option value="" disabled>{{ $t('kontaktPage.interestPlaceholder') }}</option>
                  <option value="interest1">{{ $t('kontaktPage.interest1') }}</option>
                  <option value="interest2">{{ $t('kontaktPage.interest2') }}</option>
                  <option value="interest3">{{ $t('kontaktPage.interest3') }}</option>
                  <option value="interest4">{{ $t('kontaktPage.interest4') }}</option>
                </select>
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                  {{ $t('kontaktPage.messageLabel') }}
                </label>
                <textarea
                  v-model="formData.message"
                  rows="4"
                  :placeholder="$t('kontaktPage.messagePlaceholder')"
                  class="w-full bg-gray-100 dark:bg-navy/50 border border-gray-300 dark:border-white/10 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 px-4 py-3 outline-none text-navy dark:text-white"
                ></textarea>
              </div>

              <button
                type="submit"
                class="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-lg py-4 rounded-lg transition-transform hover:scale-[1.02] shadow-lg"
              >
                {{ $t('kontaktPage.submitButton') }}
              </button>
            </form>

            <div class="mt-12 pt-8 border-t border-gray-200 dark:border-white/10">
              <p class="text-center text-xs font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 mb-6">
                {{ $t('kontaktPage.trustTitle') }}
              </p>
              <div class="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                <img src="https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/HafenX_Corporate/marketplace_logolar/Agentur-Certified-242x140.png" alt="PlentyONE Certified Partner" class="h-10 w-auto object-contain" />
                <div class="text-lg font-bold text-navy dark:text-white">Shopify Partner</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
