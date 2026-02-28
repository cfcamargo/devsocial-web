<template>
  <UHeader :toggle="false">
    <template #left>
      <NuxtLink :to="localePath('/')" class="flex items-center gap-2">
        <div
          class="bg-primary flex items-center justify-center w-8 h-8 rounded-lg text-white shrink-0"
        >
          <UIcon name="i-lucide-code" class="w-5 h-5" />
        </div>
        <span class="font-bold text-lg text-gray-900 dark:text-white"
          >DevSocial</span
        >
      </NuxtLink>
    </template>

    <template>
      <nav class="hidden md:flex items-center gap-6 text-sm font-medium">
        <NuxtLink
          :to="localePath('/')"
          active-class="text-primary dark:text-primary"
          class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
        >
          {{ $t("nav.feed") }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('projects')"
          active-class="text-primary dark:text-primary"
          class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
        >
          {{ $t("nav.projects") }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('about')"
          active-class="text-primary dark:text-primary"
          class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
        >
          {{ $t("nav.about") }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('contact')"
          active-class="text-primary dark:text-primary"
          class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
        >
          {{ $t("nav.contact") }}
        </NuxtLink>
      </nav>
    </template>

    <template #right>
      <div class="hidden md:flex items-center gap-2">
        <ULocaleSelect
          v-model="locale"
          :locales="locales as any"
          class="w-32"
        />
        <UColorModeButton />
      </div>

      <!-- Mobile Toggle -->
      <UButton
        class="md:hidden"
        icon="i-lucide-menu"
        color="neutral"
        variant="ghost"
        @click="isMobileMenuOpen = true"
      />
    </template>
  </UHeader>

  <!-- Mobile Menu Slideover -->
  <div class="flex md:hidden">
    <USlideover v-model:open="isMobileMenuOpen">
      <template #header>
        <div class="flex items-center justify-between w-full">
          <NuxtLink
            :to="localePath('/')"
            class="flex items-center gap-2"
            @click="isMobileMenuOpen = false"
          >
            <div
              class="bg-primary flex items-center justify-center w-8 h-8 rounded-lg text-white shrink-0"
            >
              <UIcon name="i-lucide-code" class="w-5 h-5" />
            </div>
            <span class="font-bold text-lg text-gray-900 dark:text-white"
              >DevSocial</span
            >
          </NuxtLink>
          <UButton
            color="neutral"
            variant="ghost"
            icon="i-lucide-x"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          />
        </div>
      </template>
      <template #body>
        <div class="flex flex-col gap-6 p-4">
          <nav class="flex flex-col gap-4 text-base font-medium">
            <NuxtLink
              :to="localePath('/')"
              active-class="text-primary dark:text-primary"
              class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              @click="isMobileMenuOpen = false"
              >{{ $t("nav.feed") }}</NuxtLink
            >
            <NuxtLink
              :to="localePath('projects')"
              active-class="text-primary dark:text-primary"
              class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              @click="isMobileMenuOpen = false"
              >{{ $t("nav.projects") }}</NuxtLink
            >
            <NuxtLink
              :to="localePath('about')"
              active-class="text-primary dark:text-primary"
              class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              @click="isMobileMenuOpen = false"
              >{{ $t("nav.about") }}</NuxtLink
            >
            <NuxtLink
              :to="localePath('contact')"
              active-class="text-primary dark:text-primary"
              class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              @click="isMobileMenuOpen = false"
              >{{ $t("nav.contact") }}</NuxtLink
            >
          </nav>

          <USeparator />

          <div class="flex flex-col gap-4">
            <ULocaleSelect
              v-model="locale"
              :locales="locales as any"
              class="w-full"
            />
            <UColorModeButton class="justify-start w-full" />
          </div>
        </div>
      </template>
    </USlideover>
  </div>
</template>

<script setup lang="ts">
const { locale, locales } = useI18n();
const localePath = useLocalePath();
const isMobileMenuOpen = ref(false);
</script>
