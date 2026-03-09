<template>
  <section class="py-24 md:py-32" id="about">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-2 gap-16 items-center">
        <div class="space-y-6">
          <h2
            class="text-3xl md:text-5xl font-display font-extrabold text-navy dark:text-white leading-tight"
          >
            {{ $t("about.title") }}
            <span class="text-primary underline decoration-primary/30">{{
              $t("about.titleHighlight")
            }}</span>
          </h2>
          <p class="text-lg text-gray-600 dark:text-gray-400">
            {{ $t("about.description") }}
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <div
              class="p-6 rounded-2xl bg-accent-blue/5 border border-accent-blue/10"
            >
              <div
                class="w-12 h-12 bg-accent-blue text-white rounded-xl flex items-center justify-center mb-4"
              >
                <span class="material-icons-outlined">anchor</span>
              </div>
              <h3 class="font-bold text-navy dark:text-white mb-2 text-xl">
                {{ $t("about.stabilitaet") }}
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                {{ $t("about.stabilitaetDesc") }}
              </p>
            </div>
            <div
              class="p-6 rounded-2xl bg-accent-rose/5 border border-accent-rose/10"
            >
              <div
                class="w-12 h-12 bg-accent-rose text-white rounded-xl flex items-center justify-center mb-4"
              >
                <span class="material-icons-outlined">trending_up</span>
              </div>
              <h3 class="font-bold text-navy dark:text-white mb-2 text-xl">
                {{ $t("about.innovation") }}
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                {{ $t("about.innovationDesc") }}
              </p>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="aspect-square rounded-2xl overflow-hidden shadow-2xl">
            <img
              alt="Ship navigating waters"
              class="w-full h-full object-cover"
              src="https://cdn02.plentymarkets.com/2axx1jehazxc/frontend/HafenX_Corporate/fener.jpg"
            />
          </div>
          <div
            class="absolute -bottom-8 -left-8 w-48 h-48 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          ></div>
          <div
            class="absolute -top-8 -right-8 w-48 h-48 bg-accent-blue rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          ></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>
