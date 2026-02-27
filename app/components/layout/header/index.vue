<template>
  <UHeader>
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

    <template #right>
      <nav class="flex items-center gap-6 text-sm font-medium">
        <NuxtLink
          :to="localePath('/')"
          class="text-primary hover:text-primary/80 transition-colors"
        >
          {{ $t("nav.feed") }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('projects')"
          class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
        >
          {{ $t("nav.projects") }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('about')"
          class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
        >
          {{ $t("nav.about") }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('contact')"
          class="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
        >
          {{ $t("nav.contact") }}
        </NuxtLink>
      </nav>

      <div
        class="flex items-center gap-2 ml-4 pl-4 border-l border-gray-200 dark:border-gray-800"
      >
        <ULocaleSelect
          v-model="locale"
          :locales="locales as any"
          class="w-32"
        />
        <UColorModeButton />
      </div>
    </template>
  </UHeader>
</template>

<script setup lang="ts">
const { locale, locales } = useI18n();
const localePath = useLocalePath();
</script>
